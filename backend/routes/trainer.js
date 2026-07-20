const express = require('express');
const router  = express.Router();
const Assessment        = require('../models/Assessment');
const AssessmentSchedule = require('../models/AssessmentSchedule');
const AssessmentSetting  = require('../models/AssessmentSetting');
const Module             = require('../models/Module');
const StudentModule      = require('../models/StudentModule');
const Evaluation         = require('../models/Evaluation');
const AssessmentResult   = require('../models/AssessmentResult');
const { QuizQuestion, CodingQuestion } = require('../models/Question');
const { QuizSubmission, CodingSubmission } = require('../models/Submission');
const { StudentProfile, HodProfile } = require('../models/Profile');
const User               = require('../models/User');
const logger             = require('../utils/logger');

// ── ASSESSMENT MANAGEMENT ─────────────────────────────────────
router.get('/assessments', async (req, res) => {
  try {
    const { moduleId, collegeId } = req.query;
    const where = {};
    if (moduleId)  where.moduleId  = moduleId;
    if (collegeId) where.collegeId = collegeId;
    const assessments = await Assessment.findAll({ where, order: [['createdAt','DESC']] });
    res.json(assessments);
  } catch { res.status(500).json({ success: false, message: "Error fetching assessments." }); }
});

router.post('/assessments', async (req, res) => {
  const { title, type, duration, totalMarks, createdBy, moduleId, collegeId, departmentId, batchId } = req.body;
  try {
    const assessmentId = 'ASM' + Math.floor(100 + Math.random() * 900);
    const assessment   = await Assessment.create({ assessmentId, title, type,
      duration: Number(duration || 30), totalMarks: Number(totalMarks || 100),
      createdBy: createdBy || "TR001", moduleId: moduleId || '',
      collegeId: collegeId || '', departmentId: departmentId || '', batchId: batchId || '', status: 'active' });
    res.json({ success: true, assessment });
  } catch { res.status(500).json({ success: false, message: "Error creating assessment header." }); }
});

// ── ASSESSMENT SCHEDULING ─────────────────────────────────────
router.get('/schedules', async (req, res) => {
  try {
    const { collegeId, departmentId } = req.query;
    const where = {};
    if (collegeId)    where.collegeId    = collegeId;
    if (departmentId) where.departmentId = departmentId;
    const schedules = await AssessmentSchedule.findAll({ where, order: [['scheduledDate','DESC']] });
    const enriched  = [];
    for (let s of schedules) {
      const assessment = await Assessment.findOne({ where: { assessmentId: s.assessmentId } });
      enriched.push({ ...s.toJSON(), assessmentTitle: assessment ? assessment.title : 'Unknown', assessmentType: assessment ? assessment.type : 'Unknown' });
    }
    res.json(enriched);
  } catch { res.status(500).json({ success: false, message: "Error fetching schedules." }); }
});

router.post('/schedules', async (req, res) => {
  const { assessmentId, scheduledDate, startTime, endTime, batchId, sectionId, departmentId, collegeId, createdBy } = req.body;
  try {
    if (!assessmentId || !scheduledDate || !startTime || !endTime)
      return res.status(400).json({ success: false, message: "Assessment, date, and times are required." });
    const scheduleId = 'SCH' + Math.floor(100 + Math.random() * 900);
    const schedule   = await AssessmentSchedule.create({ scheduleId, assessmentId, scheduledDate,
      startTime, endTime, batchId: batchId || '', sectionId: sectionId || '',
      departmentId: departmentId || '', collegeId: collegeId || '', createdBy: createdBy || '', status: 'scheduled' });
    res.json({ success: true, schedule });
  } catch { res.status(500).json({ success: false, message: "Error scheduling assessment." }); }
});

router.delete('/schedules/:scheduleId', async (req, res) => {
  try {
    await AssessmentSchedule.destroy({ where: { scheduleId: req.params.scheduleId } });
    res.json({ success: true, message: "Schedule deleted." });
  } catch { res.status(500).json({ success: false, message: "Error deleting schedule." }); }
});

