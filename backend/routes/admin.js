const express = require('express');
const router  = express.Router();
const { Op }  = require('sequelize');
const logger  = require('../utils/logger');
const College      = require('../models/College');
const Department   = require('../models/Department');
const Batch        = require('../models/Batch');
const Section      = require('../models/Section');
const Semester     = require('../models/Semester');
const Module       = require('../models/Module');
const User         = require('../models/User');
const { StudentProfile, TrainerProfile, HodProfile } = require('../models/Profile');
const Assessment   = require('../models/Assessment');
const { ActivityLog, SecurityViolation, LoginHistory } = require('../models/Log');
const { QuizSubmission, CodingSubmission } = require('../models/Submission');
const { Certificate } = require('../models/Metric');
const StudentModule = require('../models/StudentModule');
const { QuizQuestion, CodingQuestion } = require('../models/Question');

// ── COLLEGE ───────────────────────────────────────────────────
router.get('/colleges', async (req, res) => {
  try {
    const colleges = await College.findAll({ order: [['createdAt','DESC']] });
    logger.debug('COLLEGES_FETCHED', { count: colleges.length });
    res.json(colleges);
  } catch (err) {
    logger.error('COLLEGES_FETCH_FAILED', { error: err.message });
    res.status(500).json({ success: false, message: "Error fetching colleges." });
  }
});

router.post('/colleges', async (req, res) => {
  const { collegeId, collegeName, location } = req.body;
  try {
    const exists = await College.findOne({ where: { collegeId } });
    if (exists) return res.status(400).json({ success: false, message: "College ID already exists." });
    const college = await College.create({ collegeId, collegeName, location, status: 'active' });
    logger.info('COLLEGE_CREATED', { collegeId, collegeName, location });
    res.json({ success: true, college });
  } catch (err) {
    logger.error('COLLEGE_CREATE_FAILED', { body: req.body, error: err.message });
    res.status(500).json({ success: false, message: "Error creating college." });
  }
});

router.put('/colleges/:collegeId', async (req, res) => {
  const { collegeId } = req.params;
  const { collegeName, location, status } = req.body;
  try {
    const college = await College.findOne({ where: { collegeId } });
    if (!college) return res.status(404).json({ success: false, message: "College not found." });
    const updates = {};
    if (collegeName !== undefined) updates.collegeName = collegeName;
    if (location !== undefined) updates.location = location;
    if (status !== undefined) updates.status = status;
    await college.update(updates);
    logger.info('COLLEGE_UPDATED', { collegeId, changes: updates });
    res.json({ success: true, college });
  } catch (err) {
    logger.error('COLLEGE_UPDATE_FAILED', { collegeId, body: req.body, error: err.message });
    res.status(500).json({ success: false, message: "Error updating college." });
  }
});

router.delete('/colleges/:collegeId', async (req, res) => {
  const { collegeId } = req.params;
  try {
    const deptCount = await Department.count({ where: { collegeId } });
    await College.destroy({ where: { collegeId } });
    logger.info('COLLEGE_DELETED', { collegeId, orphanedDepartments: deptCount });
    res.json({ success: true, message: "College deleted successfully." });
  } catch (err) {
    logger.error('COLLEGE_DELETE_FAILED', { collegeId, error: err.message });
    res.status(500).json({ success: false, message: "Error deleting college." });
  }
});

// ── DEPARTMENT ────────────────────────────────────────────────
router.get('/departments', async (req, res) => {
  try {
    const where = req.query.collegeId ? { collegeId: req.query.collegeId } : {};
    const departments = await Department.findAll({ where, order: [['createdAt','DESC']] });
    logger.debug('DEPARTMENTS_FETCHED', { count: departments.length, filter: req.query.collegeId });
    res.json(departments);
  } catch (err) {
    logger.error('DEPARTMENTS_FETCH_FAILED', { error: err.message });
    res.status(500).json({ success: false, message: "Error fetching departments." });
  }
});

router.post('/departments', async (req, res) => {
  const { departmentId, departmentName, collegeId } = req.body;
  try {
    if (!departmentId || !departmentName || !collegeId)
      return res.status(400).json({ success: false, message: "All fields are required." });
    const exists = await Department.findOne({ where: { departmentId } });
    if (exists) return res.status(400).json({ success: false, message: "Department ID already exists." });
    const dept = await Department.create({ departmentId, departmentName, collegeId, status: 'active' });
    logger.info('DEPARTMENT_CREATED', { departmentId, departmentName, collegeId });
    res.json({ success: true, department: dept });
  } catch (err) {
    logger.error('DEPARTMENT_CREATE_FAILED', { body: req.body, error: err.message });
    res.status(500).json({ success: false, message: "Error creating department." });
  }
});

router.put('/departments/:departmentId', async (req, res) => {
  const { departmentId } = req.params;
  const { departmentName, collegeId, status } = req.body;
  try {
    const dept = await Department.findOne({ where: { departmentId } });
    if (!dept) return res.status(404).json({ success: false, message: "Department not found." });
    const updates = {};
    if (departmentName !== undefined) updates.departmentName = departmentName;
    if (collegeId !== undefined) updates.collegeId = collegeId;
    if (status !== undefined) updates.status = status;
    await dept.update(updates);
    logger.info('DEPARTMENT_UPDATED', { departmentId, changes: updates });
    res.json({ success: true, department: dept });
  } catch (err) {
    logger.error('DEPARTMENT_UPDATE_FAILED', { departmentId, body: req.body, error: err.message });
    res.status(500).json({ success: false, message: "Error updating department." });
  }
});

router.delete('/departments/:departmentId', async (req, res) => {
  const { departmentId } = req.params;
  try {
    await Department.destroy({ where: { departmentId } });
    logger.info('DEPARTMENT_DELETED', { departmentId });
    res.json({ success: true, message: "Department deleted." });
  } catch (err) {
    logger.error('DEPARTMENT_DELETE_FAILED', { departmentId, error: err.message });
    res.status(500).json({ success: false, message: "Error deleting department." });
  }
});

// ── BATCH ─────────────────────────────────────────────────────
router.get('/batches', async (req, res) => {
  try {
    const { collegeId, departmentId } = req.query;
    const where = {};
    if (collegeId)    where.collegeId    = collegeId;
    if (departmentId) where.departmentId = departmentId;
    const batches = await Batch.findAll({ where, order: [['createdAt','DESC']] });
    logger.debug('BATCHES_FETCHED', { count: batches.length, collegeId, departmentId });
    res.json(batches);
  } catch (err) {
    logger.error('BATCHES_FETCH_FAILED', { error: err.message });
    res.status(500).json({ success: false, message: "Error fetching batches." });
  }
});

