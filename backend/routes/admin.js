const express = require('express');
const router  = express.Router();
const { Op }  = require('sequelize');
const College      = require('../models/College');
const Department   = require('../models/Department');
const Batch        = require('../models/Batch');
const Section      = require('../models/Section');
const Semester     = require('../models/Semester');
const Module       = require('../models/Module');
const User         = require('../models/User');
const { StudentProfile, TrainerProfile, HodProfile } = require('../models/Profile');
const Assessment   = require('../models/Assessment');
const { ActivityLog } = require('../models/Log');
const StudentModule = require('../models/StudentModule');

// ── COLLEGE ───────────────────────────────────────────────────
router.get('/colleges', async (req, res) => {
  try {
    const colleges = await College.findAll({ order: [['createdAt','DESC']] });
    res.json(colleges);
  } catch { res.status(500).json({ success: false, message: "Error fetching colleges." }); }
});

router.post('/colleges', async (req, res) => {
  const { collegeId, collegeName, location } = req.body;
  try {
    const exists = await College.findOne({ where: { collegeId } });
    if (exists) return res.status(400).json({ success: false, message: "College ID already exists." });
    const college = await College.create({ collegeId, collegeName, location, status: 'active' });
    res.json({ success: true, college });
  } catch { res.status(500).json({ success: false, message: "Error creating college." }); }
});

router.delete('/colleges/:collegeId', async (req, res) => {
  try {
    await College.destroy({ where: { collegeId: req.params.collegeId } });
    res.json({ success: true, message: "College deleted successfully." });
  } catch { res.status(500).json({ success: false, message: "Error deleting college." }); }
});

// ── DEPARTMENT ────────────────────────────────────────────────
router.get('/departments', async (req, res) => {
  try {
    const where = req.query.collegeId ? { collegeId: req.query.collegeId } : {};
    const departments = await Department.findAll({ where, order: [['createdAt','DESC']] });
    res.json(departments);
  } catch { res.status(500).json({ success: false, message: "Error fetching departments." }); }
});

router.post('/departments', async (req, res) => {
  const { departmentId, departmentName, collegeId } = req.body;
  try {
    if (!departmentId || !departmentName || !collegeId)
      return res.status(400).json({ success: false, message: "All fields are required." });
    const exists = await Department.findOne({ where: { departmentId } });
    if (exists) return res.status(400).json({ success: false, message: "Department ID already exists." });
    const dept = await Department.create({ departmentId, departmentName, collegeId, status: 'active' });
    res.json({ success: true, department: dept });
  } catch { res.status(500).json({ success: false, message: "Error creating department." }); }
});

router.delete('/departments/:departmentId', async (req, res) => {
  try {
    await Department.destroy({ where: { departmentId: req.params.departmentId } });
    res.json({ success: true, message: "Department deleted." });
  } catch { res.status(500).json({ success: false, message: "Error deleting department." }); }
});

// ── BATCH ─────────────────────────────────────────────────────
router.get('/batches', async (req, res) => {
  try {
    const { collegeId, departmentId } = req.query;
    const where = {};
    if (collegeId)    where.collegeId    = collegeId;
    if (departmentId) where.departmentId = departmentId;
    const batches = await Batch.findAll({ where, order: [['createdAt','DESC']] });
    res.json(batches);
  } catch { res.status(500).json({ success: false, message: "Error fetching batches." }); }
});

router.post('/batches', async (req, res) => {
  const { batchId, batchName, departmentId, collegeId, academicYear } = req.body;
  try {
    if (!batchId || !batchName || !departmentId || !collegeId || !academicYear)
      return res.status(400).json({ success: false, message: "All fields are required." });
    const exists = await Batch.findOne({ where: { batchId } });
    if (exists) return res.status(400).json({ success: false, message: "Batch ID already exists." });
    const batch = await Batch.create({ batchId, batchName, departmentId, collegeId, academicYear });
    res.json({ success: true, batch });
  } catch { res.status(500).json({ success: false, message: "Error creating batch." }); }
});

