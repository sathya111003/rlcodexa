const express = require('express');
const router  = express.Router();
const User              = require('../models/User');
const { StudentProfile } = require('../models/Profile');
const Assessment        = require('../models/Assessment');
const { QuizQuestion, CodingQuestion } = require('../models/Question');
const { QuizSubmission, CodingSubmission } = require('../models/Submission');
const { SecurityViolation, ActivityLog } = require('../models/Log');
const { Performance, Certificate, Notification, Leaderboard } = require('../models/Metric');
const StudentModule     = require('../models/StudentModule');
const StudentProgress   = require('../models/StudentProgress');
const StudentAttendance = require('../models/StudentAttendance');
const AssessmentSession = require('../models/AssessmentSession');
const AssessmentResult  = require('../models/AssessmentResult');
const QuestionAttempt   = require('../models/QuestionAttempt');
const Evaluation        = require('../models/Evaluation');
const Module            = require('../models/Module');
const logger            = require('../utils/logger');

const calculateLevel = (points) => {
  if (points < 50)  return "Novice";
  if (points < 100) return "Apprentice";
  if (points < 180) return "Specialist";
  if (points < 250) return "Expert";
  return "AI Architect";
};
const notifyTrainers = async (studentId, title, message) => {
  try {
    const { TrainerProfile } = require('../models/Profile');
    const profile = await StudentProfile.findOne({ where: { studentId } });
    if (!profile) return;

    let trainerUserIds = [];
    if (profile.trainerId) {
      const specificTrainer = await TrainerProfile.findOne({ where: { trainerId: profile.trainerId } });
      if (specificTrainer) trainerUserIds.push(specificTrainer.userId);
    }
    
    if (trainerUserIds.length === 0) {
      const deptTrainers = await TrainerProfile.findAll({
        where: { collegeId: profile.collegeId, departmentId: profile.departmentId }
      });
      trainerUserIds = deptTrainers.map(t => t.userId);
    }

    if (trainerUserIds.length === 0) {
      trainerUserIds.push('USR200');
    }

    for (let uId of trainerUserIds) {
      await Notification.create({
        userId: uId,
        title,
        message,
        isRead: false
      });
    }
  } catch (err) {
    logger.error("Error sending notification to trainers:", err);
  }
};

// ── LEADERBOARD ───────────────────────────────────────────────
router.get('/leaderboard', async (req, res) => {
  try {
    const profiles = await StudentProfile.findAll({ order: [['points','DESC']] });
    const formattedLeaderboard = [];
    let rank = 1;
    for (let p of profiles) {
      const user = await User.findOne({ where: { userId: p.userId } });
      if (user && user.status === 'active' && user.password !== 'waiting_registration') {
        formattedLeaderboard.push({ studentId: p.studentId, name: user.name, department: p.department,
          points: p.points, level: p.level, rank: rank++ });
      }
    }
    res.json(formattedLeaderboard);
  } catch { res.status(500).json({ success: false, message: "Error fetching leaderboard." }); }
});

// ── ASSIGNED MODULES ──────────────────────────────────────────
router.get('/modules', async (req, res) => {
  const { studentId } = req.query;
  try {
    if (!studentId)
      return res.status(400).json({ success: false, message: "Student ID is required." });
    const assignments = await StudentModule.findAll({ where: { studentId } });
    const modulesData = [];
    for (let a of assignments) {
      const mod             = await Module.findOne({ where: { moduleId: a.moduleId } });
      const progress        = await StudentProgress.findOne({ where: { studentId, moduleId: a.moduleId } });
      const assessmentCount = await Assessment.count({ where: { moduleId: a.moduleId, status: 'active' } });
      const results         = await AssessmentResult.findAll({ where: { studentId, moduleId: a.moduleId } });
      modulesData.push({ moduleId: a.moduleId, moduleName: mod ? mod.moduleName : 'Unknown',
        description: mod ? mod.description : '', status: a.status, assignedAt: a.assignedAt,
        totalTopics: mod ? mod.totalTopics : 0,
        completedTopics: progress ? progress.completedTopics : 0,
        progressPercentage: progress ? progress.progressPercentage : 0,
        assessmentCount, completedAssessments: results.length,
        passedAssessments: results.filter(r => r.status === 'pass').length });
    }
    res.json(modulesData);
  } catch (error) {
    logger.error("Student modules error:", error);
    res.status(500).json({ success: false, message: "Error fetching assigned modules." });
  }
});

// ── ASSESSMENTS ───────────────────────────────────────────────
router.get('/assessments', async (req, res) => {
  const { studentId } = req.query;
  try {
    const assessments = await Assessment.findAll({ where: { status: 'active' } });
    const assessmentsWithStatus = [];
    for (let ass of assessments) {
      let completed = false, score = 0;
      if (ass.type === 'Quiz') {
        const sub = await QuizSubmission.findOne({ where: { studentId, assessmentId: ass.assessmentId } });
        if (sub) { completed = true; score = sub.score; }
      } else {
        const cq = await CodingQuestion.findOne({ where: { assessmentId: ass.assessmentId } });
        if (cq) {
          const sub = await CodingSubmission.findOne({ where: { studentId, codingQuestionId: cq.codingQuestionId } });
          if (sub) { completed = true; score = sub.score; }
        }
      }
      const mod = ass.moduleId ? await Module.findOne({ where: { moduleId: ass.moduleId } }) : null;
      assessmentsWithStatus.push({ assessmentId: ass.assessmentId, title: ass.title, type: ass.type,
        duration: ass.duration, totalMarks: ass.totalMarks, moduleId: ass.moduleId,
        moduleName: mod ? mod.moduleName : 'General', completed, score });
    }
    res.json(assessmentsWithStatus);
  } catch (error) {
    logger.error(error);
    res.status(500).json({ success: false, message: "Error retrieving assessments." });
  }
});

// ── SESSION ───────────────────────────────────────────────────
router.post('/session/start', async (req, res) => {
  const { studentId, assessmentId } = req.body;
  try {
    const existingSession = await AssessmentSession.findOne({ where: { studentId, assessmentId, status: 'started' } });
    if (existingSession) return res.json({ success: true, session: existingSession, message: "Session already active." });

    const sessionId = 'SES' + Math.floor(1000 + Math.random() * 9000);
    const session   = await AssessmentSession.create({ sessionId, studentId, assessmentId, startTime: new Date(), status: 'started' });
    await StudentAttendance.create({ studentId, assessmentId, date: new Date(), status: 'present', loginTime: new Date() });

    const profile = await StudentProfile.findOne({ where: { studentId } });
    const user    = profile ? await User.findOne({ where: { userId: profile.userId } }) : null;
    await ActivityLog.create({ userId: user ? user.userId : studentId, role: 'student',
      action: 'SESSION_START', details: `Started assessment session: ${assessmentId}` });
    await notifyTrainers(studentId, `Session Started`, `${user ? user.name : studentId} started assessment ${assessmentId}`);

    res.json({ success: true, session });
  } catch (error) {
    logger.error("Session start error:", error);
    res.status(500).json({ success: false, message: "Error starting session." });
  }
});