router.post('/batches', async (req, res) => {
  const { batchId, batchName, departmentId, collegeId, academicYear } = req.body;
  try {
    if (!batchId || !batchName || !departmentId || !collegeId || !academicYear)
      return res.status(400).json({ success: false, message: "All fields are required." });
    const exists = await Batch.findOne({ where: { batchId } });
    if (exists) return res.status(400).json({ success: false, message: "Batch ID already exists." });
    const batch = await Batch.create({ batchId, batchName, departmentId, collegeId, academicYear });
    logger.info('BATCH_CREATED', { batchId, batchName, departmentId, collegeId, academicYear });
    res.json({ success: true, batch });
  } catch (err) {
    logger.error('BATCH_CREATE_FAILED', { body: req.body, error: err.message });
    res.status(500).json({ success: false, message: "Error creating batch." });
  }
});

router.put('/batches/:batchId', async (req, res) => {
  const { batchId } = req.params;
  const { batchName, departmentId, collegeId, academicYear, status } = req.body;
  try {
    const batch = await Batch.findOne({ where: { batchId } });
    if (!batch) return res.status(404).json({ success: false, message: "Batch not found." });
    const updates = {};
    if (batchName !== undefined) updates.batchName = batchName;
    if (departmentId !== undefined) updates.departmentId = departmentId;
    if (collegeId !== undefined) updates.collegeId = collegeId;
    if (academicYear !== undefined) updates.academicYear = academicYear;
    if (status !== undefined) updates.status = status;
    await batch.update(updates);
    logger.info('BATCH_UPDATED', { batchId, changes: updates });
    res.json({ success: true, batch });
  } catch (err) {
    logger.error('BATCH_UPDATE_FAILED', { batchId, body: req.body, error: err.message });
    res.status(500).json({ success: false, message: "Error updating batch." });
  }
});

router.delete('/batches/:batchId', async (req, res) => {
  const { batchId } = req.params;
  try {
    await Batch.destroy({ where: { batchId } });
    logger.info('BATCH_DELETED', { batchId });
    res.json({ success: true, message: "Batch deleted." });
  } catch (err) {
    logger.error('BATCH_DELETE_FAILED', { batchId, error: err.message });
    res.status(500).json({ success: false, message: "Error deleting batch." });
  }
});

// ── SECTION ───────────────────────────────────────────────────
router.get('/sections', async (req, res) => {
  try {
    const { batchId, collegeId } = req.query;
    const where = {};
    if (batchId)   where.batchId   = batchId;
    if (collegeId) where.collegeId = collegeId;
    const sections = await Section.findAll({ where, order: [['sectionName','ASC']] });
    logger.debug('SECTIONS_FETCHED', { count: sections.length });
    res.json(sections);
  } catch (err) {
    logger.error('SECTIONS_FETCH_FAILED', { error: err.message });
    res.status(500).json({ success: false, message: "Error fetching sections." });
  }
});

router.post('/sections', async (req, res) => {
  const { sectionId, sectionName, batchId, departmentId, collegeId } = req.body;
  try {
    if (!sectionId || !sectionName || !batchId || !departmentId || !collegeId)
      return res.status(400).json({ success: false, message: "All fields are required." });
    const exists = await Section.findOne({ where: { sectionId } });
    if (exists) return res.status(400).json({ success: false, message: "Section ID already exists." });
    const section = await Section.create({ sectionId, sectionName, batchId, departmentId, collegeId });
    logger.info('SECTION_CREATED', { sectionId, sectionName, batchId });
    res.json({ success: true, section });
  } catch (err) {
    logger.error('SECTION_CREATE_FAILED', { body: req.body, error: err.message });
    res.status(500).json({ success: false, message: "Error creating section." });
  }
});

router.put('/sections/:sectionId', async (req, res) => {
  const { sectionId } = req.params;
  const { sectionName, batchId, status } = req.body;
  try {
    const section = await Section.findOne({ where: { sectionId } });
    if (!section) return res.status(404).json({ success: false, message: "Section not found." });
    const updates = {};
    if (sectionName !== undefined) updates.sectionName = sectionName;
    if (batchId !== undefined) updates.batchId = batchId;
    await section.update(updates);
    logger.info('SECTION_UPDATED', { sectionId, changes: updates });
    res.json({ success: true, section });
  } catch (err) {
    logger.error('SECTION_UPDATE_FAILED', { sectionId, body: req.body, error: err.message });
    res.status(500).json({ success: false, message: "Error updating section." });
  }
});

router.delete('/sections/:sectionId', async (req, res) => {
  const { sectionId } = req.params;
  try {
    await Section.destroy({ where: { sectionId } });
    logger.info('SECTION_DELETED', { sectionId });
    res.json({ success: true, message: "Section deleted." });
  } catch (err) {
    logger.error('SECTION_DELETE_FAILED', { sectionId, error: err.message });
    res.status(500).json({ success: false, message: "Error deleting section." });
  }
});

// ── SEMESTER ──────────────────────────────────────────────────
router.get('/semesters', async (req, res) => {
  try {
    const { batchId, collegeId } = req.query;
    const where = {};
    if (batchId)   where.batchId   = batchId;
    if (collegeId) where.collegeId = collegeId;
    const semesters = await Semester.findAll({ where, order: [['semesterNumber','ASC']] });
    logger.debug('SEMESTERS_FETCHED', { count: semesters.length });
    res.json(semesters);
  } catch (err) {
    logger.error('SEMESTERS_FETCH_FAILED', { error: err.message });
    res.status(500).json({ success: false, message: "Error fetching semesters." });
  }
});