router.delete('/batches/:batchId', async (req, res) => {
  try {
    await Batch.destroy({ where: { batchId: req.params.batchId } });
    res.json({ success: true, message: "Batch deleted." });
  } catch { res.status(500).json({ success: false, message: "Error deleting batch." }); }
});

// ── SECTION ───────────────────────────────────────────────────
router.get('/sections', async (req, res) => {
  try {
    const { batchId, collegeId } = req.query;
    const where = {};
    if (batchId)   where.batchId   = batchId;
    if (collegeId) where.collegeId = collegeId;
    const sections = await Section.findAll({ where, order: [['sectionName','ASC']] });
    res.json(sections);
  } catch { res.status(500).json({ success: false, message: "Error fetching sections." }); }
});

router.post('/sections', async (req, res) => {
  const { sectionId, sectionName, batchId, departmentId, collegeId } = req.body;
  try {
    if (!sectionId || !sectionName || !batchId || !departmentId || !collegeId)
      return res.status(400).json({ success: false, message: "All fields are required." });
    const exists = await Section.findOne({ where: { sectionId } });
    if (exists) return res.status(400).json({ success: false, message: "Section ID already exists." });
    const section = await Section.create({ sectionId, sectionName, batchId, departmentId, collegeId });
    res.json({ success: true, section });
  } catch { res.status(500).json({ success: false, message: "Error creating section." }); }
});

router.delete('/sections/:sectionId', async (req, res) => {
  try {
    await Section.destroy({ where: { sectionId: req.params.sectionId } });
    res.json({ success: true, message: "Section deleted." });
  } catch { res.status(500).json({ success: false, message: "Error deleting section." }); }
});

// ── SEMESTER ──────────────────────────────────────────────────
router.get('/semesters', async (req, res) => {
  try {
    const { batchId, collegeId } = req.query;
    const where = {};
    if (batchId)   where.batchId   = batchId;
    if (collegeId) where.collegeId = collegeId;
    const semesters = await Semester.findAll({ where, order: [['semesterNumber','ASC']] });
    res.json(semesters);
  } catch { res.status(500).json({ success: false, message: "Error fetching semesters." }); }
});

router.post('/semesters', async (req, res) => {
  const { semesterId, semesterNumber, semesterName, batchId, collegeId, startDate, endDate } = req.body;
  try {
    if (!semesterId || !semesterNumber || !semesterName || !batchId || !collegeId)
      return res.status(400).json({ success: false, message: "All fields are required." });
    const exists = await Semester.findOne({ where: { semesterId } });
    if (exists) return res.status(400).json({ success: false, message: "Semester ID already exists." });
    const semester = await Semester.create({ semesterId, semesterNumber: Number(semesterNumber), semesterName, batchId, collegeId,
      startDate: startDate || null, endDate: endDate || null });
    res.json({ success: true, semester });
  } catch { res.status(500).json({ success: false, message: "Error creating semester." }); }
});

router.delete('/semesters/:semesterId', async (req, res) => {
  try {
    await Semester.destroy({ where: { semesterId: req.params.semesterId } });
    res.json({ success: true, message: "Semester deleted." });
  } catch { res.status(500).json({ success: false, message: "Error deleting semester." }); }
});

// ── MODULE ────────────────────────────────────────────────────
router.get('/modules', async (req, res) => {
  try {
    const { collegeId, departmentId } = req.query;
    const where = {};
    if (collegeId)    where.collegeId    = collegeId;
    if (departmentId) where.departmentId = departmentId;
    const modules = await Module.findAll({ where, order: [['createdAt','DESC']] });
    res.json(modules);
  } catch { res.status(500).json({ success: false, message: "Error fetching modules." }); }
});

