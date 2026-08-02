const express = require('express');
const router  = express.Router();
const { Op }  = require('sequelize');
const logger  = require('../utils/logger');
const { Notification } = require('../models/Metric');

// ── GET /api/notifications?userId=XXX&limit=50 ────────────────
router.get('/', async (req, res) => {
  const { userId, limit } = req.query;
  try {
    if (!userId)
      return res.status(400).json({ success: false, message: 'userId is required.' });

    const notifications = await Notification.findAll({
      where: { userId },
      order: [['createdAt', 'DESC']],
      limit: Math.min(Number(limit) || 50, 100)
    });
    const unreadCount = await Notification.count({ where: { userId, isRead: false } });

    return res.json({ success: true, notifications, unreadCount });
  } catch (error) {
    logger.error('NOTIFICATION_FETCH_ERROR', { error: error.message });
    return res.status(500).json({ success: false, message: 'Error fetching notifications.' });
  }
});

// ── PUT /api/notifications/read/:id ───────────────────────────
router.put('/read/:id', async (req, res) => {
  try {
    const notification = await Notification.findByPk(req.params.id);
    if (!notification)
      return res.status(404).json({ success: false, message: 'Notification not found.' });

    await notification.update({ isRead: true });
    return res.json({ success: true });
  } catch (error) {
    logger.error('NOTIFICATION_READ_ERROR', { error: error.message });
    return res.status(500).json({ success: false, message: 'Error marking notification as read.' });
  }
});

// ── PUT /api/notifications/read-all ───────────────────────────
router.put('/read-all', async (req, res) => {
  const { userId } = req.body;
  try {
    if (!userId)
      return res.status(400).json({ success: false, message: 'userId is required.' });

    await Notification.update({ isRead: true }, { where: { userId, isRead: false } });
    return res.json({ success: true });
  } catch (error) {
    logger.error('NOTIFICATION_READ_ALL_ERROR', { error: error.message });
    return res.status(500).json({ success: false, message: 'Error marking notifications as read.' });
  }
});

// ── POST /api/notifications/create ────────────────────────────
router.post('/create', async (req, res) => {
  const { userId, title, message } = req.body;
  try {
    if (!userId || !title)
      return res.status(400).json({ success: false, message: 'userId and title are required.' });

    const notification = await Notification.create({ userId, title, message: message || '', isRead: false });
    return res.json({ success: true, notification });
  } catch (error) {
    logger.error('NOTIFICATION_CREATE_ERROR', { error: error.message });
    return res.status(500).json({ success: false, message: 'Error creating notification.' });
  }
});

// ── POST /api/notifications/create-many ───────────────────────
router.post('/create-many', async (req, res) => {
  const { userIds, title, message } = req.body;
  try {
    if (!Array.isArray(userIds) || userIds.length === 0 || !title)
      return res.status(400).json({ success: false, message: 'userIds and title are required.' });

    const rows = userIds.map((userId) => ({ userId, title, message: message || '', isRead: false }));
    await Notification.bulkCreate(rows);
    return res.json({ success: true, count: rows.length });
  } catch (error) {
    logger.error('NOTIFICATION_CREATE_MANY_ERROR', { error: error.message });
    return res.status(500).json({ success: false, message: 'Error creating notifications.' });
  }
});

module.exports = router;