router.post('/semesters', async (req, res) => {
  const { semesterId, semesterNumber, semesterName, batchId, collegeId, startDate, endDate } = req.body;
  try {
    if (!semesterId || !semesterNumber || !semesterName || !batchId || !collegeId)
      return res.status(400).json({ success: false, message: "All fields are required." });
    const exists = await Semester.findOne({ where: { semesterId } });
    if (exists) return res.status(400).json({ success: false, message: "Semester ID already exists." });
    const semester = await Semester.create({
      semesterId, semesterNumber: Number(semesterNumber), semesterName, batchId, collegeId,
      startDate: startDate || null, endDate: endDate || null
    });
    logger.info('SEMESTER_CREATED', { semesterId, semesterNumber, semesterName, batchId });
    res.json({ success: true, semester });
  } catch (err) {
    logger.error('SEMESTER_CREATE_FAILED', { body: req.body, error: err.message });
    res.status(500).json({ success: false, message: "Error creating semester." });
  }
});

router.put('/semesters/:semesterId', async (req, res) => {
  const { semesterId } = req.params;
  const { semesterName, semesterNumber, startDate, endDate, status } = req.body;
  try {
    const semester = await Semester.findOne({ where: { semesterId } });
    if (!semester) return res.status(404).json({ success: false, message: "Semester not found." });
    const updates = {};
    if (semesterName !== undefined) updates.semesterName = semesterName;
    if (semesterNumber !== undefined) updates.semesterNumber = Number(semesterNumber);
    if (startDate !== undefined) updates.startDate = startDate;
    if (endDate !== undefined) updates.endDate = endDate;
    if (status !== undefined) updates.status = status;
    await semester.update(updates);
    logger.info('SEMESTER_UPDATED', { semesterId, changes: updates });
    res.json({ success: true, semester });
  } catch (err) {
    logger.error('SEMESTER_UPDATE_FAILED', { semesterId, body: req.body, error: err.message });
    res.status(500).json({ success: false, message: "Error updating semester." });
  }
});

router.delete('/semesters/:semesterId', async (req, res) => {
  const { semesterId } = req.params;
  try {
    await Semester.destroy({ where: { semesterId } });
    logger.info('SEMESTER_DELETED', { semesterId });
    res.json({ success: true, message: "Semester deleted." });
  } catch (err) {
    logger.error('SEMESTER_DELETE_FAILED', { semesterId, error: err.message });
    res.status(500).json({ success: false, message: "Error deleting semester." });
  }
});

// ── MODULE ────────────────────────────────────────────────────
router.get('/modules', async (req, res) => {
  try {
    const { collegeId, departmentId } = req.query;
    const where = {};
    if (collegeId)    where.collegeId    = collegeId;
    if (departmentId) where.departmentId = departmentId;
    const modules = await Module.findAll({ where, order: [['createdAt','DESC']] });
    logger.debug('MODULES_FETCHED', { count: modules.length });
    res.json(modules);
  } catch (err) {
    logger.error('MODULES_FETCH_FAILED', { error: err.message });
    res.status(500).json({ success: false, message: "Error fetching modules." });
  }
});

router.post('/modules', async (req, res) => {
  const { moduleId, moduleName, description, departmentId, collegeId, semesterId, totalTopics, createdBy, type } = req.body;
  try {
    if (!moduleId || !moduleName)
      return res.status(400).json({ success: false, message: "Module ID and name are required." });
    const exists = await Module.findOne({ where: { moduleId } });
    if (exists) return res.status(400).json({ success: false, message: "Module ID already exists." });
    const mod = await Module.create({
      moduleId, moduleName, description: description || '',
      departmentId: departmentId || '', collegeId: collegeId || '',
      semesterId: semesterId || '', totalTopics: Number(totalTopics || 0),
      createdBy: createdBy || '', type: type || 'mcq'
    });
    logger.info('MODULE_CREATED', { moduleId, moduleName, departmentId });
    res.json({ success: true, module: mod });
  } catch (err) {
    logger.error('MODULE_CREATE_FAILED', { body: req.body, error: err.message });
    res.status(500).json({ success: false, message: "Error creating module." });
  }
});

router.put('/modules/:moduleId', async (req, res) => {
  const { moduleId } = req.params;
  const { moduleName, description, departmentId, totalTopics, status } = req.body;
  try {
    const mod = await Module.findOne({ where: { moduleId } });
    if (!mod) return res.status(404).json({ success: false, message: "Module not found." });
    const updates = {};
    if (moduleName !== undefined) updates.moduleName = moduleName;
    if (description !== undefined) updates.description = description;
    if (departmentId !== undefined) updates.departmentId = departmentId;
    if (totalTopics !== undefined) updates.totalTopics = Number(totalTopics);
    if (status !== undefined) updates.status = status;
    await mod.update(updates);
    logger.info('MODULE_UPDATED', { moduleId, changes: updates });
    res.json({ success: true, module: mod });
  } catch (err) {
    logger.error('MODULE_UPDATE_FAILED', { moduleId, body: req.body, error: err.message });
    res.status(500).json({ success: false, message: "Error updating module." });
  }
});

router.delete('/modules/:moduleId', async (req, res) => {
  const { moduleId } = req.params;
  try {
    await Module.destroy({ where: { moduleId } });
    logger.info('MODULE_DELETED', { moduleId });
    res.json({ success: true, message: "Module deleted." });
  } catch (err) {
    logger.error('MODULE_DELETE_FAILED', { moduleId, error: err.message });
    res.status(500).json({ success: false, message: "Error deleting module." });
  }
});

// ── MODULE ASSIGNMENT (admin) ─────────────────────────────────
router.post('/modules/assign', async (req, res) => {
  const { moduleId, studentIds, batchId, assignedBy } = req.body;
  try {
    if (!moduleId) return res.status(400).json({ success: false, message: "Module ID is required." });
    let targetStudentIds = studentIds || [];
    if (batchId && (!studentIds || studentIds.length === 0)) {
      const profiles = await StudentProfile.findAll({ where: { batchId } });
      targetStudentIds = profiles.map(p => p.studentId);
    }
    if (targetStudentIds.length === 0)
      return res.status(400).json({ success: false, message: "No students to assign." });

    let assignedCount = 0;
    for (let sid of targetStudentIds) {
      try {
        await StudentModule.create({ studentId: sid, moduleId, assignedBy: assignedBy || '', status: 'assigned' });
        assignedCount++;
      } catch (e) { if (!e.message.includes('Validation error')) logger.error(e); }
    }
    logger.info('ADMIN_MODULE_ASSIGNED', { moduleId, assignedCount, assignedBy });
    res.json({ success: true, message: `Module assigned to ${assignedCount} students.`, assignedCount });
  } catch (err) {
    logger.error('ADMIN_MODULE_ASSIGN_FAILED', { body: req.body, error: err.message });
    res.status(500).json({ success: false, message: "Error assigning module." });
  }
});