router.post('/modules', async (req, res) => {
  const { moduleId, moduleName, description, departmentId, collegeId, semesterId, totalTopics, createdBy } = req.body;
  try {
    if (!moduleId || !moduleName)
      return res.status(400).json({ success: false, message: "Module ID and name are required." });
    const exists = await Module.findOne({ where: { moduleId } });
    if (exists) return res.status(400).json({ success: false, message: "Module ID already exists." });
    const mod = await Module.create({ moduleId, moduleName, description: description || '',
      departmentId: departmentId || '', collegeId: collegeId || '',
      semesterId: semesterId || '', totalTopics: Number(totalTopics || 0), createdBy: createdBy || '' });
    res.json({ success: true, module: mod });
  } catch { res.status(500).json({ success: false, message: "Error creating module." }); }
});

router.delete('/modules/:moduleId', async (req, res) => {
  try {
    await Module.destroy({ where: { moduleId: req.params.moduleId } });
    res.json({ success: true, message: "Module deleted." });
  } catch { res.status(500).json({ success: false, message: "Error deleting module." }); }
});

// ── STAFF ─────────────────────────────────────────────────────
router.get('/staff', async (req, res) => {
  try {
    const staffUsers = await User.findAll({ where: { role: { [Op.in]: ['hod','trainer'] } } });
    const formattedStaff = [];
    for (let u of staffUsers) {
      let details = {};
      if (u.role === 'hod')     details = await HodProfile.findOne({ where: { userId: u.userId } }) || {};
      else                      details = await TrainerProfile.findOne({ where: { userId: u.userId } }) || {};
      formattedStaff.push({ userId: u.userId, name: u.name, email: u.email, role: u.role,
        status: u.status, phone: u.phone, collegeId: u.collegeId, details });
    }
    res.json(formattedStaff);
  } catch { res.status(500).json({ success: false, message: "Error fetching staff." }); }
});

router.post('/staff', async (req, res) => {
  const { name, email, password, role, phone, department, departmentId, college, collegeId, specialization, experience } = req.body;
  try {
    const exists = await User.findOne({ where: { email: email.toLowerCase() } });
    if (exists) return res.status(400).json({ success: false, message: "Email already registered." });

    const userId = 'USR' + Math.floor(1000 + Math.random() * 9000);
    const user   = await User.create({ userId, name, email: email.toLowerCase(), password, role, phone, collegeId: collegeId || '', status: 'active' });

    if (role === 'hod') {
      const hodId = 'HOD' + Math.floor(100 + Math.random() * 900);
      await HodProfile.create({ hodId, userId, department: department || '', departmentId: departmentId || '', college: college || '', collegeId: collegeId || '' });
    } else if (role === 'trainer') {
      const trainerId = 'TR' + Math.floor(100 + Math.random() * 900);
      await TrainerProfile.create({ trainerId, userId, college: college || '', collegeId: collegeId || '',
        department: department || '', departmentId: departmentId || '',
        specialization: Array.isArray(specialization) ? specialization : [specialization],
        experience: Number(experience || 0), status: 'active' });
    }

    res.json({ success: true, user });
  } catch (error) {
    console.error("Staff creation error:", error);
    res.status(500).json({ success: false, message: "Error creating staff user." });
  }
});

router.delete('/staff/:userId', async (req, res) => {
  const { userId } = req.params;
  try {
    const user = await User.findOne({ where: { userId } });
    if (user) {
      if (user.role === 'hod')     await HodProfile.destroy({ where: { userId } });
      if (user.role === 'trainer') await TrainerProfile.destroy({ where: { userId } });
      await User.destroy({ where: { userId } });
    }
    res.json({ success: true, message: "Staff deleted successfully." });
  } catch { res.status(500).json({ success: false, message: "Error deleting staff." }); }
});