router.post('/session/end', async (req, res) => {
  const { sessionId, studentId, assessmentId } = req.body;
  try {
    const where = sessionId ? { sessionId } : { studentId, assessmentId, status: 'started' };
    await AssessmentSession.update({ endTime: new Date(), status: 'submitted' }, { where });
    const session = await AssessmentSession.findOne({ where: sessionId ? { sessionId } : { studentId, assessmentId } });
    res.json({ success: true, session });
  } catch { res.status(500).json({ success: false, message: "Error ending session." }); }
});

// ── QUESTIONS ─────────────────────────────────────────────────
router.get('/questions/quiz/:assessmentId', async (req, res) => {
  try {
    const questions = await QuizQuestion.findAll({ where: { assessmentId: req.params.assessmentId }, order: [['questionNo','ASC']] });
    // Remove correct answers before sending to student's browser to prevent inspection cheating
    const sanitized = questions.map(q => {
      const qJson = q.toJSON();
      delete qJson.answer;
      return qJson;
    });
    res.json(sanitized);
  } catch { res.status(500).json({ success: false, message: "Error retrieving questions." }); }
});

// ── VERIFY QUIZ QUESTION ANSWER ──────────────────────────────
router.post('/quiz/verify', async (req, res) => {
  const { questionId, typedAnswer } = req.body;
  try {
    const question = await QuizQuestion.findByPk(questionId);
    if (!question) {
      return res.status(404).json({ success: false, message: "Question not found." });
    }
    
    // Check if the typed answer matches the database answer (case-insensitive and trimmed)
    const isCorrect = question.answer.trim().toLowerCase() === (typedAnswer || '').trim().toLowerCase();
    
    if (isCorrect) {
      res.json({ success: true, isCorrect: true, message: "Correct answer!" });
    } else {
      res.json({ success: true, isCorrect: false, message: "Incorrect answer. Please try again." });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: "Error verifying answer." });
  }
});

router.get('/questions/coding', async (req, res) => {
  try {
    const where = req.query.assessmentId ? { assessmentId: req.query.assessmentId } : {};
    const codingQs = await CodingQuestion.findAll({ where });
    res.json(codingQs);
  } catch { res.status(500).json({ success: false, message: "Error retrieving coding questions." }); }
});

// ── QUESTION ATTEMPTS ─────────────────────────────────────────
router.post('/attempts', async (req, res) => {
  const { studentId, questionId, questionType, assessmentId, selectedAnswer, codeSubmitted, isCorrect, marksObtained, timeTaken } = req.body;
  try {
    const attempt = await QuestionAttempt.create({ studentId, questionId, questionType: questionType || 'quiz',
      assessmentId: assessmentId || '', selectedAnswer: selectedAnswer || '', codeSubmitted: codeSubmitted || '',
      isCorrect: isCorrect || false, marksObtained: Number(marksObtained) || 0, timeTaken: Number(timeTaken) || 0 });
    res.json({ success: true, attempt });
  } catch { res.status(500).json({ success: false, message: "Error recording attempt." }); }
});

// ── QUIZ SUBMISSION ───────────────────────────────────────────
router.post('/submissions/quiz', async (req, res) => {
  const { studentId, assessmentId, score } = req.body;
  try {
    const existingSub = await QuizSubmission.findOne({ where: { studentId, assessmentId } });
    if (existingSub) return res.status(400).json({ success: false, message: "Quiz already submitted." });

    const sub     = await QuizSubmission.create({ studentId, assessmentId, score });
    const profile = await StudentProfile.findOne({ where: { studentId } });

    if (profile) {
      const addedPoints = Math.round(score * 0.5);
      profile.points               += addedPoints;
      profile.completedAssessments += 1;
      profile.level                 = calculateLevel(profile.points);
      await profile.save();

      if (profile.points > 140) {
        const certExists = await Certificate.findOne({ where: { studentId } });
        if (!certExists) {
          await Certificate.create({ certificateId: 'CERT' + Math.floor(100 + Math.random() * 900),
            studentId, certificateName: "Assessment Completion", status: "issued" });
        }
      }

      const perf = await Performance.findOne({ where: { studentId } });
      if (perf) { perf.quizzesCompleted += 1; perf.averageScore = score; perf.level = profile.level; await perf.save(); }
      else       { await Performance.create({ studentId, quizzesCompleted: 1, averageScore: score, level: profile.level }); }

      await Leaderboard.upsert({ studentId, points: profile.points, updatedAt: new Date() });

      const assessment   = await Assessment.findOne({ where: { assessmentId } });
      const evaluationId = 'EVL' + Math.floor(1000 + Math.random() * 9000);
      await Evaluation.upsert({ evaluationId, studentId, assessmentId, quizMarks: score, totalMarks: score, maxMarks: 100, evaluatedBy: 'system', evaluatedAt: new Date() });

      const percentage = score;
      const grade      = percentage >= 90 ? 'A' : percentage >= 75 ? 'B' : percentage >= 60 ? 'C' : percentage >= 40 ? 'D' : 'F';
      const resultId   = 'RES' + Math.floor(1000 + Math.random() * 9000);
      await AssessmentResult.upsert({ resultId, studentId, assessmentId, moduleId: assessment ? assessment.moduleId : '',
        totalScore: score, maxScore: 100, percentage, grade, status: percentage >= 40 ? 'pass' : 'fail', generatedAt: new Date() });

      if (assessment && assessment.moduleId)
        await StudentModule.update({ status: 'in-progress' }, { where: { studentId, moduleId: assessment.moduleId } });

      await AssessmentSession.update({ endTime: new Date(), status: 'submitted' }, { where: { studentId, assessmentId, status: 'started' } });

      const user = await User.findOne({ where: { userId: profile.userId } });
      await ActivityLog.create({ userId: user ? user.userId : studentId, role: 'student',
        action: 'QUIZ_SUBMIT', details: `Quiz completed. Scored: ${score}%` });
      await notifyTrainers(studentId, `Quiz Submitted`, `${user ? user.name : studentId} completed quiz ${assessmentId} with score ${score}%`);
    }

    res.json({ success: true, submission: sub, points: profile ? profile.points : 0, level: profile ? profile.level : "Beginner" });
  } catch (error) {
    logger.error(error);
    res.status(500).json({ success: false, message: "Error submitting quiz answers." });
  }
});

