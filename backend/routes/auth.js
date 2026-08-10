const express = require('express');
const router  = express.Router();
const { Op }  = require('sequelize');
const logger  = require('../utils/logger');
const User          = require('../models/User');
const { StudentProfile, TrainerProfile, HodProfile } = require('../models/Profile');
const { LoginHistory, ActivityLog } = require('../models/Log');

const calculateLevel = (points) => {
  if (points < 50)  return "Novice";
  if (points < 100) return "Apprentice";
  if (points < 180) return "Specialist";
  if (points < 250) return "Expert";
  return "AI Architect";
};

// ── POST /api/auth/register ───────────────────────────────────
router.post('/register', async (req, res) => {
  const { rollNo, name, email, department, password } = req.body;
  try {
    if (!rollNo || !name || !email || !password)
      return res.status(400).json({ success: false, message: "Please fill in all details." });

    const rollUpper = rollNo.toUpperCase();
    const stuIdAlt  = rollNo.replace('CG-2026-', 'STU');

    const profile = await StudentProfile.findOne({
      where: { [Op.or]: [{ studentId: rollUpper }, { registerNo: rollUpper }, { studentId: stuIdAlt }] }
    });

    if (!profile)
      return res.status(403).json({ success: false, message: "Whitelist Denied: Roll Number is not pre-seeded in College whitelist." });

    const user = await User.findOne({ where: { userId: profile.userId } });
    if (!user)
      return res.status(404).json({ success: false, message: "Associated user registry not found." });

    if (user.status === 'active' && user.password !== 'waiting_registration')
      return res.status(400).json({ success: false, message: "Role conflict: Student is already registered. Go to Login page." });

    await user.update({ name, email: email.toLowerCase(), password, status: 'active' });

    profile.points    = 20;
    profile.department = department || profile.department;
    profile.level     = calculateLevel(profile.points);
    await profile.save();

    await ActivityLog.create({ userId: user.userId, role: 'student', action: 'REGISTRATION', details: `Registered Whitelist ID: ${rollNo}` });

    logger.info('STUDENT_REGISTERED', { studentId: profile.studentId, name: user.name });

    return res.json({
      success: true,
      message: `Registration successful! Whitelisted student ${name} is authorized.`,
      student: { id: profile.studentId, name: user.name, email: user.email, department: profile.department, points: profile.points, level: profile.level }
    });
  } catch (error) {
    logger.error('REGISTER_ERROR', { body: { ...req.body, password: undefined }, error: error.message });
    res.status(500).json({ success: false, message: "Server error during registration." });
  }
});

// ── POST /api/auth/login ──────────────────────────────────────
router.post('/login', async (req, res) => {
  const { email, password, role } = req.body;
  try {
    if (!email || !password || !role)
      return res.status(400).json({ success: false, message: "Please enter all credentials." });

    const emailLower = email.trim().toLowerCase();
    logger.debug('LOGIN_ATTEMPT', { email: emailLower, role });

    const user = await User.findOne({ where: { email: emailLower, role } });
    if (!user) {
      logger.warn('LOGIN_FAILED', { email: emailLower, role, reason: 'user_not_found' });
      return res.status(400).json({ success: false, message: `Access denied. Invalid credentials for role ${role.toUpperCase()}.` });
    }

    // 1 year expiration check and auto-deletion
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
    if (user.createdAt && new Date(user.createdAt) < oneYearAgo) {
      const userId = user.userId;
      await User.destroy({ where: { userId } });
      await StudentProfile.destroy({ where: { userId } });
      await TrainerProfile.destroy({ where: { userId } });
      await HodProfile.destroy({ where: { userId } });
      await AdminProfile.destroy({ where: { userId } });
      logger.warn('LOGIN_FAILED', { email: emailLower, role, reason: 'account_expired_deleted' });
      return res.status(400).json({ success: false, message: "Account has expired (1 year limit reached) and has been deleted." });
    }

    if (user.password !== password) {
      logger.warn('LOGIN_FAILED', { email: emailLower, role, reason: 'wrong_password' });
      return res.status(400).json({ success: false, message: "Incorrect password." });
    }

    if (user.status === 'pending') {
      logger.warn('LOGIN_FAILED', { email: emailLower, role, reason: 'pending_approval' });
      return res.status(400).json({ success: false, message: "Account registration is pending admin approval." });
    }

    if (user.status !== 'active') {
      logger.warn('LOGIN_FAILED', { email: emailLower, role, reason: 'inactive' });
      return res.status(400).json({ success: false, message: "Account is inactive or pending registration." });
    }

    let payload = { userId: user.userId, name: user.name, email: user.email, role: user.role };
    let rewardAdded = false;

    if (role === 'student') {
      const profile = await StudentProfile.findOne({ where: { userId: user.userId } });
      if (!profile)
        return res.status(404).json({ success: false, message: "Student profile not found." });

      const startOfDay = new Date(); startOfDay.setHours(0,0,0,0);
      const endOfDay   = new Date(); endOfDay.setHours(23,59,59,999);

      const todayLogin = await LoginHistory.findOne({
        where: { userId: user.userId, loginTime: { [Op.between]: [startOfDay, endOfDay] } }
      });

      if (!todayLogin) {
        rewardAdded = true;
        const todayStr = new Date().toISOString().split('T')[0];
        const yesterdayDate = new Date(Date.now() - 86400000);
        const yesterdayStr = yesterdayDate.toISOString().split('T')[0];

        let streakBonus = 0;
        if (profile.lastLoginDate === yesterdayStr) {
          profile.streakCount = (profile.streakCount || 0) + 1;
          streakBonus = profile.streakCount * 5;
        } else if (profile.lastLoginDate !== todayStr) {
          profile.streakCount = 1;
        }
        
        profile.lastLoginDate = todayStr;
        const totalPointsEarned = 20 + streakBonus;
        profile.points += totalPointsEarned;
        profile.level   = calculateLevel(profile.points);
        await profile.save();
        await LoginHistory.create({ userId: user.userId, pointsAwarded: totalPointsEarned });
        await ActivityLog.create({ userId: user.userId, role: 'student', action: 'LOGIN', details: `Logged in successfully. Earned +${totalPointsEarned} points (Streak: ${profile.streakCount}).` });
      } else {
        await ActivityLog.create({ userId: user.userId, role: 'student', action: 'LOGIN', details: 'Logged in successfully.' });
      }

      payload = { ...payload, id: profile.studentId, studentId: profile.studentId, registerNo: profile.registerNo,
        department: profile.department, year: profile.year, semester: profile.semester, college: profile.college,
        points: profile.points, level: profile.level, completedAssessments: profile.completedAssessments,
        completedModules: profile.completedModules, streakCount: profile.streakCount, lastLoginDate: profile.lastLoginDate };
    } else if (role === 'trainer') {
      const profile = await TrainerProfile.findOne({ where: { userId: user.userId } });
      if (profile) {
        payload = { ...payload, trainerId: profile.trainerId,
          college: profile.college, collegeId: profile.collegeId,
          department: profile.department, departmentId: profile.departmentId,
          specialization: profile.specialization, experience: profile.experience };
      }
      await ActivityLog.create({ userId: user.userId, role: user.role, action: 'LOGIN', details: `Role terminal authorized: ${user.role.toUpperCase()}` });
    } else if (role === 'hod') {
      const profile = await HodProfile.findOne({ where: { userId: user.userId } });
      if (profile) {
        payload = { ...payload, hodId: profile.hodId,
          college: profile.college, collegeId: profile.collegeId,
          department: profile.department, departmentId: profile.departmentId };
      }
      await ActivityLog.create({ userId: user.userId, role: user.role, action: 'LOGIN', details: `Role terminal authorized: ${user.role.toUpperCase()}` });
    } else {
      await ActivityLog.create({ userId: user.userId, role: user.role, action: 'LOGIN', details: `Role terminal authorized: ${user.role.toUpperCase()}` });
    }

    logger.info('LOGIN_SUCCESS', { userId: user.userId, name: user.name, role: user.role });
    return res.json({ success: true, user: payload, rewardAdded });
  } catch (error) {
    logger.error('LOGIN_ERROR', { email: req.body.email, role: req.body.role, error: error.message });
    res.status(500).json({ success: false, message: "Server error during login." });
  }
});