// ── MODULE CRUD ───────────────────────────────────────────────
router.get('/modules', async (req, res) => {
  try {
    const modules = await Module.findAll({ where: { status: 'active' }, order: [['createdAt','DESC']] });
    res.json(modules);
  } catch { res.status(500).json({ success: false, message: "Error fetching modules." }); }
});

router.post('/modules', async (req, res) => {
  const { moduleName, description, departmentId, collegeId, semesterId, createdBy, type } = req.body;
  try {
    if (!moduleName) return res.status(400).json({ success: false, message: "Module name is required." });
    const moduleId = 'MOD' + Math.floor(100 + Math.random() * 900);
    const mod = await Module.create({ moduleId, moduleName: moduleName.trim(),
      description: description || '', departmentId: departmentId || '',
      collegeId: collegeId || '', semesterId: semesterId || '',
      createdBy: createdBy || '', type: type || 'mcq', status: 'active' });
    res.json({ success: true, module: mod });
  } catch (error) {
    logger.error("Module create error:", error);
    res.status(500).json({ success: false, message: "Error creating module." });
  }
});

router.put('/modules/:moduleId', async (req, res) => {
  const { moduleName, description, status } = req.body;
  try {
    const mod = await Module.findOne({ where: { moduleId: req.params.moduleId } });
    if (!mod) return res.status(404).json({ success: false, message: "Module not found." });
    if (moduleName) mod.moduleName = moduleName.trim();
    if (description !== undefined) mod.description = description;
    if (status) mod.status = status;
    await mod.save();
    res.json({ success: true, module: mod });
  } catch (error) {
    logger.error("Module update error:", error);
    res.status(500).json({ success: false, message: "Error updating module." });
  }
});

router.delete('/modules/:moduleId', async (req, res) => {
  try {
    const mod = await Module.findOne({ where: { moduleId: req.params.moduleId } });
    if (!mod) return res.status(404).json({ success: false, message: "Module not found." });
    await Module.update({ status: 'inactive' }, { where: { moduleId: req.params.moduleId } });
    res.json({ success: true, message: "Module deactivated." });
  } catch (error) {
    logger.error("Module delete error:", error);
    res.status(500).json({ success: false, message: "Error deactivating module." });
  }
});

// ── MODULE ASSIGNMENT ─────────────────────────────────────────

router.post('/modules/assign', async (req, res) => {
  const { moduleId, studentIds, batchId, assignedBy } = req.body;
  try {
    if (!moduleId) return res.status(400).json({ success: false, message: "Module ID is required." });
    let targetStudentIds = studentIds || [];
    if (batchId && (!studentIds || studentIds.length === 0)) {
      const profiles    = await StudentProfile.findAll({ where: { batchId } });
      targetStudentIds  = profiles.map(p => p.studentId);
    }
    if (targetStudentIds.length === 0)
      return res.status(400).json({ success: false, message: "No students to assign." });

    let assignedCount = 0;
    for (let sid of targetStudentIds) {
      try {
        await StudentModule.create({ studentId: sid, moduleId, assignedBy: assignedBy || '', status: 'assigned' });
        assignedCount++;
      } catch (e) { if (!e.message.includes('Validation error')) logger.error(e); } // skip duplicates
    }
    res.json({ success: true, message: `Module assigned to ${assignedCount} students.`, assignedCount });
  } catch (error) {
    logger.error("Module assign error:", error);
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
  } catch { res.status(500).json({ success: false, message: "Error fetching module assignments." }); }
});

// ── QUESTION BANK ─────────────────────────────────────────────
router.post('/questions/quiz', async (req, res) => {
  const { assessmentId, questionNo, question, options, answer, module, moduleId } = req.body;
  try {
    const qNo   = questionNo || (await QuizQuestion.count({ where: { assessmentId } })) + 1;
    const quizQ = await QuizQuestion.create({ assessmentId, questionNo: qNo, question, options, answer,
      module: module || "Module 1", moduleId: moduleId || '' });
    res.json({ success: true, question: quizQ });
  } catch (error) {
    logger.error(error);
    res.status(500).json({ success: false, message: "Error adding quiz question." });
  }
});