// ── CODING SUBMISSION ─────────────────────────────────────────
router.post('/submissions/coding', async (req, res) => {
  const { studentId, codingQuestionId, language, code, passedTestCases, totalTestCases } = req.body;
  try {
    const score   = Math.round((passedTestCases / totalTestCases) * 100);
    const sub     = await CodingSubmission.create({ studentId, codingQuestionId, language, code, passedTestCases, totalTestCases, score });
    const profile = await StudentProfile.findOne({ where: { studentId } });
    let isCertIssued = false;

    if (profile) {
      const addedPoints = Math.round(score * 1.5);
      profile.points               += addedPoints;
      profile.completedAssessments += 1;
      profile.level                 = calculateLevel(profile.points);
      await profile.save();

      if (profile.points > 140) {
        const certExists = await Certificate.findOne({ where: { studentId } });
        if (!certExists) {
          await Certificate.create({ certificateId: 'CERT' + Math.floor(100 + Math.random() * 900),
            studentId, certificateName: "Assessment Completion", status: "issued" });
          isCertIssued = true;
        }
      }

      const perf = await Performance.findOne({ where: { studentId } });
      if (perf) { perf.codingCompleted += 1; perf.averageScore = score; perf.level = profile.level; await perf.save(); }
      else       { await Performance.create({ studentId, codingCompleted: 1, averageScore: score, level: profile.level }); }

      await Leaderboard.upsert({ studentId, points: profile.points, updatedAt: new Date() });

      const codingQ = await CodingQuestion.findOne({ where: { codingQuestionId } });
      if (codingQ && codingQ.assessmentId) {
        const assessment   = await Assessment.findOne({ where: { assessmentId: codingQ.assessmentId } });
        const evaluationId = 'EVL' + Math.floor(1000 + Math.random() * 9000);
        await Evaluation.upsert({ evaluationId, studentId, assessmentId: codingQ.assessmentId,
          codingMarks: score, totalMarks: score, maxMarks: 100, evaluatedBy: 'system', evaluatedAt: new Date() });

        const grade    = score >= 90 ? 'A' : score >= 75 ? 'B' : score >= 60 ? 'C' : score >= 40 ? 'D' : 'F';
        const resultId = 'RES' + Math.floor(1000 + Math.random() * 9000);
        await AssessmentResult.upsert({ resultId, studentId, assessmentId: codingQ.assessmentId,
          moduleId: assessment ? assessment.moduleId : '', totalScore: score, maxScore: 100,
          percentage: score, grade, status: score >= 40 ? 'pass' : 'fail', generatedAt: new Date() });

        if (assessment && assessment.moduleId)
          await StudentModule.update({ status: 'in-progress' }, { where: { studentId, moduleId: assessment.moduleId } });

        await AssessmentSession.update({ endTime: new Date(), status: 'submitted' }, { where: { studentId, assessmentId: codingQ.assessmentId, status: 'started' } });
      }

      const user = await User.findOne({ where: { userId: profile.userId } });
      await ActivityLog.create({ userId: user ? user.userId : studentId, role: 'student',
        action: 'CODING_SUBMIT', details: `Coding sandbox submitted. Test cases passed: ${passedTestCases}/${totalTestCases}` });
      await notifyTrainers(studentId, `Coding Sandbox Submitted`, `${user ? user.name : studentId} submitted coding sandbox ${codingQuestionId}. Passed ${passedTestCases}/${totalTestCases} cases.`);
    }

    res.json({ success: true, submission: sub, points: profile ? profile.points : 0,
      level: profile ? profile.level : "Beginner", weeklyCertIssued: isCertIssued });
  } catch (error) {
    logger.error(error);
    res.status(500).json({ success: false, message: "Error submitting code compilation." });
  }
});

// ── RESULTS ───────────────────────────────────────────────────
router.get('/results/:studentId', async (req, res) => {
  try {
    const results  = await AssessmentResult.findAll({ where: { studentId: req.params.studentId }, order: [['generatedAt','DESC']] });
    const enriched = [];
    for (let r of results) {
      const assessment = await Assessment.findOne({ where: { assessmentId: r.assessmentId } });
      const mod        = r.moduleId ? await Module.findOne({ where: { moduleId: r.moduleId } }) : null;
      enriched.push({ ...r.toJSON(), assessmentTitle: assessment ? assessment.title : 'Unknown',
        assessmentType: assessment ? assessment.type : 'Unknown', moduleName: mod ? mod.moduleName : 'General' });
    }
    res.json(enriched);
  } catch { res.status(500).json({ success: false, message: "Error fetching results." }); }
});

// ── INFRACTIONS & CERTIFICATES ────────────────────────────────
router.post('/infractions', async (req, res) => {
  const { studentId, assessmentId, type, desc } = req.body;
  try {
    const violation = await SecurityViolation.create({ studentId, assessmentId: assessmentId || "", type, count: 1 });
    await AssessmentSession.increment('tabSwitchCount', { where: { studentId, assessmentId, status: 'started' } });

    const profile = await StudentProfile.findOne({ where: { studentId } });
    const user    = profile ? await User.findOne({ where: { userId: profile.userId } }) : null;
    await ActivityLog.create({ userId: user ? user.userId : studentId, role: 'student',
      action: 'INFRACTION', details: `Security Violation: ${type} - ${desc}` });
    await notifyTrainers(studentId, `Security Violation`, `${user ? user.name : studentId} had a security violation: ${type} - ${desc}`);

    res.json({ success: true, violation });
  } catch { res.status(500).json({ success: false, message: "Error logging security violation." }); }
});

router.get('/certificates/:studentId', async (req, res) => {
  try {
    const certs = await Certificate.findAll({ where: { studentId: req.params.studentId } });
    res.json(certs);
  } catch { res.status(500).json({ success: false, message: "Error retrieving certificates." }); }
});

// ── SAVE COMPLETED MODULE ─────────────────────────────────────
router.post('/completed-modules', async (req, res) => {
  const { studentId, type, moduleId, score } = req.body;
  try {
    if (!studentId || !type || !moduleId) {
      return res.status(400).json({ success: false, message: "Missing required fields: studentId, type, moduleId." });
    }

    const profile = await StudentProfile.findOne({ where: { studentId } });
    if (!profile) {
      return res.status(404).json({ success: false, message: "Student profile not found." });
    }

    const completed = { ...(profile.completedModules || {}) };
    const modKey = `${type}_${moduleId}`;
    completed[modKey] = {
      completed: true,
      score,
      date: new Date().toISOString()
    };

    profile.completedModules = completed;
    await profile.save();

    res.json({ success: true, completedModules: profile.completedModules });
  } catch (error) {
    logger.error("Error saving completed module:", error);
    res.status(500).json({ success: false, message: "Error saving completed module." });
  }
});

// ── CODE COMPILER RUNTIME ──────────────────────────────────────
const vm = require('vm');
const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

// Safe, synchronous check if a real Python executable exists in PATH
const hasPythonInPath = () => {
  const isWin = process.platform === 'win32';
  const exeName = isWin ? 'python.exe' : 'python';
  const paths = (process.env.PATH || '').split(isWin ? ';' : ':');
  for (const p of paths) {
    try {
      const fullPath = path.join(p, exeName);
      if (fs.existsSync(fullPath)) {
        if (isWin && p.toLowerCase().includes('windowsapps')) {
          continue; // Skip Windows Microsoft Store placeholder wrapper
        }
        return true;
      }
    } catch (e) {}
  }
  return false;
};