router.get('/modules/assignments', async (req, res) => {
  try {
    const where       = req.query.moduleId ? { moduleId: req.query.moduleId } : {};
    const assignments = await StudentModule.findAll({ where, order: [['assignedAt','DESC']] });
    const enriched    = [];
    for (let a of assignments) {
      const profile = await StudentProfile.findOne({ where: { studentId: a.studentId } });
      const user    = profile ? await User.findOne({ where: { userId: profile.userId } }) : null;
      const mod     = await Module.findOne({ where: { moduleId: a.moduleId } });
      enriched.push({ ...a.toJSON(), studentName: user ? user.name : 'Unknown',
        department: profile ? profile.department : 'Unknown', moduleName: mod ? mod.moduleName : 'Unknown' });
    }
    res.json(enriched);
  } catch (err) {
    logger.error('ADMIN_MODULE_ASSIGNMENTS_FETCH_FAILED', { error: err.message });
    res.status(500).json({ success: false, message: "Error fetching module assignments." });
  }
});

// ── TRAINER ASSIGNMENT ────────────────────────────────────────
router.get('/students/unassigned', async (req, res) => {
  try {
    const { departmentId } = req.query;
    const where = departmentId ? { departmentId } : {};
    const profiles = await StudentProfile.findAll({ where });
    const list = [];
    for (let p of profiles) {
      const user = await User.findOne({ where: { userId: p.userId } });
      if (user && user.status === 'active' && user.password !== 'waiting_registration') {
        list.push({ studentId: p.studentId, name: user.name, email: user.email,
          department: p.department, college: p.college, trainerId: p.trainerId || '' });
      }
    }
    res.json(list);
  } catch (err) {
    logger.error('ADMIN_UNASSIGNED_STUDENTS_FAILED', { error: err.message });
    res.status(500).json({ success: false, message: "Error fetching students." });
  }
});

router.post('/students/assign-trainer', async (req, res) => {
  const { studentIds, trainerId } = req.body;
  try {
    if (!trainerId || !Array.isArray(studentIds) || studentIds.length === 0)
      return res.status(400).json({ success: false, message: "Trainer and at least one student are required." });
    await StudentProfile.update({ trainerId }, { where: { studentId: { [Op.in]: studentIds } } });
    logger.info('ADMIN_TRAINER_ASSIGNED', { trainerId, count: studentIds.length });
    res.json({ success: true, message: `Trainer assigned to ${studentIds.length} students.` });
  } catch (err) {
    logger.error('ADMIN_TRAINER_ASSIGN_FAILED', { body: req.body, error: err.message });
    res.status(500).json({ success: false, message: "Error assigning trainer." });
  }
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
      formattedStaff.push({
        userId: u.userId, name: u.name, email: u.email, role: u.role,
        status: u.status, phone: u.phone, collegeId: u.collegeId, details
      });
    }
    logger.debug('STAFF_FETCHED', { count: formattedStaff.length });
    res.json(formattedStaff);
  } catch (err) {
    logger.error('STAFF_FETCH_FAILED', { error: err.message });
    res.status(500).json({ success: false, message: "Error fetching staff." });
  }
});

// ── HODs filtered by college ──────────────────────────────────
router.get('/hods', async (req, res) => {
  try {
    const { collegeId } = req.query;
    const profiles = await HodProfile.findAll();
    const hodList = [];
    for (let p of profiles) {
      const user = await User.findOne({ where: { userId: p.userId, role: 'hod' } });
      if (user) {
        if (!collegeId || p.collegeId === collegeId) {
          hodList.push({
            userId: user.userId, name: user.name, email: user.email,
            hodId: p.hodId, department: p.department, departmentId: p.departmentId,
            college: p.college, collegeId: p.collegeId
          });
        }
      }
    }
    logger.debug('HODS_FETCHED', { count: hodList.length, collegeId });
    res.json(hodList);
  } catch (err) {
    logger.error('HODS_FETCH_FAILED', { error: err.message });
    res.status(500).json({ success: false, message: "Error fetching HODs." });
  }
});

// ── Trainers filtered by college ──────────────────────────────
router.get('/trainers', async (req, res) => {
  try {
    const { collegeId } = req.query;
    const profiles = await TrainerProfile.findAll();
    const trainerList = [];
    for (let p of profiles) {
      const user = await User.findOne({ where: { userId: p.userId, role: 'trainer' } });
      if (user) {
        if (!collegeId || p.collegeId === collegeId) {
          trainerList.push({
            userId: user.userId, name: user.name, email: user.email,
            trainerId: p.trainerId, department: p.department, departmentId: p.departmentId,
            college: p.college, collegeId: p.collegeId,
            specialization: p.specialization, experience: p.experience
          });
        }
      }
    }
    logger.debug('TRAINERS_FETCHED', { count: trainerList.length, collegeId });
    res.json(trainerList);
  } catch (err) {
    logger.error('TRAINERS_FETCH_FAILED', { error: err.message });
    res.status(500).json({ success: false, message: "Error fetching trainers." });
  }
});

router.post('/staff', async (req, res) => {
  const { name, email, password, role, phone, department, departmentId, college, collegeId, specialization, experience } = req.body;
  try {
    const exists = await User.findOne({ where: { email: email.toLowerCase() } });
    if (exists) return res.status(400).json({ success: false, message: "Email already registered." });

    const userId = 'USR' + Math.floor(1000 + Math.random() * 9000);
    const user = await User.create({
      userId, name, email: email.toLowerCase(), password, role, phone,
      collegeId: collegeId || '', status: 'active'
    });

    if (role === 'hod') {
      const hodId = 'HOD' + Math.floor(100 + Math.random() * 900);
      await HodProfile.create({
        hodId, userId,
        department: department || '', departmentId: departmentId || '',
        college: college || '', collegeId: collegeId || ''
      });
      logger.info('STAFF_CREATED', { userId, name, role: 'hod', collegeId: collegeId || 'none' });
    } else if (role === 'trainer') {
      const trainerId = 'TR' + Math.floor(100 + Math.random() * 900);
      await TrainerProfile.create({
        trainerId, userId,
        college: college || '', collegeId: collegeId || '',
        department: department || '', departmentId: departmentId || '',
        specialization: Array.isArray(specialization) ? specialization : [specialization],
        experience: Number(experience || 0), status: 'active'
      });
      logger.info('STAFF_CREATED', { userId, name, role: 'trainer', collegeId: collegeId || 'none' });
    }
    await ActivityLog.create({ userId, role: 'admin', action: 'CREATE_STAFF', details: `Created ${role}: ${name}` });
    res.json({ success: true, user });
  } catch (err) {
    logger.error('STAFF_CREATE_FAILED', { body: { ...req.body, password: undefined }, error: err.message });
    res.status(500).json({ success: false, message: "Error creating staff user." });
  }
});