// ── POST /api/auth/register-direct ───────────────────────────
router.post('/register-direct', async (req, res) => {
  const { rollNo, name, email, department, college, password } = req.body;
  try {
    if (!rollNo || !name || !email || !college || !password)
      return res.status(400).json({ success: false, message: "Please fill in all required details." });

    const emailLower = email.toLowerCase();
    const rollUpper  = rollNo.toUpperCase();

    const userExists = await User.findOne({ where: { email: emailLower } });
    if (userExists)
      return res.status(400).json({ success: false, message: "Email already registered." });

    const profileExists = await StudentProfile.findOne({
      where: { [Op.or]: [{ studentId: rollUpper }, { registerNo: rollUpper }] }
    });
    if (profileExists)
      return res.status(400).json({ success: false, message: "Student Roll/Register Number is already registered." });

    const userId = 'USR' + Math.floor(1000 + Math.random() * 9000);
    const user   = await User.create({ userId, role: 'student', name, email: emailLower, password, status: 'pending' });

    const points = 20;
    const level  = calculateLevel(points);
    const profile = await StudentProfile.create({
      studentId: rollUpper, userId, registerNo: rollUpper,
      department: department || "Computer Science & Engineering",
      year: "3", semester: "6", college, level, points, completedAssessments: 0
    });

    await ActivityLog.create({ userId: user.userId, role: 'student', action: 'REGISTRATION', details: `Directly registered student ID: ${rollUpper} under College: ${college}` });

    logger.info('STUDENT_DIRECT_REGISTERED', { studentId: rollUpper, name, college });

    return res.json({
      success: true,
      message: `Registration successful! Student ${name} is authorized.`,
      student: { id: profile.studentId, name: user.name, email: user.email, department: profile.department, points: profile.points, level: profile.level }
    });
  } catch (error) {
    logger.error('DIRECT_REGISTER_ERROR', { body: { ...req.body, password: undefined }, error: error.message });
    res.status(500).json({ success: false, message: "Server error during direct registration." });
  }
});

// ── POST /api/auth/forgot-password ───────────────────────────
router.post('/forgot-password', async (req, res) => {
  const { email, role, newPassword } = req.body;
  try {
    if (!email || !role || !newPassword) {
      return res.status(400).json({ success: false, message: "Please fill in all details." });
    }
    const emailLower = email.trim().toLowerCase();
    const user = await User.findOne({ where: { email: emailLower, role } });
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found with this email and role." });
    }
    await user.update({ password: newPassword });
    await ActivityLog.create({ userId: user.userId, role: user.role, action: 'PASSWORD_RESET', details: `Password reset successfully.` });
    return res.json({ success: true, message: "Password reset successful! You can now login with your new password." });
  } catch (error) {
    logger.error('FORGOT_PASSWORD_ERROR', { email, role, error: error.message });
    return res.status(500).json({ success: false, message: "Server error during password reset." });
  }
});

module.exports = router;