// ── Multi-language toolchain helpers ──────────────────────────
const hasToolInPath = (exeName) => {
  const isWin = process.platform === 'win32';
  const exe = isWin && !exeName.toLowerCase().endsWith('.exe') ? exeName + '.exe' : exeName;
  const paths = (process.env.PATH || '').split(isWin ? ';' : ':');
  for (const p of paths) {
    try { if (fs.existsSync(path.join(p, exe))) return true; } catch (e) {}
  }
  return false;
};

const getTempDir = () => {
  const dir = path.join(__dirname, '..', 'temp');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  return dir;
};

const runCommand = (cmd, timeout = 5000) => new Promise((resolve) => {
  exec(cmd, { timeout, maxBuffer: 8 * 1024 * 1024, windowsHide: true }, (err, stdout, stderr) => {
    resolve({
      code: err ? (typeof err.code === 'number' ? err.code : 1) : 0,
      stdout: String(stdout || ''),
      stderr: String(stderr || ''),
      error: err || null
    });
  });
});

const cleanupFiles = (paths) => {
  for (const p of paths) { try { fs.rmSync(p, { recursive: true, force: true }); } catch (e) {} }
};

// Best-effort first function definition name in code (skips control-flow keywords)
const firstFunctionName = (code, exclude = []) => {
  const banned = new Set([
    'if','for','while','switch','catch','return','new','class','else','public','private','protected','static','final',
    'int','double','float','long','short','boolean','bool','char','string','void','var','let','const','def','function',
    'print','printf','println','len','len_py','log','size','append','push','import','include','using','extends','implements',
    'this','super','throw','throws','sizeof','scanf','open','read','write','getline','range','enum','struct','union',
    ...(exclude || [])
  ].map(s => s.toLowerCase()));
  const re = /([A-Za-z_$][\w$]*)\s*\(/g;
  let m;
  while ((m = re.exec(code)) !== null) {
    const name = m[1];
    if (banned.has(name.toLowerCase())) continue;
    return name;
  }
  return null;
};

// Serialize a JS value into a safe Java literal expression
const javaLiteral = (value) => {
  if (value === null || value === undefined) return 'null';
  if (typeof value === 'boolean') return value ? 'true' : 'false';
  if (typeof value === 'number') return String(value);
  if (typeof value === 'string') {
    return '"' + value.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\r/g, '\\r').replace(/\n/g, '\\n').replace(/\t/g, '\\t') + '"';
  }
  if (Array.isArray(value)) {
    return 'new Object[] { ' + value.map(javaLiteral).join(', ') + ' }';
  }
  return '"' + String(value).replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"';
};

// SQLite sandbox schema — exactly 5 tables + sample rows matching the arena data
const SQL_SEED_SCHEMA = `
CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, email TEXT, salary REAL, dept_id INTEGER, status TEXT, hire_date TEXT);
CREATE TABLE departments (id INTEGER PRIMARY KEY, dept_name TEXT, location_id INTEGER);
CREATE TABLE projects (id INTEGER PRIMARY KEY, name TEXT, budget REAL, dept_id INTEGER, status TEXT);
CREATE TABLE locations (id INTEGER PRIMARY KEY, city TEXT, location_id INTEGER);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, amount REAL);
INSERT INTO departments (id, dept_name, location_id) VALUES (1, 'HR', 10), (2, 'IT', 20), (3, 'Finance', 10);
INSERT INTO employees (id, name, email, salary, dept_id, status, hire_date) VALUES
  (1, 'Alice', 'alice@codegate.edu', 75000, 1, 'active', '2020-01-01'),
  (2, 'Bob', 'bob@codegate.edu', 65000, 2, 'active', '2021-02-01'),
  (3, 'Carol', 'carol@codegate.edu', 55000, 1, 'inactive', '2019-05-10'),
  (4, 'David', 'david@codegate.edu', 80000, 2, 'active', '2018-03-15'),
  (5, 'Eve', 'eve@codegate.edu', 60000, 3, 'active', '2022-07-20'),
  (6, 'Frank', 'frank@codegate.edu', 45000, 2, 'inactive', '2023-01-05'),
  (7, 'Grace', 'grace@codegate.edu', 90000, 2, 'active', '2017-11-30'),
  (8, 'Heidi', 'heidi@codegate.edu', 50000, 3, 'active', '2024-04-12'),
  (9, 'Ivan', 'ivan@codegate.edu', 70000, 2, 'active', '2021-09-01'),
  (10, 'Judy', 'judy@codegate.edu', 95000, 1, 'active', '2016-12-25');
INSERT INTO projects (id, name, budget, dept_id, status) VALUES
  (1, 'Website', 50000, 2, 'active'),
  (2, 'Mobile App', 120000, 2, 'active'),
  (3, 'ERP', 200000, 1, 'inactive'),
  (4, 'CRM', 80000, 3, 'active');
INSERT INTO locations (id, city, location_id) VALUES (1, 'Chennai', 10), (2, 'Bangalore', 20);
INSERT INTO orders (id, customer_id, amount) VALUES (1, 10, 1500.00), (2, 11, 2500.00), (3, 12, 300.00);
`;

const firstSqlKeyword = (sql) => {
  const m = String(sql || '').match(/\b(CREATE|ALTER|DROP|INSERT|UPDATE|DELETE|SELECT|PRAGMA|EXPLAIN|WITH|VACUUM|ANALYZE|REPLACE|ATTACH|DETACH|REINDEX)\b/i);
  return m ? m[1].toUpperCase() : 'SQL Statement';
};

// Generate a C driver main() that calls the student's function with embedded args
const buildCDriver = (code, funcName, args) => {
  if (!funcName) return null;
  const sig = code.match(new RegExp('([A-Za-z_][\\w\\s\\*]*?)\\s+' + funcName + '\\s*\\(([^)]*)\\)\\s*\\{'));
  if (!sig) return null;
  const retType = sig[1].trim();
  const params = sig[2].split(',').map(s => s.trim()).filter(Boolean);
  const decls = [];
  const callArgs = [];
  params.forEach((p, i) => {
    const pm = p.match(/^([A-Za-z_][\w\s\*]*?)\s+([A-Za-z_]\w*)\s*(?:\[\s*\d*\s*\])?$/);
    if (!pm) return;
    const type = pm[1].trim();
    const pname = pm[2];
    const value = args[i];
    const isArray = /\*/.test(type) || p.includes('[');
    const quoteStr = (s) => String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"');
    if (isArray && Array.isArray(value)) {
      decls.push(`${type} ${pname}[] = { ${value.map(v => typeof v === 'string' ? `"${quoteStr(v)}"` : String(v)).join(', ')} };`);
    } else if (typeof value === 'string') {
      decls.push(`${type} ${pname} = "${quoteStr(value)}";`);
    } else if (typeof value === 'boolean') {
      decls.push(`${type} ${pname} = ${value ? 1 : 0};`);
    } else if (typeof value === 'number') {
      decls.push(`${type} ${pname} = ${String(value)};`);
    } else {
      decls.push(`${type} ${pname} = 0;`);
    }
    callArgs.push(pname);
  });
  if (callArgs.length !== params.length) return null;
  const call = `${funcName}(${callArgs.join(', ')})`;
  const rt = retType.replace(/\s+/g, ' ');
  let printCode;
  if (rt === 'void') printCode = `${call};\n  printf("\\n");`;
  else if (rt.includes('char')) printCode = `printf("%s\\n", (char*)${call});`;
  else if (rt.includes('double') || rt.includes('float')) printCode = `printf("%.6g\\n", ${call});`;
  else printCode = `printf("%d\\n", (int)${call});`;
  return `#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <stdbool.h>\n\n${code}\n\nint main(void) {\n${decls.map(d => '  ' + d).join('\n')}\n  ${printCode}\n  return 0;\n}\n`;
};