router.put('/staff/:userId', async (req, res) => {
  const { userId } = req.params;
  const { name, email, password, role, phone, collegeId, department, departmentId, college, specialization, experience } = req.body;
  try {
    const user = await User.findOne({ where: { userId } });
    if (!user) return res.status(404).json({ success: false, message: "Staff not found." });
    const userUpdates = {};
    if (name !== undefined) userUpdates.name = name;
    if (email !== undefined) userUpdates.email = email;
    if (password !== undefined) userUpdates.password = password;
    if (phone !== undefined) userUpdates.phone = phone;
    if (collegeId !== undefined) userUpdates.collegeId = collegeId;
    await user.update(userUpdates);

    let profUpdates = {};
    if (user.role === 'hod') {
      const profile = await HodProfile.findOne({ where: { userId } });
      if (profile) {
        if (department !== undefined) profUpdates.department = department;
        if (departmentId !== undefined) profUpdates.departmentId = departmentId;
        if (college !== undefined) profUpdates.college = college;
        if (collegeId !== undefined) profUpdates.collegeId = collegeId;
        await profile.update(profUpdates);
      }
    } else if (user.role === 'trainer') {
      const profile = await TrainerProfile.findOne({ where: { userId } });
      if (profile) {
        if (department !== undefined) profUpdates.department = department;
        if (departmentId !== undefined) profUpdates.departmentId = departmentId;
        if (college !== undefined) profUpdates.college = college;
        if (collegeId !== undefined) profUpdates.collegeId = collegeId;
        if (specialization !== undefined) profUpdates.specialization = Array.isArray(specialization) ? specialization : [specialization];
        if (experience !== undefined) profUpdates.experience = Number(experience);
        await profile.update(profUpdates);
      }
    }
    logger.info('STAFF_UPDATED', { userId, changes: { ...userUpdates, password: password ? '***' : undefined, ...profUpdates } });
    res.json({ success: true, message: "Staff updated successfully." });
  } catch (err) {
    logger.error('STAFF_UPDATE_FAILED', { userId, body: req.body, error: err.message });
    res.status(500).json({ success: false, message: "Error updating staff." });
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
      logger.info('STAFF_DELETED', { userId, role: user.role, name: user.name });
    }
    res.json({ success: true, message: "Staff deleted successfully." });
  } catch (err) {
    logger.error('STAFF_DELETE_FAILED', { userId, error: err.message });
    res.status(500).json({ success: false, message: "Error deleting staff." });
  }
});

// ── STUDENTS ──────────────────────────────────────────────────
router.get('/students', async (req, res) => {
  try {
    const profiles = await StudentProfile.findAll();
    if (profiles.length === 0) {
      return res.json([]);
    }

    const userIds    = profiles.map(p => p.userId);
    const studentIds = profiles.map(p => p.studentId);

    const [users, quizSubs, codingSubs, violations, logins, certs] = await Promise.all([
      User.findAll({ where: { userId: userIds } }),
      QuizSubmission.findAll({ where: { studentId: studentIds }, order: [['submittedAt','DESC']] }),
      CodingSubmission.findAll({ where: { studentId: studentIds }, order: [['submittedAt','DESC']] }),
      SecurityViolation.findAll({ where: { studentId: studentIds }, order: [['createdAt','DESC']] }),
      LoginHistory.findAll({ where: { userId: userIds }, order: [['loginTime','DESC']] }),
      Certificate.findAll({ where: { studentId: studentIds } }),
    ]);

    const userMap     = new Map(users.map(u => [u.userId, u]));
    const latestQuiz  = new Map();
    for (const qs of quizSubs) { if (!latestQuiz.has(qs.studentId)) latestQuiz.set(qs.studentId, qs); }
    const latestCoding = new Map();
    for (const cs of codingSubs) { if (!latestCoding.has(cs.studentId)) latestCoding.set(cs.studentId, cs); }
    const violationMap = new Map();
    for (const v of violations) {
      if (!violationMap.has(v.studentId)) violationMap.set(v.studentId, []);
      violationMap.get(v.studentId).push(v);
    }
    const loginMap = new Map();
    for (const l of logins) {
      if (!loginMap.has(l.userId)) loginMap.set(l.userId, []);
      loginMap.get(l.userId).push(l);
    }
    const certMap = new Map(certs.map(c => [c.studentId, c]));

    const studentsList = [];
    for (const p of profiles) {
      const user = userMap.get(p.userId);
      if (!user) continue;

      const quizSub    = latestQuiz.get(p.studentId);
      const codingSub  = latestCoding.get(p.studentId);
      const vList      = violationMap.get(p.studentId) || [];
      const loginList  = loginMap.get(p.userId) || [];
      const cert       = certMap.get(p.studentId);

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
        completedModules: p.completedModules,
        registerNo: p.registerNo, year: p.year, semester: p.semester, semesterId: p.semesterId,
        college: p.college, collegeId: p.collegeId, batchId: p.batchId, sectionId: p.sectionId,
        hodId: p.hodId, trainerId: p.trainerId,
        infractionCount: vList.length,
        infractionLogs: vList.map(v => ({
          time: new Date(v.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          type: v.type, desc: `Violation logged automatically by proctor.`
        })),
        loginLogs: loginList.map(l => `${new Date(l.loginTime).toLocaleString()} - Session Authenticated`),
        weeklyCertIssued: !!cert
      });
    }

    logger.debug('STUDENTS_FETCHED', { count: studentsList.length });
    res.json(studentsList);
  } catch (err) {
    logger.error('STUDENTS_FETCH_FAILED', { error: err.message });
    res.status(500).json({ success: false, message: "Error fetching student database." });
  }
});