// ── STUDENTS ──────────────────────────────────────────────────
router.get('/students', async (req, res) => {
  try {
    const { QuizSubmission, CodingSubmission } = require('../models/Submission');
    const { SecurityViolation, LoginHistory }  = require('../models/Log');
    const { Certificate }                      = require('../models/Metric');

    const profiles    = await StudentProfile.findAll();
    const studentsList = [];

    for (let p of profiles) {
      const user = await User.findOne({ where: { userId: p.userId } });
      if (user) {
        const quizSub    = await QuizSubmission.findOne({ where: { studentId: p.studentId }, order: [['submittedAt','DESC']] });
        const codingSub  = await CodingSubmission.findOne({ where: { studentId: p.studentId }, order: [['submittedAt','DESC']] });
        const violations = await SecurityViolation.findAll({ where: { studentId: p.studentId }, order: [['createdAt','DESC']] });
        const logins     = await LoginHistory.findAll({ where: { userId: p.userId }, order: [['loginTime','DESC']] });
        const cert       = await Certificate.findOne({ where: { studentId: p.studentId } });

        studentsList.push({
          id: p.studentId, name: user.name, email: user.email,
          department: p.department, departmentId: p.departmentId,
          status: user.status,
          registered: user.status === 'active' && user.password !== 'waiting_registration',
          password: user.password !== 'waiting_registration' ? user.password : "",
          completedQuiz: !!quizSub, quizScore: quizSub ? quizSub.score : 0,
          completedCoding: !!codingSub, codingScore: codingSub ? codingSub.score : 0,
          testCasesPassed: codingSub ? codingSub.passedTestCases : 0,
          points: p.points, level: p.level, completedAssessments: p.completedAssessments,
          assessmentCompleted: p.assessmentCompleted,
          registerNo: p.registerNo, year: p.year, semester: p.semester, semesterId: p.semesterId,
          college: p.college, collegeId: p.collegeId, batchId: p.batchId, sectionId: p.sectionId,
          infractionCount: violations.length,
          infractionLogs: violations.map(v => ({ time: new Date(v.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), type: v.type, desc: `Violation logged automatically by proctor.` })),
          loginLogs: logins.map(l => `${new Date(l.loginTime).toLocaleString()} - Session Authenticated`),
          weeklyCertIssued: !!cert
        });
      }
    }
    res.json(studentsList);
  } catch (error) {
    console.error("Error fetching student list:", error);
    res.status(500).json({ success: false, message: "Error fetching student database." });
  }
});

router.post('/students/whitelist', async (req, res) => {
  const { rollNo, name, email, password, department, departmentId, college, collegeId, batchId, sectionId, semesterId } = req.body;
  try {
    const exists = await StudentProfile.findOne({ where: { studentId: rollNo.toUpperCase() } });
    if (exists) return res.status(400).json({ success: false, message: "Student slot with this ID already exists in the whitelist." });

    const userId       = 'USR' + Math.floor(1000 + Math.random() * 9000);
    const userPassword = password || 'waiting_registration';
    const userStatus   = password ? 'active' : 'inactive'; // active if admin set a password

    await User.create({ userId, role: 'student', name, email: email.toLowerCase(), password: userPassword, collegeId: collegeId || '', status: userStatus });
    const profile = await StudentProfile.create({ studentId: rollNo.toUpperCase(), userId, registerNo: rollNo.toUpperCase(),
      department: department || "Computer Science & Engineering", departmentId: departmentId || '',
      year: "3", semester: "6", semesterId: semesterId || '',
      college: college || "ABC Engineering College", collegeId: collegeId || '',
      batchId: batchId || '', sectionId: sectionId || '', level: "Novice", points: 20, completedAssessments: 0 });

    res.json({ success: true, profile });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error adding student whitelist slot." });
  }
});


router.post('/students/assign', async (req, res) => {
  const { studentId, batchId, sectionId, semesterId } = req.body;
  try {
    const profile = await StudentProfile.findOne({ where: { studentId } });
    if (!profile) return res.status(404).json({ success: false, message: "Student profile not found." });
    const updates = {};
    if (batchId)    updates.batchId    = batchId;
    if (sectionId)  updates.sectionId  = sectionId;
    if (semesterId) updates.semesterId = semesterId;
    await profile.update(updates);
    res.json({ success: true, message: "Student assignment updated.", profile });
  } catch { res.status(500).json({ success: false, message: "Error assigning student." }); }
});