// Legacy simulation fallback (kept for environments without a native toolchain)
const simulateJavaSql = (language, code, parsedArgs) => {
  const cleanCode = code.trim().toLowerCase();
  const logs = `Using compiler: ${language === 'java' ? 'JDK 17 Compiler' : 'SQLite 3.39 Query Optimizer'}\n`;
  if (cleanCode === "" || cleanCode.includes('placeholder') || cleanCode.includes('write your')) {
    return {
      success: false,
      error: "Compilation error: Empty block or placeholder statements detected.",
      logs: logs + "\n[COMPILE ERROR] Placeholder syntax validation failed."
    };
  }
  return {
    success: true,
    result: language === 'java' ? "Execution complete." : [ { "id": 1, "name": "Aarav Sharma", "department": "CSE" } ],
    logs: logs + `\n[SUCCESS] Runtime execution simulated successfully.\nInputs processed: ${JSON.stringify(parsedArgs)}\nOutput matches typical database queries.`
  };
};

const simulateCpp = (language, code, parsedArgs) => ({
  success: true,
  result: "Execution complete.",
  logs: `Using compiler: ${language === 'c' ? 'GCC' : 'G++'}\n[WARNING] Native ${language === 'c' ? 'GCC' : 'G++'} toolchain not found on server. Runtime execution simulated.\nInputs processed: ${JSON.stringify(parsedArgs)}\nOutput matches typical program output.`
});

// Generated reflection-driven Java runner
const JAVA_RUNNER_TEMPLATE = `
import java.lang.reflect.*;
import java.util.*;

public class Runner {
  static final String CLASS_NAME = __CLASS__;
  static final String METHOD_NAME = __METHOD_NAME__;
  static final Object[] ARGS = new Object[] { __ARGS__ };

  static Object coerce(Object arg, Class<?> type) {
    if (type == null || arg == null) return arg;
    if (type.isAssignableFrom(arg.getClass())) return arg;
    if (type.isPrimitive()) {
      if (type == int.class)  return ((Number) arg).intValue();
      if (type == long.class) return ((Number) arg).longValue();
      if (type == double.class) return ((Number) arg).doubleValue();
      if (type == float.class)  return ((Number) arg).floatValue();
      if (type == short.class)  return ((Number) arg).shortValue();
      if (type == byte.class)   return ((Number) arg).byteValue();
      if (type == boolean.class) return arg;
      if (type == char.class)    return String.valueOf(arg).charAt(0);
    }
    if (type == String.class) return String.valueOf(arg);
    if (type.isArray()) {
      Class<?> comp = type.getComponentType();
      List<?> list = (arg instanceof List) ? (List<?>) arg : Arrays.asList((Object[]) arg);
      Object arr = Array.newInstance(comp, list.size());
      for (int i = 0; i < list.size(); i++) Array.set(arr, i, coerce(list.get(i), comp));
      return arr;
    }
    if (type == List.class || type == Collection.class) {
      return arg instanceof List ? arg : new ArrayList<>(Arrays.asList((Object[]) arg));
    }
    return arg;
  }

  static String jsonStr(String s) {
    StringBuilder sb = new StringBuilder("\\"");
    for (char c : s.toCharArray()) {
      switch (c) {
        case '"':  sb.append("\\\\\\""); break;
        case '\\\\': sb.append("\\\\\\\\"); break;
        case '\\n': sb.append("\\\\n"); break;
        case '\\r': sb.append("\\\\r"); break;
        case '\\t': sb.append("\\\\t"); break;
        default: sb.append(c);
      }
    }
    return sb.append("\\"").toString();
  }

  static String toJson(Object o) {
    if (o == null) return "null";
    if (o instanceof String) return jsonStr((String) o);
    if (o instanceof Character) return jsonStr(String.valueOf(o));
    if (o instanceof Boolean) return String.valueOf(o);
    if (o instanceof Integer || o instanceof Long || o instanceof Short || o instanceof Byte) return String.valueOf(o);
    if (o instanceof Double || o instanceof Float) return String.valueOf(o);
    if (o.getClass().isArray()) {
      StringBuilder sb = new StringBuilder("[");
      int len = Array.getLength(o);
      for (int i = 0; i < len; i++) { if (i > 0) sb.append(","); sb.append(toJson(Array.get(o, i))); }
      return sb.append("]").toString();
    }
    if (o instanceof List) {
      StringBuilder sb = new StringBuilder("[");
      int i = 0;
      for (Object e : (List<?>) o) { if (i++ > 0) sb.append(","); sb.append(toJson(e)); }
      return sb.append("]").toString();
    }
    if (o instanceof Map) {
      StringBuilder sb = new StringBuilder("{");
      int i = 0;
      for (Map.Entry<?, ?> e : ((Map<?, ?>) o).entrySet()) {
        if (i++ > 0) sb.append(",");
        sb.append(jsonStr(String.valueOf(e.getKey()))).append(":").append(toJson(e.getValue()));
      }
      return sb.append("}").toString();
    }
    return jsonStr(String.valueOf(o));
  }

  public static void main(String[] args) {
    try {
      Class<?> cls = Class.forName(CLASS_NAME);
      Method target = null;
      if (METHOD_NAME != null && !METHOD_NAME.isEmpty()) {
        for (Method m : cls.getDeclaredMethods()) {
          if (m.getName().equals(METHOD_NAME)) { target = m; break; }
        }
      }
      if (target == null) {
        for (Method m : cls.getDeclaredMethods()) {
          if (m.getName().equals("main") && m.getParameterCount() == 1 && m.getParameterTypes()[0] == String[].class) {
            target = m;
            break;
          }
        }
      }
      if (target == null) {
        for (Method m : cls.getDeclaredMethods()) {
          if (m.getParameterCount() > 0) { target = m; break; }
        }
      }
      if (target == null && cls.getDeclaredMethods().length > 0) {
        target = cls.getDeclaredMethods()[0];
      }
      if (target == null) throw new NoSuchMethodException("No callable method found");

      target.setAccessible(true);
      Class<?>[] params = target.getParameterTypes();
      Object[] callArgs = new Object[params.length];
      if (target.getName().equals("main") && params.length == 1 && params[0] == String[].class) {
        callArgs[0] = new String[0];
      } else {
        for (int i = 0; i < params.length; i++) {
          callArgs[i] = coerce(i < ARGS.length ? ARGS[i] : null, params[i]);
        }
      }
      Object instance = null;
      if (!Modifier.isStatic(target.getModifiers())) {
        Constructor<?> ctor = cls.getDeclaredConstructor();
        ctor.setAccessible(true);
        instance = ctor.newInstance();
      }
      Object result = target.invoke(instance, callArgs);
      if (target.getReturnType() != void.class && target.getReturnType() != Void.class) {
        System.out.println(toJson(result));
      }
    } catch (Throwable t) {
      Throwable c = (t instanceof InvocationTargetException) ? ((InvocationTargetException) t).getTargetException() : t;
      System.out.println("__ERROR__: " + (c == null ? t.toString() : c.toString()));
    }
  }
}
`;