// ── Full student creation (one transaction) ───────────────────
router.post('/students/create', async (req, res) => {
  const {
    studentId, name, email, password, college, collegeId,
    department, departmentId, hodId, trainerId,
    batchId, sectionId, semesterId, registerNo
  } = req.body;
  try {
    const existingUser = await User.findOne({ where: { email: email.toLowerCase() } });
    if (existingUser) return res.status(400).json({ success: false, message: "Email already registered." });
    const existingProfile = await StudentProfile.findOne({ where: { studentId: studentId?.toUpperCase() } });
    if (existingProfile) return res.status(400).json({ success: false, message: "Student ID already exists." });
    if (!studentId || !name || !email || !password) {
      return res.status(400).json({ success: false, message: "Student ID, name, email, and password are required." });
    }

    const userId = 'USR' + Math.floor(1000 + Math.random() * 9000);
    const user = await User.create({
      userId, role: 'student', name, email: email.toLowerCase(),
      password, collegeId: collegeId || '', status: 'active'
    });
    const profile = await StudentProfile.create({
      studentId: studentId.toUpperCase(), userId,
      registerNo: registerNo || studentId.toUpperCase(),
      department: department || "Computer Science & Engineering", departmentId: departmentId || '',
      year: "1", semester: "1", semesterId: semesterId || '',
      college: college || '', collegeId: collegeId || '',
      batchId: batchId || '', sectionId: sectionId || '',
      hodId: hodId || '', trainerId: trainerId || '',
      level: "Beginner", points: 0, completedAssessments: 0
    });

    await ActivityLog.create({
      userId: req.body.adminUserId || 'USR100', role: 'admin',
      action: 'CREATE_STUDENT',
      details: `Created student: ${studentId} (${name})`
    });
    logger.info('STUDENT_CREATED', {
      studentId, userId, name, college, department,
      hodId: hodId || 'none', trainerId: trainerId || 'none'
    });
    res.json({ success: true, user, profile });
  } catch (err) {
    logger.error('STUDENT_CREATE_FAILED', {
      body: { ...req.body, password: undefined },
      error: err.message, stack: err.stack
    });
    res.status(500).json({ success: false, message: "Error creating student." });
  }
});

router.put('/students/:studentId', async (req, res) => {
  const { studentId } = req.params;
  const { name, email, password, department, departmentId, college, collegeId, hodId, trainerId, batchId, sectionId, semesterId, status } = req.body;
  try {
    const profile = await StudentProfile.findOne({ where: { studentId } });
    if (!profile) return res.status(404).json({ success: false, message: "Student not found." });
    const user = await User.findOne({ where: { userId: profile.userId } });
    if (!user) return res.status(404).json({ success: false, message: "Associated user not found." });
    const userUpdates = {};
    if (name !== undefined) userUpdates.name = name;
    if (email !== undefined) userUpdates.email = email;
    if (password !== undefined) userUpdates.password = password;
    if (status !== undefined) userUpdates.status = status;
    if (Object.keys(userUpdates).length) await user.update(userUpdates);

    const profileUpdates = {};
    if (department !== undefined) profileUpdates.department = department;
    if (departmentId !== undefined) profileUpdates.departmentId = departmentId;
    if (college !== undefined) profileUpdates.college = college;
    if (collegeId !== undefined) profileUpdates.collegeId = collegeId;
    if (hodId !== undefined) profileUpdates.hodId = hodId;
    if (trainerId !== undefined) profileUpdates.trainerId = trainerId;
    if (batchId !== undefined) profileUpdates.batchId = batchId;
    if (sectionId !== undefined) profileUpdates.sectionId = sectionId;
    if (semesterId !== undefined) profileUpdates.semesterId = semesterId;
    if (Object.keys(profileUpdates).length) await profile.update(profileUpdates);

    logger.info('STUDENT_UPDATED', { studentId, changes: { ...userUpdates, password: password ? '***' : undefined, ...profileUpdates } });
    res.json({ success: true, message: "Student updated successfully." });
  } catch (err) {
    logger.error('STUDENT_UPDATE_FAILED', { studentId, body: req.body, error: err.message });
    res.status(500).json({ success: false, message: "Error updating student." });
  }
});

router.post('/students/whitelist', async (req, res) => {
  const { rollNo, name, email, department, departmentId, college, collegeId, batchId, sectionId, semesterId } = req.body;
  try {
    const exists = await StudentProfile.findOne({ where: { studentId: rollNo.toUpperCase() } });
    if (exists) return res.status(400).json({ success: false, message: "Student slot with this ID already exists in the whitelist." });
    const userId = 'USR' + Math.floor(1000 + Math.random() * 9000);
    await User.create({ userId, role: 'student', name, email: email.toLowerCase(), password: 'waiting_registration', collegeId: collegeId || '', status: 'inactive' });
    const profile = await StudentProfile.create({
      studentId: rollNo.toUpperCase(), userId, registerNo: rollNo.toUpperCase(),
      department: department || "Computer Science & Engineering", departmentId: departmentId || '',
      year: "3", semester: "6", semesterId: semesterId || '',
      college: college || "ABC Engineering College", collegeId: collegeId || '',
      batchId: batchId || '', sectionId: sectionId || '',
      level: "Beginner", points: 0, completedAssessments: 0
    });
    logger.info('WHITELIST_SLOT_CREATED', { rollNo: rollNo.toUpperCase(), name, college });
    res.json({ success: true, profile });
  } catch (err) {
    logger.error('WHITELIST_SLOT_FAILED', { body: req.body, error: err.message });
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
    logger.info('STUDENT_ASSIGNMENT_UPDATED', { studentId, updates });
    res.json({ success: true, message: "Student assignment updated.", profile });
  } catch (err) {
    logger.error('STUDENT_ASSIGN_FAILED', { body: req.body, error: err.message });
    res.status(500).json({ success: false, message: "Error assigning student." });
  }
});

router.post('/students/approve', async (req, res) => {
  const { studentId } = req.body;
  try {
    const profile = await StudentProfile.findOne({ where: { studentId } });
    if (!profile) return res.status(404).json({ success: false, message: "Student profile not found." });
    const user = await User.findOne({ where: { userId: profile.userId } });
    if (!user) return res.status(404).json({ success: false, message: "Associated user registry not found." });
    await user.update({ status: 'active' });
    await ActivityLog.create({
      userId: user.userId, role: 'admin', action: 'APPROVE_STUDENT',
      details: `Approved and activated student: ${profile.studentId} (${user.name})`
    });
    logger.info('STUDENT_APPROVED', { studentId: profile.studentId, name: user.name });
    res.json({ success: true, message: "Student approved and activated successfully." });
  } catch (err) {
    logger.error('STUDENT_APPROVE_FAILED', { studentId, error: err.message });
    res.status(500).json({ success: false, message: "Error approving student." });
  }
});

