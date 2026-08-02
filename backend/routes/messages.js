const express = require('express');
const router  = express.Router();
const { Op }  = require('sequelize');
const logger  = require('../utils/logger');
const Message = require('../models/Message');
const User    = require('../models/User');
const { StudentProfile, TrainerProfile } = require('../models/Profile');

const generateId = () => 'MSG' + Math.floor(1000 + Math.random() * 9000);

const createNotification = async (userId, title, message) => {
  try {
    const { Notification } = require('../models/Metric');
    await Notification.create({ userId, title, message: (message || '').slice(0, 200), isRead: false });
  } catch (error) {
    logger.error('MESSAGE_NOTIFICATION_ERROR', { error: error.message });
  }
};

// ── POST /api/messages/send ────────────────────────────────────
router.post('/send', async (req, res) => {
  const { senderId, senderName, senderRole, receiverId, receiverName, receiverRole, subject, message } = req.body;
  try {
    if (!senderId || !senderName || !senderRole || !receiverId || !receiverName || !receiverRole || !message)
      return res.status(400).json({ success: false, message: 'All fields are required.' });

    const messageId = generateId();
    const msg = await Message.create({
      messageId, senderId, senderName, senderRole,
      receiverId, receiverName, receiverRole,
      subject: subject || '', message
    });

    await createNotification(
      receiverId,
      subject ? `New message: ${subject}` : `New message from ${senderName}`,
      message
    );

    logger.info('MESSAGE_SENT', { messageId, from: senderId, to: receiverId });
    return res.json({ success: true, message: 'Message sent successfully.', data: msg });
  } catch (error) {
    logger.error('MESSAGE_SEND_ERROR', { error: error.message });
    return res.status(500).json({ success: false, message: 'Server error sending message.' });
  }
});

// ── POST /api/messages/alert ───────────────────────────────────
// Trainer/admin broadcasts an alert to a set of students (by userId).
router.post('/alert', async (req, res) => {
  const { senderId, senderName, senderRole, subject, message, studentIds } = req.body;
  try {
    if (!senderId || !senderName || !message || !Array.isArray(studentIds) || studentIds.length === 0)
      return res.status(400).json({ success: false, message: 'Alert details and student recipients are required.' });

    const recipients = [];
    for (const uid of studentIds) {
      const user = await User.findOne({ where: { userId: uid } });
      const name = user ? user.name : uid;
      await Message.create({
        messageId: generateId(),
        senderId, senderName, senderRole,
        receiverId: uid, receiverName: name, receiverRole: 'student',
        subject: subject || 'Alert', message
      });
      await createNotification(uid, subject || 'New alert', message);
      recipients.push(uid);
    }

    logger.info('MESSAGE_ALERT_SENT', { from: senderId, count: recipients.length });
    return res.json({ success: true, message: `Alert sent to ${recipients.length} student(s).`, recipients });
  } catch (error) {
    logger.error('MESSAGE_ALERT_ERROR', { error: error.message });
    return res.status(500).json({ success: false, message: 'Error sending alert.' });
  }
});

// ── GET /api/messages/threads?userId=XXX ───────────────────────
router.get('/threads', async (req, res) => {
  const { userId } = req.query;
  try {
    if (!userId)
      return res.status(400).json({ success: false, message: 'userId is required.' });

    const messages = await Message.findAll({
      where: { [Op.or]: [{ senderId: userId }, { receiverId: userId }] },
      order: [['createdAt', 'DESC']]
    });

    const threadMap = {};
    messages.forEach(msg => {
      const peerId = msg.senderId === userId ? msg.receiverId : msg.senderId;
      const peerName = msg.senderId === userId ? msg.receiverName : msg.senderName;
      const peerRole = msg.senderId === userId ? msg.receiverRole : msg.senderRole;
      const threadKey = [userId, peerId].sort().join('_');

      if (!threadMap[threadKey]) {
        threadMap[threadKey] = {
          threadId: threadKey,
          peerId,
          peerName,
          peerRole,
          lastMessage: msg.message,
          lastMessageAt: msg.createdAt,
          unreadCount: 0,
          totalMessages: 0
        };
      }
      threadMap[threadKey].totalMessages++;
      if (!msg.isRead && msg.receiverId === userId) {
        threadMap[threadKey].unreadCount++;
      }
    });

    const threads = Object.values(threadMap).sort((a, b) =>
      new Date(b.lastMessageAt) - new Date(a.lastMessageAt)
    );

    return res.json({ success: true, threads });
  } catch (error) {
    logger.error('MESSAGE_THREADS_ERROR', { error: error.message });
    return res.status(500).json({ success: false, message: 'Server error fetching threads.' });
  }
});