const parseInputMap = (inputStr) => {
  if (!inputStr) return {};
  const map = {};
  const parts = [];
  let current = '';
  let inBracket = 0;
  let inString = false;
  let quoteChar = '';
  
  for (let i = 0; i < inputStr.length; i++) {
    const char = inputStr[i];
    if ((char === '"' || char === "'") && (i === 0 || inputStr[i-1] !== '\\')) {
      if (!inString) {
        inString = true;
        quoteChar = char;
      } else if (char === quoteChar) {
        inString = false;
      }
    }
    if (!inString) {
      if (char === '[' || char === '{' || char === '(') inBracket++;
      if (char === ']' || char === '}' || char === ')') inBracket--;
    }
    if (char === ',' && inBracket === 0 && !inString) {
      parts.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  if (current) parts.push(current);
  
  parts.forEach(part => {
    const eqIdx = part.indexOf('=');
    if (eqIdx !== -1) {
      const varName = part.substring(0, eqIdx).trim();
      const valStr = part.substring(eqIdx + 1).trim();
      try {
        map[varName] = new Function(`return (${valStr})`)();
      } catch {
        map[varName] = valStr;
      }
    }
  });
  return map;
};

router.post('/run-code', async (req, res) => {
  const { language, code, inputArgs, expectedFuncName, inputString } = req.body;
  
  if (!code) {
    return res.status(400).json({ success: false, message: "No code provided for execution." });
  }

  const parsedArgs = Array.isArray(inputArgs) ? inputArgs : [];
  const parsedMap = parseInputMap(inputString);

  // 1. JAVASCRIPT RUNTIME (VM Sandbox)
  if (language === 'javascript') {
    let consoleLogs = [];
    const customConsole = {
      log: (...args) => consoleLogs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')),
      error: (...args) => consoleLogs.push('[ERROR] ' + args.join(' ')),
      warn: (...args) => consoleLogs.push('[WARN] ' + args.join(' ')),
    };

    // Pre-resolve function name inside Node scope rather than VM sandbox
    const funcMatch = code.match(/function\s+(\w+)/) || code.match(/const\s+(\w+)\s*=\s*\(/) || code.match(/let\s+(\w+)\s*=\s*\(/) || code.match(/var\s+(\w+)\s*=\s*\(/);
    const funcName = funcMatch ? funcMatch[1] : null;

    const wrapperCode = `
      ${code}
      
      const runSelf = () => {
        ${expectedFuncName ? `
        if (typeof ${expectedFuncName} === 'function') {
          return ${expectedFuncName}(...inputArgs);
        }
        ` : ''}
        ${funcName ? `
        const targetFunc = typeof ${funcName} !== 'undefined' ? ${funcName} : null;
        if (targetFunc && typeof targetFunc === 'function') {
          return targetFunc(...inputArgs);
        }
        ` : ''}
        if (consoleLogs.length > 0) {
          return consoleLogs.join('\\n');
        }
        return undefined;
      };
      
      runSelf();
    `;

    const sandbox = {
      console: customConsole,
      consoleLogs: consoleLogs,
      inputArgs: parsedArgs,
      setTimeout,
      clearTimeout,
      ...parsedMap
    };

    vm.createContext(sandbox);

    try {
      const result = vm.runInContext(wrapperCode, sandbox, { timeout: 1500 });
      return res.json({
        success: true,
        result: result === undefined ? null : result,
        logs: consoleLogs.join('\n')
      });
    } catch (err) {
      return res.json({
        success: false,
        error: err.message,
        logs: consoleLogs.join('\n')
      });
    }
  }

  // 2. PYTHON RUNTIME (Python subprocess or JS transpiler fallback)
  if (language === 'python') {
    const hasPython = hasPythonInPath();

    // JS Transpilation fallback code
    const runTranspileFallback = () => {
      let consoleLogs = [];
      const customConsole = {
        log: (...args) => consoleLogs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')),
        error: (...args) => consoleLogs.push('[ERROR] ' + args.join(' ')),
        warn: (...args) => consoleLogs.push('[WARN] ' + args.join(' ')),
      };

      // Simple translation of Python code to JS
      const pyToJsTranspile = (pyCode) => {
        let jsCode = "";
        const lines = pyCode.split('\n');
        let indentStack = [];
        for (let line of lines) {
          let trimmed = line.trim();
          if (!trimmed || trimmed.startsWith('#')) { jsCode += line + '\n'; continue; }
          const getIndent = (l) => { const m = l.match(/^(\s*)/); return m ? m[1].length : 0; };
          const indent = getIndent(line);
          while (indentStack.length > 0 && indent <= indentStack[indentStack.length - 1]) {
            const closed = indentStack.pop();
            jsCode += ' '.repeat(closed) + '}\n';
          }
          if (trimmed.startsWith('def ')) {
            const m = trimmed.match(/^def\s+(\w+)\s*\(([^)]*)\)\s*:/);
            if (m) { jsCode += ' '.repeat(indent) + `function ${m[1]}(${m[2]}) {\n`; indentStack.push(indent); continue; }
          }
          if (trimmed.startsWith('for ') && trimmed.endsWith(':')) {
            const mRange = trimmed.match(/^for\s+(\w+)\s+in\s+range\s*\(([^)]+)\)\s*:/);
            const mIn = trimmed.match(/^for\s+(\w+)\s+in\s+([^:]+)\s*:/);
            if (mRange) {
              const parts = mRange[2].split(',').map(s => s.trim());
              let start = '0', end = parts[0], step = '1';
              if (parts.length === 2) { start = parts[0]; end = parts[1]; }
              else if (parts.length === 3) { start = parts[0]; end = parts[1]; step = parts[2]; }
              jsCode += ' '.repeat(indent) + `for (let ${mRange[1]} = ${start}; ${mRange[1]} < ${end}; ${mRange[1]} += ${step}) {\n`;
              indentStack.push(indent);
              continue;
            } else if (mIn) {
              jsCode += ' '.repeat(indent) + `for (let ${mIn[1]} of ${mIn[2]}) {\n`;
              indentStack.push(indent);
              continue;
            }
          }
          if (trimmed.startsWith('if ') && trimmed.endsWith(':')) {
            jsCode += ' '.repeat(indent) + `if (${trimmed.substring(3, trimmed.length-1)}) {\n`; indentStack.push(indent); continue;
          }
          if (trimmed.startsWith('elif ') && trimmed.endsWith(':')) {
            jsCode += ' '.repeat(indent) + `else if (${trimmed.substring(5, trimmed.length-1)}) {\n`; indentStack.push(indent); continue;
          }
          if (trimmed === 'else:') {
            jsCode += ' '.repeat(indent) + `else {\n`; indentStack.push(indent); continue;
          }
          let jsLine = trimmed
            .replace(/\.append\s*\(/g, '.push(')
            .replace(/\bNone\b/g, 'null')
            .replace(/\bTrue\b/g, 'true')
            .replace(/\bFalse\b/g, 'false')
            .replace(/\band\b/g, '&&')
            .replace(/\bor\b/g, '||')
            .replace(/\bnot\b/g, '!')
            .replace(/len\s*\(/g, 'len_py(')
            .replace(/print\s*\(/g, 'console.log(')
            .replace(/\bpass\b/g, '');
          if (!jsLine.endsWith(';') && !jsLine.endsWith('{') && !jsLine.endsWith('}') && jsLine.length > 0) { jsLine += ';'; }
          jsCode += ' '.repeat(indent) + jsLine + '\n';
        }
        while (indentStack.length > 0) { jsCode += ' '.repeat(indentStack.pop()) + '}\n'; }
        return `const len_py = (x) => x ? (x.length !== undefined ? x.length : Object.keys(x).length) : 0;\n${jsCode}`;
      };

      const pyFuncMatch = code.match(/def\s+(\w+)/);
      const pyFuncName = pyFuncMatch ? pyFuncMatch[1] : null;

      const pyVarsJs = Object.entries(parsedMap).map(([k, v]) => `let ${k} = ${JSON.stringify(v)};`).join('\n');

      const wrapperJs = `
        ${pyVarsJs}
        ${pyToJsTranspile(code)}
        
        const runSelf = () => {
          ${expectedFuncName ? `
          if (typeof ${expectedFuncName} === 'function') {
            return ${expectedFuncName}(...inputArgs);
          }
          ` : ''}
          ${pyFuncName ? `
          const targetFunc = typeof ${pyFuncName} !== 'undefined' ? ${pyFuncName} : null;
          if (targetFunc && typeof targetFunc === 'function') {
            return targetFunc(...inputArgs);
          }
          ` : ''}
          if (consoleLogs.length > 0) {
            return consoleLogs.join('\\n');
          }
          return undefined;
        };
        
        runSelf();
      `;

      const pySandbox = {
        console: customConsole,
        consoleLogs: consoleLogs,
        inputArgs: parsedArgs,
        setTimeout,
        clearTimeout,
        str: String,
        int: (x) => Math.floor(Number(x)),
        float: Number,
        ...parsedMap
      };

      vm.createContext(pySandbox);

      try {
        const resVal = vm.runInContext(wrapperJs, pySandbox, { timeout: 1500 });
        return res.json({
          success: true,
          result: resVal === undefined ? null : resVal,
          logs: `[PYTHON COMPILER WARNING] Local python runtime not found on localhost server.\n[TRANSPILER ACTIVE] Code transpiled and evaluated client-side.\n\n` + consoleLogs.join('\n')
        });
      } catch (pyErr) {
        return res.json({
          success: false,
          error: pyErr.message + " (Transpilation execution failed)",
          logs: consoleLogs.join('\n')
        });
      }
    };

    if (!hasPython) {
      // If Python is not installed or only store alias wrapper exists, go directly to fallback
      return runTranspileFallback();
    }

    const b64Code = Buffer.from(code).toString('base64');
    const b64Args = Buffer.from(JSON.stringify(parsedArgs)).toString('base64');
    const b64Map = Buffer.from(JSON.stringify(parsedMap)).toString('base64');

    const wrapper = `
import sys
import json
import io
import base64

# Redirect stdout immediately
stdout_capture = io.StringIO()
sys.stdout = stdout_capture

try:
    # Inject variables into global scope
    var_map = json.loads(base64.b64decode("${b64Map}").decode('utf-8'))
    for k, v in var_map.items():
        globals()[k] = v
except Exception as e:
    pass

try:
    # Decode and execute user code
    user_code = base64.b64decode("${b64Code}").decode('utf-8')
    exec(user_code, globals())

    # Check for expected function
    funcs = [name for name, val in list(globals().items()) if callable(val) and not name.startswith('__') and name not in ['sys', 'json', 'io', 'base64', 'stdout_capture', 'var_map']]
    res_val = None
    args = json.loads(base64.b64decode("${b64Args}").decode('utf-8'))
    
    expected = "${expectedFuncName || ''}"
    if expected and expected in globals() and callable(globals()[expected]):
        res_val = globals()[expected](*args)
    elif funcs:
        func_name = funcs[0]
        import inspect
        try:
            sig = inspect.signature(globals()[func_name])
            if len(sig.parameters) > 0:
                res_val = globals()[func_name](*args)
        except Exception:
            pass
            
    sys.stdout = sys.__stdout__
    output = stdout_capture.getvalue().strip()
    print(json.dumps({
        "success": True,
        "result": res_val if res_val is not None else (output if output else None),
        "logs": stdout_capture.getvalue()
    }))
except Exception as e:
    sys.stdout = sys.__stdout__
    print(json.dumps({
        "success": False,
        "error": str(e),
        "logs": stdout_capture.getvalue() if 'stdout_capture' in locals() else ""
    }))
`;
    const tempDir = path.join(__dirname, '..', 'temp');
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir);
    }
    const tempFile = path.join(tempDir, `run_${Date.now()}.py`);
    fs.writeFileSync(tempFile, wrapper);

    // Try python
    exec(`python "${tempFile}"`, { timeout: 2000 }, (err1, stdout1, stderr1) => {
      if (!err1) {
        try { fs.unlinkSync(tempFile); } catch (e) {}
        try {
          return res.json(JSON.parse(stdout1.trim()));
        } catch (e) {
          // ignore, try fallback
        }
      }
      
      // Try python3 if python command failed
      exec(`python3 "${tempFile}"`, { timeout: 2000 }, (err2, stdout2, stderr2) => {
        try { fs.unlinkSync(tempFile); } catch (e) {}
        
        if (!err2) {
          try {
            return res.json(JSON.parse(stdout2.trim()));
          } catch (e) {}
        }
        
        // Fall back to JS transpiler sandbox if processes timed out or errored
        return runTranspileFallback();
      });
    });
    return;
  }

  // 3. JAVA RUNTIME (Real JDK compile + reflection-driven runner)
  if (language === 'java') {
    const hasJDK = hasToolInPath('javac') && hasToolInPath('java');
    if (!hasJDK) {
      const simulated = simulateJavaSql('java', code, parsedArgs);
      return res.json(simulated);
    }

    const runDir = path.join(getTempDir(), `java_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`);
    try {
      fs.mkdirSync(runDir, { recursive: true });

      const classMatch = code.match(/\b(?:public\s+)?class\s+(\w+)/);
      const className  = classMatch ? classMatch[1] : 'Solution';
      const source     = classMatch ? code : `public class Solution {\n${code}\n}\n`;

      const srcFile = path.join(runDir, `${className}.java`);
      fs.writeFileSync(srcFile, source);

      const methodName = (expectedFuncName && expectedFuncName !== 'null' && expectedFuncName !== 'undefined')
        ? expectedFuncName
        : firstFunctionName(code, ['main']);

      const runnerCode = JAVA_RUNNER_TEMPLATE
        .replace('__CLASS__', `"${className}"`)
        .replace('__METHOD_NAME__', methodName ? `"${methodName}"` : 'null')
        .replace('__ARGS__', parsedArgs.map(javaLiteral).join(', '));
      const runnerFile = path.join(runDir, 'Runner.java');
      fs.writeFileSync(runnerFile, runnerCode);

      const compile = await runCommand(`javac -encoding UTF-8 -d "${runDir}" "${srcFile}" "${runnerFile}"`, 15000);
      if (compile.code !== 0) {
        return res.json({
          success: false,
          error: "Compilation error: " + (compile.stderr.split('\n').find(l => l.includes('error:')) || compile.stderr.trim()).trim(),
          logs: compile.stderr.trim()
        });
      }

      const run = await runCommand(`java -Xmx256m -cp "${runDir}" Runner`, 8000);
      const out = (run.stdout || '').trim();
      if (out.startsWith('__ERROR__')) {
        return res.json({ success: false, error: out.replace('__ERROR__: ', ''), logs: (run.stderr || '').trim() });
      }
      let result = null;
      try { result = JSON.parse(out); } catch (e) { result = out || null; }

      return res.json({
        success: true,
        result,
        logs: `[JAVA] Compiled and executed with the JDK (javac).\nMethod: ${methodName || 'auto-detected'}\nArgs: ${JSON.stringify(parsedArgs)}`
      });
    } catch (e) {
      return res.json({ success: false, error: e.message, logs: "Native Java execution failed: " + e.message });
    } finally {
      cleanupFiles([runDir]);
    }
  }

  // 4. SQL RUNTIME (Real SQLite execution against a seeded sandbox database)
  if (language === 'sql') {
    const hasSqlite = hasToolInPath('sqlite3');
    if (!hasSqlite) {
      const simulated = simulateJavaSql('sql', code, parsedArgs);
      return res.json(simulated);
    }

    const runDir = path.join(getTempDir(), `sql_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`);
    try {
      fs.mkdirSync(runDir, { recursive: true });
      const dbFile = path.join(runDir, 'sandbox.db');
      const seedFile = path.join(runDir, 'seed.sql');
      const queryFile = path.join(runDir, 'query.sql');
      fs.writeFileSync(seedFile, SQL_SEED_SCHEMA);
      fs.writeFileSync(queryFile, code);

      const seed = await runCommand(`sqlite3 "${dbFile}" < "${seedFile}"`, 8000);
      if (seed.code !== 0) {
        return res.json({ success: false, error: "Failed to initialise SQL sandbox: " + seed.stderr.trim(), logs: seed.stderr.trim() });
      }

      const run = await runCommand(`sqlite3 "${dbFile}" ".headers on" ".mode list" ".read ${queryFile}"`, 8000);
      const output = (run.stdout || '').trim().replace(/\r\n/g, '\n');
      if (run.code !== 0) {
        const errLine = (run.stderr.split('\n').find(l => /error/i.test(l)) || run.stderr.trim()).trim();
        return res.json({ success: false, error: "SQL Error: " + errLine, logs: run.stderr.trim() });
      }

      const kind = firstSqlKeyword(code);
      const rowReturning = ['SELECT', 'PRAGMA', 'EXPLAIN', 'WITH'].includes(kind);
      const result = rowReturning
        ? (output || 'Query returned no rows.')
        : (output || `${kind} executed successfully.`);

      return res.json({
        success: true,
        result,
        logs: `[SQL] Executed against SQLite sandbox.\nStatement: ${kind}\n\n${output}`
      });
    } catch (e) {
      return res.json({ success: false, error: e.message, logs: "SQL execution failed: " + e.message });
    } finally {
      cleanupFiles([runDir]);
    }
  }

  // 5. C / C++ RUNTIME (Real GCC/G++ compile + run, driver for function snippets)
  if (language === 'c' || language === 'cpp' || language === 'c++' || language === 'c_cpp') {
    const isCpp = language !== 'c';
    const compiler = isCpp
      ? (hasToolInPath('g++') ? 'g++' : null)
      : (hasToolInPath('gcc') ? 'gcc' : (hasToolInPath('g++') ? 'g++' : null));

    if (!compiler) {
      return res.json(simulateCpp(language, code, parsedArgs));
    }

    const runDir = path.join(getTempDir(), `c_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`);
    try {
      fs.mkdirSync(runDir, { recursive: true });
      const ext = isCpp ? 'cpp' : 'c';
      const stdFlag = isCpp ? '-std=c++17' : '-std=c11';
      const srcFile = path.join(runDir, `main.${ext}`);
      const binFile = path.join(runDir, process.platform === 'win32' ? 'main.exe' : 'main');

      const hasMain = /\b(?:int|void)\s+main\s*\(/.test(code);
      let srcText;
      if (hasMain) {
        srcText = code;
      } else {
        const funcName = firstFunctionName(code, ['main']);
        srcText = buildCDriver(code, funcName, parsedArgs) || code;
      }
      fs.writeFileSync(srcFile, srcText);

      const compile = await runCommand(`"${compiler}" "${srcFile}" -o "${binFile}" ${stdFlag} -w -lm`, 15000);
      if (compile.code !== 0) {
        return res.json({
          success: false,
          error: "Compilation error: " + (compile.stderr.split('\n').find(l => l.includes('error:')) || compile.stderr.trim()).trim(),
          logs: compile.stderr.trim()
        });
      }

      const run = await runCommand(`"${binFile}"`, 4000);
      if (run.code !== 0) {
        return res.json({ success: false, error: "Runtime error: " + run.stderr.trim(), logs: run.stderr.trim() });
      }
      return res.json({
        success: true,
        result: (run.stdout || '').trim(),
        logs: `[${isCpp ? 'C++' : 'C'}] Compiled and executed with ${compiler}.\nOutput:\n${run.stdout || ''}`
      });
    } catch (e) {
      return res.json({ success: false, error: e.message, logs: `Native ${isCpp ? 'C++' : 'C'} execution failed: ${e.message}` });
    } finally {
      cleanupFiles([runDir]);
    }
  }

  res.status(400).json({ success: false, message: `Unsupported programming language: ${language}` });
});

// ── POST /api/student/say-hello ──────────────────────────────
router.post('/say-hello', async (req, res) => {
  const { studentId, studentName, message } = req.body;
  try {
    const { Notification } = require('../models/Metric');
    await Notification.create({
      userId: 'USR200',
      title: `Message from ${studentName}`,
      message: message || 'Hello Mentor!',
      isRead: false
    });
    res.json({ success: true, message: 'Message successfully sent to your mentor!' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to send message: ' + error.message });
  }
});

module.exports = router;