router.delete('/students/:studentId', async (req, res) => {
  const { studentId } = req.params;
  try {
    const profile = await StudentProfile.findOne({ where: { studentId } });
    if (profile) {
      await User.destroy({ where: { userId: profile.userId } });
      await StudentProfile.destroy({ where: { studentId } });
      logger.info('STUDENT_DELETED', { studentId, name: profile.studentId });
    }
    res.json({ success: true, message: "Student deleted successfully." });
  } catch (err) {
    logger.error('STUDENT_DELETE_FAILED', { studentId, error: err.message });
    res.status(500).json({ success: false, message: "Error deleting student." });
  }
});

// ── SYSTEM LOGS & ANALYTICS ───────────────────────────────────
router.get('/syslogs', async (req, res) => {
  try {
    const logs = await ActivityLog.findAll({ order: [['timestamp','DESC']], limit: 50 });
    logger.debug('SYSLOGS_FETCHED', { count: logs.length });
    res.json(logs.map(l => ({
      time: new Date(l.timestamp).toLocaleTimeString(), user: l.userId,
      role: l.role || 'system', action: l.action, details: l.details
    })));
  } catch (err) {
    logger.error('SYSLOGS_FETCH_FAILED', { error: err.message });
    res.status(500).json({ success: false, message: "Error fetching activity logs." });
  }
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

    logger.debug('ANALYTICS_FETCHED', {
      totalStudents: studentCount, totalTrainers: trainerCount, totalHods: hodCount, totalColleges: collegeCount
    });
    res.json({
      totalStudents: studentCount, totalTrainers: trainerCount, totalHods: hodCount,
      totalAssessments: assessmentCount, totalColleges: collegeCount, totalDepartments: departmentCount,
      totalModules: moduleCount, completedAssessments: completedAssessmentsCount
    });
  } catch (err) {
    logger.error('ANALYTICS_FETCH_FAILED', { error: err.message });
    res.status(500).json({ success: false, message: "Error fetching analytics counters." });
  }
});

router.post('/reset', async (req, res) => {
  try {
    logger.warn('DATABASE_RESET_INITIATED', { triggeredBy: req.body.adminUserId || 'unknown' });
    const { exec } = require('child_process');
    exec('node seed.js', { cwd: __dirname + '/..' }, (err, stdout, stderr) => {
      if (err) {
        logger.error('DATABASE_RESET_FAILED', { error: err.message, stderr });
        return res.status(500).json({ success: false, message: "Failed to reset database." });
      }
      logger.info('DATABASE_RESET_COMPLETED', { output: stdout });
      res.json({ success: true, message: "Database successfully flushed and re-seeded." });
    });
  } catch (err) {
    logger.error('DATABASE_RESET_ERROR', { error: err.message });
    res.status(500).json({ success: false, message: "Server error during reset." });
  }
});

// ── QUESTION MANAGEMENT ──────────────────────────────────────
router.get('/questions/quiz', async (req, res) => {
  const { assessmentId } = req.query;
  try {
    const where = assessmentId ? { assessmentId } : {};
    const questions = await QuizQuestion.findAll({ where, order: [['assessmentId','ASC'], ['questionNo','ASC']] });
    logger.debug('QUIZ_QUESTIONS_FETCHED', { count: questions.length, assessmentId: assessmentId || 'all' });
    res.json(questions);
  } catch (err) {
    logger.error('QUIZ_QUESTIONS_FETCH_FAILED', { error: err.message });
    res.status(500).json({ success: false, message: "Error fetching quiz questions." });
  }
});

router.get('/questions/coding', async (req, res) => {
  const { assessmentId } = req.query;
  try {
    const where = assessmentId ? { assessmentId } : {};
    const questions = await CodingQuestion.findAll({ where, order: [['assessmentId','ASC'], ['title','ASC']] });
    logger.debug('CODING_QUESTIONS_FETCHED', { count: questions.length, assessmentId: assessmentId || 'all' });
    res.json(questions);
  } catch (err) {
    logger.error('CODING_QUESTIONS_FETCH_FAILED', { error: err.message });
    res.status(500).json({ success: false, message: "Error fetching coding questions." });
  }
});

router.get('/questions/sources', async (req, res) => {
  try {
    const quizRows = await QuizQuestion.findAll({ attributes: ['assessmentId'] });
    const codingRows = await CodingQuestion.findAll({ attributes: ['assessmentId'] });
    const quizSources = [...new Set(quizRows.map(r => r.assessmentId).filter(Boolean))];
    const codingSources = [...new Set(codingRows.map(r => r.assessmentId).filter(Boolean))];
    res.json({ quizSources, codingSources });
  } catch (err) {
    logger.error('QUESTION_SOURCES_FETCH_FAILED', { error: err.message });
    res.status(500).json({ success: false, message: "Error fetching question sources." });
  }
});

router.post('/questions/quiz', async (req, res) => {
  const { assessmentId, questionNo, question, options, answer, module, moduleId, marks } = req.body;
  try {
    if (!assessmentId || !question) return res.status(400).json({ success: false, message: "assessmentId and question are required." });
    if (!Array.isArray(options) || options.length < 2) return res.status(400).json({ success: false, message: "At least 2 options are required." });
    let currentCount = questionNo;
    if (!currentCount) currentCount = await QuizQuestion.count({ where: { assessmentId } }) + 1;
    const quizQ = await QuizQuestion.create({ assessmentId, questionNo: currentCount, question,
      options, answer: answer !== undefined ? String(answer) : options[0], module: module || "Module 1", moduleId: moduleId || "", marks: marks || 1 });
    logger.info('QUIZ_QUESTION_CREATED', { id: quizQ.id, assessmentId, questionNo: currentCount });
    res.json({ success: true, question: quizQ });
  } catch (err) {
    logger.error('QUIZ_QUESTION_CREATE_FAILED', { body: req.body, error: err.message });
    res.status(500).json({ success: false, message: "Error creating quiz question." });
  }
});