router.post('/questions/coding', async (req, res) => {
  const { title, description, difficulty, language, testCases, assessmentId, module, moduleId } = req.body;
  try {
    const codingQuestionId = 'CQ' + Math.floor(100 + Math.random() * 900);
    const codingQ = await CodingQuestion.create({ codingQuestionId, assessmentId: assessmentId || "",
      title, description, difficulty: difficulty || "Easy",
      language: Array.isArray(language) ? language : [language],
      testCases: testCases || [], module: module || "Module 1", moduleId: moduleId || '' });
    res.json({ success: true, question: codingQ });
  } catch (error) {
    logger.error(error);
    res.status(500).json({ success: false, message: "Error adding coding question." });
  }
});

// ── VIEW ASSIGNED STUDENTS ────────────────────────────────────
router.get('/students', async (req, res) => {
  try {
    const { collegeId, departmentId, batchId } = req.query;
    const where = {};
    if (collegeId)    where.collegeId    = collegeId;
    if (departmentId) where.departmentId = departmentId;
    if (batchId)      where.batchId      = batchId;

    const profiles    = await StudentProfile.findAll({ where });
    const studentsList = [];
    for (let p of profiles) {
      const user = await User.findOne({ where: { userId: p.userId } });
      if (user && user.status === 'active' && user.password !== 'waiting_registration') {
        studentsList.push({ id: p.studentId, name: user.name, email: user.email,
          department: p.department, college: p.college, batchId: p.batchId, sectionId: p.sectionId,
          points: p.points, level: p.level, completedAssessments: p.completedAssessments });
      }
    }
    res.json(studentsList);
  } catch { res.status(500).json({ success: false, message: "Error fetching students." }); }
});

// ── SUBMISSIONS & EVALUATION ──────────────────────────────────
router.get('/submissions', async (req, res) => {
  try {
    const quizSubs   = await QuizSubmission.findAll({ order: [['submittedAt','DESC']] });
    const codingSubs = await CodingSubmission.findAll({ order: [['submittedAt','DESC']] });
    const formattedSubs = [];

    for (let qs of quizSubs) {
      const profile = await StudentProfile.findOne({ where: { studentId: qs.studentId } });
      const user    = profile ? await User.findOne({ where: { userId: profile.userId } }) : null;
      const ass     = await Assessment.findOne({ where: { assessmentId: qs.assessmentId } });
      formattedSubs.push({ id: qs.id, type: 'Quiz', studentId: qs.studentId,
        studentName: user ? user.name : "Unknown student", department: profile ? profile.department : "Unknown",
        title: ass ? ass.title : "Quiz Assessment", score: qs.score,
        details: `Scored ${qs.score}%`, submittedAt: qs.submittedAt });
    }
    for (let cs of codingSubs) {
      const profile = await StudentProfile.findOne({ where: { studentId: cs.studentId } });
      const user    = profile ? await User.findOne({ where: { userId: profile.userId } }) : null;
      const cq      = await CodingQuestion.findOne({ where: { codingQuestionId: cs.codingQuestionId } });
      formattedSubs.push({ id: cs.id, type: 'Coding', studentId: cs.studentId,
        studentName: user ? user.name : "Unknown student", department: profile ? profile.department : "Unknown",
        title: cq ? cq.title : "Coding Sandbox", score: cs.score,
        details: `${cs.passedTestCases}/${cs.totalTestCases} test cases passed (${cs.language})`,
        code: cs.code, language: cs.language, submittedAt: cs.submittedAt });
    }
    formattedSubs.sort((a,b) => new Date(b.submittedAt) - new Date(a.submittedAt));
    res.json(formattedSubs);
  } catch (error) {
    logger.error("Submissions fetch error:", error);
    res.status(500).json({ success: false, message: "Error compiling submissions report." });
  }
});