router.post('/students/approve', async (req, res) => {
  const { studentId } = req.body;
  try {
    const profile = await StudentProfile.findOne({ where: { studentId } });
    if (!profile) return res.status(404).json({ success: false, message: "Student profile not found." });
    const user = await User.findOne({ where: { userId: profile.userId } });
    if (!user) return res.status(404).json({ success: false, message: "Associated user registry not found." });
    await user.update({ status: 'active' });
    await ActivityLog.create({ userId: user.userId, role: 'admin', action: 'APPROVE_STUDENT', details: `Approved and activated student: ${profile.studentId} (${user.name})` });
    res.json({ success: true, message: "Student approved and activated successfully." });
  } catch (error) {
    console.error("Approve error:", error);
    res.status(500).json({ success: false, message: "Error approving student." });
  }
});

router.patch('/students/:studentId/status', async (req, res) => {
  const { studentId } = req.params;
  const { status } = req.body;
  try {
    if (!['active','inactive','pending'].includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid student status." });
    }

    const profile = await StudentProfile.findOne({ where: { studentId } });
    if (!profile) return res.status(404).json({ success: false, message: "Student profile not found." });

    const user = await User.findOne({ where: { userId: profile.userId } });
    if (!user) return res.status(404).json({ success: false, message: "Associated user registry not found." });

    await user.update({ status });
    await ActivityLog.create({
      userId: user.userId,
      role: 'admin',
      action: 'UPDATE_STUDENT_STATUS',
      details: `Changed student ${profile.studentId} (${user.name}) status to ${status}.`
    });

    res.json({ success: true, message: "Student status updated.", status });
  } catch (error) {
    console.error("Student status update error:", error);
    res.status(500).json({ success: false, message: "Error updating student status." });
  }
});

router.delete('/students/:studentId', async (req, res) => {
  const { studentId } = req.params;
  try {
    const profile = await StudentProfile.findOne({ where: { studentId } });
    if (profile) {
      await User.destroy({ where: { userId: profile.userId } });
      await StudentProfile.destroy({ where: { studentId } });
    }
    res.json({ success: true, message: "Student deleted successfully." });
  } catch { res.status(500).json({ success: false, message: "Error deleting student." }); }
});

// ── SYSTEM LOGS & ANALYTICS ───────────────────────────────────
router.get('/syslogs', async (req, res) => {
  try {
    const logs = await ActivityLog.findAll({ order: [['timestamp','DESC']], limit: 50 });
    res.json(logs.map(l => ({ time: new Date(l.timestamp).toLocaleTimeString(), user: l.userId, role: l.role || 'system', action: l.action, details: l.details })));
  } catch { res.status(500).json({ success: false, message: "Error fetching activity logs." }); }
});

router.get('/analytics', async (req, res) => {
  try {
    const studentCount    = await User.count({ where: { role: 'student', status: 'active' } });
    const trainerCount    = await User.count({ where: { role: 'trainer' } });
    const hodCount        = await User.count({ where: { role: 'hod' } });
    const assessmentCount = await Assessment.count();
    const collegeCount    = await College.count();
    const departmentCount = await Department.count();
    const moduleCount     = await Module.count();
    const students        = await StudentProfile.findAll({ attributes: ['completedAssessments'] });
    const completedAssessmentsCount = students.reduce((sum, s) => sum + (s.completedAssessments || 0), 0);

    res.json({ totalStudents: studentCount, totalTrainers: trainerCount, totalHods: hodCount,
      totalAssessments: assessmentCount, totalColleges: collegeCount, totalDepartments: departmentCount,
      totalModules: moduleCount, completedAssessments: completedAssessmentsCount });
  } catch { res.status(500).json({ success: false, message: "Error fetching analytics counters." }); }
});

router.post('/reset', async (req, res) => {
  try {
    const { exec } = require('child_process');
    exec('node seed.js', { cwd: __dirname + '/..' }, (err) => {
      if (err) return res.status(500).json({ success: false, message: "Failed to reset database." });
      res.json({ success: true, message: "Database successfully flushed and re-seeded." });
    });
  } catch { res.status(500).json({ success: false, message: "Server error during reset." }); }
});

module.exports = router;