router.post('/questions/coding', async (req, res) => {
  const { assessmentId, title, description, difficulty, language, testCases, module, moduleId, marks } = req.body;
  try {
    if (!title) return res.status(400).json({ success: false, message: "Title is required." });
    const codingQuestionId = 'CQ' + Math.floor(100 + Math.random() * 900);
    const codingQ = await CodingQuestion.create({ codingQuestionId, assessmentId: assessmentId || "",
      title, description: description || "", difficulty: difficulty || "Easy",
      language: Array.isArray(language) ? language : [language || "JavaScript"],
      testCases: Array.isArray(testCases) ? testCases : [],
      module: module || "Module 1", moduleId: moduleId || "", marks: marks || 10 });
    logger.info('CODING_QUESTION_CREATED', { codingQuestionId, assessmentId });
    res.json({ success: true, question: codingQ });
  } catch (err) {
    logger.error('CODING_QUESTION_CREATE_FAILED', { body: req.body, error: err.message });
    res.status(500).json({ success: false, message: "Error creating coding question." });
  }
});

router.put('/questions/quiz/:id', async (req, res) => {
  const { id } = req.params;
  const { questionNo, question, options, answer, module, moduleId, marks } = req.body;
  try {
    const quizQ = await QuizQuestion.findByPk(id);
    if (!quizQ) return res.status(404).json({ success: false, message: "Quiz question not found." });
    const updates = {};
    if (questionNo !== undefined) updates.questionNo = questionNo;
    if (question !== undefined) updates.question = question;
    if (options !== undefined) updates.options = options;
    if (answer !== undefined) updates.answer = String(answer);
    if (module !== undefined) updates.module = module;
    if (moduleId !== undefined) updates.moduleId = moduleId;
    if (marks !== undefined) updates.marks = marks;
    await quizQ.update(updates);
    logger.info('QUIZ_QUESTION_UPDATED', { id, changes: updates });
    res.json({ success: true, question: quizQ });
  } catch (err) {
    logger.error('QUIZ_QUESTION_UPDATE_FAILED', { id, body: req.body, error: err.message });
    res.status(500).json({ success: false, message: "Error updating quiz question." });
  }
});

router.delete('/questions/quiz/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const deleted = await QuizQuestion.destroy({ where: { id } });
    if (!deleted) return res.status(404).json({ success: false, message: "Quiz question not found." });
    logger.info('QUIZ_QUESTION_DELETED', { id });
    res.json({ success: true, message: "Quiz question deleted." });
  } catch (err) {
    logger.error('QUIZ_QUESTION_DELETE_FAILED', { id, error: err.message });
    res.status(500).json({ success: false, message: "Error deleting quiz question." });
  }
});

router.put('/questions/coding/:codingQuestionId', async (req, res) => {
  const { codingQuestionId } = req.params;
  const { title, description, difficulty, language, testCases, module, moduleId, marks, assessmentId } = req.body;
  try {
    const codingQ = await CodingQuestion.findByPk(codingQuestionId);
    if (!codingQ) return res.status(404).json({ success: false, message: "Coding question not found." });
    const updates = {};
    if (assessmentId !== undefined) updates.assessmentId = assessmentId;
    if (title !== undefined) updates.title = title;
    if (description !== undefined) updates.description = description;
    if (difficulty !== undefined) updates.difficulty = difficulty;
    if (language !== undefined) updates.language = Array.isArray(language) ? language : [language];
    if (testCases !== undefined) updates.testCases = Array.isArray(testCases) ? testCases : [];
    if (module !== undefined) updates.module = module;
    if (moduleId !== undefined) updates.moduleId = moduleId;
    if (marks !== undefined) updates.marks = marks;
    await codingQ.update(updates);
    logger.info('CODING_QUESTION_UPDATED', { codingQuestionId, changes: updates });
    res.json({ success: true, question: codingQ });
  } catch (err) {
    logger.error('CODING_QUESTION_UPDATE_FAILED', { codingQuestionId, body: req.body, error: err.message });
    res.status(500).json({ success: false, message: "Error updating coding question." });
  }
});

router.delete('/questions/coding/:codingQuestionId', async (req, res) => {
  const { codingQuestionId } = req.params;
  try {
    const deleted = await CodingQuestion.destroy({ where: { codingQuestionId } });
    if (!deleted) return res.status(404).json({ success: false, message: "Coding question not found." });
    logger.info('CODING_QUESTION_DELETED', { codingQuestionId });
    res.json({ success: true, message: "Coding question deleted." });
  } catch (err) {
    logger.error('CODING_QUESTION_DELETE_FAILED', { codingQuestionId, error: err.message });
    res.status(500).json({ success: false, message: "Error deleting coding question." });
  }
});

// ── BULK QUESTION UPLOAD ──────────────────────────────────────
router.post('/questions/bulk', async (req, res) => {
  const { assessmentId, questions, type } = req.body;
  try {
    if (!questions || !Array.isArray(questions) || questions.length === 0)
      return res.status(400).json({ success: false, message: "No questions provided." });

    const createdQuestions = [];
    if (type === 'coding') {
      for (const q of questions) {
        const codingQuestionId = 'CQ' + Math.floor(100 + Math.random() * 900);
        const codingQ = await CodingQuestion.create({ codingQuestionId, assessmentId: assessmentId || "",
          title: q.title, description: q.description || q.desc || "",
          difficulty: q.difficulty || "Easy",
          language: Array.isArray(q.language) ? q.language : [q.language || "JavaScript"],
          testCases: q.testCases || (q.inputExample ? [{ input: q.inputExample, output: q.outputExample || "" }] : []),
          module: q.module || "Module 1", moduleId: q.moduleId || "" });
        createdQuestions.push(codingQ);
      }
    } else {
      let currentCount = await QuizQuestion.count({ where: { assessmentId } });
      for (const q of questions) {
        currentCount++;
        const quizQ = await QuizQuestion.create({ assessmentId, questionNo: q.questionNo || currentCount,
          question: q.question, options: q.options, answer: q.answer, module: q.module || "Module 1", moduleId: q.moduleId || "" });
        createdQuestions.push(quizQ);
      }
    }
    return res.json({ success: true, count: createdQuestions.length, questions: createdQuestions });
  } catch (error) {
    logger.error("Admin bulk upload error:", error);
    res.status(500).json({ success: false, message: "Error performing bulk upload." });
  }
});

module.exports = router;