router.post('/evaluate', async (req, res) => {
  const { studentId, assessmentId, quizMarks, codingMarks, remarks, evaluatedBy } = req.body;
  try {
    const totalMarks   = (Number(quizMarks) || 0) + (Number(codingMarks) || 0);
    const evaluationId = 'EVL' + Math.floor(100 + Math.random() * 900);

    await Evaluation.upsert({ evaluationId, studentId, assessmentId,
      quizMarks: Number(quizMarks) || 0, codingMarks: Number(codingMarks) || 0,
      totalMarks, remarks: remarks || '', evaluatedBy: evaluatedBy || 'trainer', evaluatedAt: new Date() });
    const evaluation = await Evaluation.findOne({ where: { studentId, assessmentId } });

    const assessment = await Assessment.findOne({ where: { assessmentId } });
    const maxMarks   = assessment ? assessment.totalMarks : 100;
    const percentage = Math.round((totalMarks / maxMarks) * 100);
    const grade      = percentage >= 90 ? 'A' : percentage >= 75 ? 'B' : percentage >= 60 ? 'C' : percentage >= 40 ? 'D' : 'F';
    const resultId   = 'RES' + Math.floor(100 + Math.random() * 900);

    await AssessmentResult.upsert({ resultId, studentId, assessmentId,
      moduleId: assessment ? assessment.moduleId : '', totalScore: totalMarks, maxScore: maxMarks,
      percentage, grade, status: percentage >= 40 ? 'pass' : 'fail', generatedAt: new Date() });

    res.json({ success: true, evaluation, percentage, grade });
  } catch (error) {
    logger.error("Evaluation error:", error);
    res.status(500).json({ success: false, message: "Error evaluating submission." });
  }
});

router.get('/results', async (req, res) => {
  try {
    const results  = await AssessmentResult.findAll({ order: [['generatedAt','DESC']] });
    const enriched = [];
    for (let r of results) {
      const profile    = await StudentProfile.findOne({ where: { studentId: r.studentId } });
      const user       = profile ? await User.findOne({ where: { userId: profile.userId } }) : null;
      const assessment = await Assessment.findOne({ where: { assessmentId: r.assessmentId } });
      enriched.push({ ...r.toJSON(), studentName: user ? user.name : 'Unknown',
        department: profile ? profile.department : 'Unknown', assessmentTitle: assessment ? assessment.title : 'Unknown' });
    }
    res.json(enriched);
  } catch (error) {
    logger.error("Error fetching results:", error);
    res.status(500).json({ success: false, message: "Error fetching results." });
  }
});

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
    logger.error("Bulk upload error:", error);
    res.status(500).json({ success: false, message: "Error performing bulk upload." });
  }
});

// ── HOD INFO ──────────────────────────────────────────────────
router.get('/hod-info', async (req, res) => {
  try {
    const { collegeId, departmentId } = req.query;
    const where = {};
    if (collegeId)    where.collegeId    = collegeId;
    if (departmentId) where.departmentId = departmentId;
    const hodProfile = await HodProfile.findOne({ where });
    if (!hodProfile)
      return res.json({ success: false, message: "No HOD found for this college/department." });
    const hodUser = await User.findOne({ where: { userId: hodProfile.userId } });
    res.json({
      success: true,
      hodName: hodUser ? hodUser.name : 'Unknown',
      hodEmail: hodUser ? hodUser.email : '',
      hodId: hodProfile.hodId
    });
  } catch (error) {
    logger.error("HOD info error:", error);
    res.status(500).json({ success: false, message: "Error fetching HOD info." });
  }
});

// ── GET /api/trainer/notifications ──────────────────────────
router.get('/notifications', async (req, res) => {
  try {
    const { userId } = req.query;
    const { Notification } = require('../models/Metric');
    const list = await Notification.findAll({
      where: { userId: userId || 'USR200' },
      order: [['createdAt', 'DESC']]
    });
    res.json({ success: true, notifications: list });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
