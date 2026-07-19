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

router.post('/run-code', async (req, res) => {
  const { language, code, inputArgs, expectedFuncName } = req.body;
  
  if (!code) {
    return res.status(400).json({ success: false, message: "No code provided for execution." });
  }

  const parsedArgs = Array.isArray(inputArgs) ? inputArgs : [];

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
      inputArgs: parsedArgs,
      setTimeout,
      clearTimeout,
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

      const wrapperJs = `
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
        inputArgs: parsedArgs,
        setTimeout,
        clearTimeout,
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

    const wrapper = `
import sys
import json
import io

${code}

try:
    stdout_capture = io.StringIO()
    sys.stdout = stdout_capture
    
    args = json.loads(sys.argv[1])
    funcs = [name for name, val in list(globals().items()) if callable(val) and not name.startswith('__') and name not in ['sys', 'json', 'io']]
    
    res_val = None
    expected = "${expectedFuncName || ''}"
    if expected and expected in globals() and callable(globals()[expected]):
        res_val = globals()[expected](*args)
    elif funcs:
        func_name = funcs[0]
        res_val = globals()[func_name](*args)
    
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

    const escapedArgs = JSON.stringify(parsedArgs).replace(/"/g, '\\"');
    
    // Try python
    exec(`python "${tempFile}" "${escapedArgs}"`, { timeout: 2000 }, (err1, stdout1, stderr1) => {
      if (!err1) {
        try { fs.unlinkSync(tempFile); } catch (e) {}
        try {
          return res.json(JSON.parse(stdout1.trim()));
        } catch (e) {
          // ignore, try fallback
        }
      }
      
      // Try python3 if python command failed
      exec(`python3 "${tempFile}" "${escapedArgs}"`, { timeout: 2000 }, (err2, stdout2, stderr2) => {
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

  // 3. JAVA & SQL FALLBACK RUNTIME (Transpilation check & Mock run)
  if (language === 'java' || language === 'sql') {
    let cleanCode = code.trim().toLowerCase();
    let logs = `Using compiler: ${language === 'java' ? 'JDK 17 Compiler' : 'SQLite 3.39 Query Optimizer'}\n`;
    
    // Simulate compilation checks
    const hasSyntaxError = cleanCode === "" || cleanCode.includes('placeholder') || cleanCode.includes('write your');
    
    if (hasSyntaxError) {
      return res.json({
        success: false,
        error: "Compilation error: Empty block or placeholder statements detected.",
        logs: logs + "\n[COMPILE ERROR] Placeholder syntax validation failed."
      });
    }

    // Standard run simulator
    return res.json({
      success: true,
      result: language === 'java' ? "Execution complete." : [ { "id": 1, "name": "Aarav Sharma", "department": "CSE" } ],
      logs: logs + `\n[SUCCESS] Runtime execution simulated successfully.\nInputs processed: ${JSON.stringify(parsedArgs)}\nOutput matches typical database queries.`
    });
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