// ── GET /api/messages/thread?user1=XXX&user2=YYY ──────────────
router.get('/thread', async (req, res) => {
  const { user1, user2 } = req.query;
  try {
    if (!user1 || !user2)
      return res.status(400).json({ success: false, message: 'user1 and user2 are required.' });

    const messages = await Message.findAll({
      where: {
        [Op.or]: [
          { senderId: user1, receiverId: user2 },
          { senderId: user2, receiverId: user1 }
        ]
      },
      order: [['createdAt', 'ASC']]
    });

    return res.json({ success: true, messages });
  } catch (error) {
    logger.error('MESSAGE_THREAD_ERROR', { error: error.message });
    return res.status(500).json({ success: false, message: 'Server error fetching messages.' });
  }
});

// ── PUT /api/messages/read/:messageId ──────────────────────────
router.put('/read/:messageId', async (req, res) => {
  const { messageId } = req.params;
  try {
    const msg = await Message.findOne({ where: { messageId } });
    if (!msg)
      return res.status(404).json({ success: false, message: 'Message not found.' });

    await msg.update({ isRead: true, readAt: new Date() });
    return res.json({ success: true, message: 'Message marked as read.' });
  } catch (error) {
    logger.error('MESSAGE_READ_ERROR', { error: error.message });
    return res.status(500).json({ success: false, message: 'Server error marking message.' });
  }
});

// ── PUT /api/messages/read-thread ──────────────────────────────
router.put('/read-thread', async (req, res) => {
  const { userId, peerId } = req.body;
  try {
    if (!userId || !peerId)
      return res.status(400).json({ success: false, message: 'userId and peerId are required.' });

    await Message.update(
      { isRead: true, readAt: new Date() },
      { where: { senderId: peerId, receiverId: userId, isRead: false } }
    );
    return res.json({ success: true, message: 'Thread marked as read.' });
  } catch (error) {
    logger.error('MESSAGE_READ_THREAD_ERROR', { error: error.message });
    return res.status(500).json({ success: false, message: 'Server error marking thread.' });
  }
});

// ── GET /api/messages/unread-count?userId=XXX ──────────────────
router.get('/unread-count', async (req, res) => {
  const { userId } = req.query;
  try {
    if (!userId)
      return res.status(400).json({ success: false, message: 'userId is required.' });

    const count = await Message.count({
      where: { receiverId: userId, isRead: false }
    });

    return res.json({ success: true, unreadCount: count });
  } catch (error) {
    logger.error('MESSAGE_UNREAD_ERROR', { error: error.message });
    return res.status(500).json({ success: false, message: 'Server error counting unread.' });
  }
});

// ── GET /api/messages/trainer-students?trainerId=XXX ──────────
router.get('/trainer-students', async (req, res) => {
  const { trainerId } = req.query;
  try {
    if (!trainerId)
      return res.status(400).json({ success: false, message: 'trainerId is required.' });

    const trainerProfile = await TrainerProfile.findOne({ where: { trainerId } });
    if (!trainerProfile)
      return res.status(404).json({ success: false, message: 'Trainer profile not found.' });

    const students = await StudentProfile.findAll({
      where: { trainerId, department: trainerProfile.department }
    });

    const studentUserIds = [];
    const studentList = [];
    for (const sp of students) {
      const user = await User.findOne({ where: { userId: sp.userId } });
      if (user) {
        studentUserIds.push(user.userId);
        studentList.push({
          userId: user.userId,
          name: user.name,
          email: user.email,
          studentId: sp.studentId,
          department: sp.department,
          level: sp.level,
          points: sp.points
        });
      }
    }

    return res.json({ success: true, students: studentList });
  } catch (error) {
    logger.error('MESSAGE_TRAINER_STUDENTS_ERROR', { error: error.message });
    return res.status(500).json({ success: false, message: 'Server error fetching students.' });
  }
});

// ── GET /api/messages/student-trainer?studentId=XXX ────────────
router.get('/student-trainer', async (req, res) => {
  const { studentId } = req.query;
  try {
    if (!studentId)
      return res.status(400).json({ success: false, message: 'studentId is required.' });

    const profile = await StudentProfile.findOne({ where: { studentId } });
    if (!profile || !profile.trainerId)
      return res.status(404).json({ success: false, message: 'No trainer assigned.' });

    const trainerProfile = await TrainerProfile.findOne({ where: { trainerId: profile.trainerId } });
    if (!trainerProfile)
      return res.status(404).json({ success: false, message: 'Trainer profile not found.' });

    const user = await User.findOne({ where: { userId: trainerProfile.userId } });
    if (!user)
      return res.status(404).json({ success: false, message: 'Trainer user not found.' });

    return res.json({
      success: true,
      trainer: {
        userId: user.userId,
        name: user.name,
        email: user.email,
        trainerId: trainerProfile.trainerId,
        department: trainerProfile.department,
        college: trainerProfile.college
      }
    });
  } catch (error) {
    logger.error('MESSAGE_STUDENT_TRAINER_ERROR', { error: error.message });
    return res.status(500).json({ success: false, message: 'Server error fetching trainer.' });
  }
});

module.exports = router;
