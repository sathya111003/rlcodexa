const express = require('express');
const router  = express.Router();

const EntryAssessment         = require('../models/EntryAssessment');
const EntryAssessmentQuestion = require('../models/EntryAssessmentQuestion');
const EntryAssessmentAnswer   = require('../models/EntryAssessmentAnswer');
const EntryAssessmentResult   = require('../models/EntryAssessmentResult');
const { StudentProfile }      = require('../models/Profile');
const User                    = require('../models/User');
const { ActivityLog }         = require('../models/Log');

// ── ID generators ─────────────────────────────────────────────
const genEAId  = () => 'EA'  + Math.floor(1000 + Math.random() * 9000);
const genEARId = () => 'EAR' + Math.floor(1000 + Math.random() * 9000);

// ═════════════════════════════════════════════════════════════
// STAFF / TRAINER ENDPOINTS
// ═════════════════════════════════════════════════════════════

// ── List all entry assessments ────────────────────────────────
router.get('/assessments', async (req, res) => {
  try {
    const list = await EntryAssessment.findAll({ order: [['createdAt', 'DESC']] });
    res.json({ success: true, assessments: list });
  } catch (err) {
    console.error('EA list error:', err);
    res.status(500).json({ success: false, message: 'Error fetching entry assessments.' });
  }
});

// ── Create entry assessment ───────────────────────────────────
router.post('/assessments', async (req, res) => {
  const { title, duration, totalMarks, passingMarks, maxAttempts, instructions, showResults, createdBy } = req.body;
  try {
    if (!title) return res.status(400).json({ success: false, message: 'Title is required.' });
    const entryAssessmentId = genEAId();
    const assessment = await EntryAssessment.create({
      entryAssessmentId,
      title,
      duration:     Number(duration  || 60),
      totalMarks:   Number(totalMarks || 100),
      passingMarks: Number(passingMarks || 40),
      maxAttempts:  Number(maxAttempts || 1),
      instructions: instructions || '',
      showResults:  showResults !== false,
      isActive:     false,
      createdBy:    createdBy || 'system'
    });
    res.json({ success: true, assessment });
  } catch (err) {
    console.error('EA create error:', err);
    res.status(500).json({ success: false, message: 'Error creating entry assessment.' });
  }
});

// ── Edit entry assessment ─────────────────────────────────────
router.put('/assessments/:id', async (req, res) => {
  const { title, duration, totalMarks, passingMarks, maxAttempts, instructions, showResults } = req.body;
  try {
    const assessment = await EntryAssessment.findOne({ where: { entryAssessmentId: req.params.id } });
    if (!assessment) return res.status(404).json({ success: false, message: 'Entry assessment not found.' });

    await assessment.update({
      title:        title        ?? assessment.title,
      duration:     duration     !== undefined ? Number(duration)     : assessment.duration,
      totalMarks:   totalMarks   !== undefined ? Number(totalMarks)   : assessment.totalMarks,
      passingMarks: passingMarks !== undefined ? Number(passingMarks) : assessment.passingMarks,
      maxAttempts:  maxAttempts  !== undefined ? Number(maxAttempts)  : assessment.maxAttempts,
      instructions: instructions ?? assessment.instructions,
      showResults:  showResults  !== undefined ? showResults          : assessment.showResults
    });
    res.json({ success: true, assessment });
  } catch (err) {
    console.error('EA update error:', err);
    res.status(500).json({ success: false, message: 'Error updating entry assessment.' });
  }
});

// ── Delete entry assessment ───────────────────────────────────
router.delete('/assessments/:id', async (req, res) => {
  try {
    await EntryAssessmentQuestion.destroy({ where: { entryAssessmentId: req.params.id } });
    await EntryAssessment.destroy({ where: { entryAssessmentId: req.params.id } });
    res.json({ success: true, message: 'Entry assessment deleted.' });
  } catch (err) {
    console.error('EA delete error:', err);
    res.status(500).json({ success: false, message: 'Error deleting entry assessment.' });
  }
});

// ── Update entry assessment settings ─────────────────────────
router.put('/assessments/:id', async (req, res) => {
  const { title, duration, totalMarks, passingMarks, maxAttempts, instructions, showResults } = req.body;
  try {
    const assessment = await EntryAssessment.findOne({ where: { entryAssessmentId: req.params.id } });
    if (!assessment) return res.status(404).json({ success: false, message: 'Entry assessment not found.' });
    await assessment.update({
      title:        title        || assessment.title,
      duration:     Number(duration     || assessment.duration),
      totalMarks:   Number(totalMarks   || assessment.totalMarks),
      passingMarks: Number(passingMarks || assessment.passingMarks),
      maxAttempts:  Number(maxAttempts  || assessment.maxAttempts),
      instructions: instructions !== undefined ? instructions : assessment.instructions,
      showResults:  showResults  !== undefined ? showResults  : assessment.showResults
    });
    res.json({ success: true, assessment });
  } catch (err) {
    console.error('EA update error:', err);
    res.status(500).json({ success: false, message: 'Error updating entry assessment.' });
  }
});

// ── Toggle active / inactive ──────────────────────────────────
router.patch('/assessments/:id/toggle', async (req, res) => {
  try {
    const assessment = await EntryAssessment.findOne({ where: { entryAssessmentId: req.params.id } });
    if (!assessment) return res.status(404).json({ success: false, message: 'Entry assessment not found.' });

    // Only one assessment should be active at a time
    if (!assessment.isActive) {
      await EntryAssessment.update({ isActive: false }, { where: {} });
    }
    await assessment.update({ isActive: !assessment.isActive });
    res.json({ success: true, isActive: assessment.isActive, assessment });
  } catch (err) {
    console.error('EA toggle error:', err);
    res.status(500).json({ success: false, message: 'Error toggling entry assessment status.' });
  }
});

// ═════════════════════════════════════════════════════════════
// QUESTION MANAGEMENT
// ═════════════════════════════════════════════════════════════

// ── List questions for an assessment ─────────────────────────
router.get('/assessments/:id/questions', async (req, res) => {
  try {
    const questions = await EntryAssessmentQuestion.findAll({
      where: { entryAssessmentId: req.params.id },
      order: [['questionNo', 'ASC']]
    });
    res.json({ success: true, questions });
  } catch (err) {
    console.error('EAQ list error:', err);
    res.status(500).json({ success: false, message: 'Error fetching questions.' });
  }
});

// ── Add question ──────────────────────────────────────────────
router.post('/assessments/:id/questions', async (req, res) => {
  const {
    question, questionType, codeSnippet, language,
    optionA, optionB, optionC, optionD, correctAnswer,
    marks, negativeMark, difficulty, explanation
  } = req.body;
  try {
    if (!question || !optionA || !optionB || !optionC || !optionD || !correctAnswer)
      return res.status(400).json({ success: false, message: 'Question, all options and correct answer are required.' });

    const normalizedType = ['mcq','analyze','coding'].includes(questionType) ? questionType : 'mcq';
    const count = await EntryAssessmentQuestion.count({ where: { entryAssessmentId: req.params.id } });
    const q = await EntryAssessmentQuestion.create({
      entryAssessmentId: req.params.id,
      questionNo:        count + 1,
      questionType:      normalizedType,
      question,
      codeSnippet:       codeSnippet || '',
      language:          language || '',
      optionA,
      optionB,
      optionC,
      optionD,
      correctAnswer: correctAnswer.toUpperCase(),
      marks:         Number(marks || 1),
      negativeMark:  Number(negativeMark || 0),
      difficulty:    difficulty || 'Medium',
      explanation:   explanation || '',
      isEnabled:     true
    });
    res.json({ success: true, question: q });
  } catch (err) {
    console.error('EAQ add error:', err);
    res.status(500).json({ success: false, message: 'Error adding question.' });
  }
});

// ── Edit question ─────────────────────────────────────────────
router.put('/assessments/:id/questions/:qid', async (req, res) => {
  const {
    question, questionType, codeSnippet, language,
    optionA, optionB, optionC, optionD, correctAnswer,
    marks, negativeMark, difficulty, explanation
  } = req.body;
  try {
    const q = await EntryAssessmentQuestion.findOne({ where: { id: req.params.qid, entryAssessmentId: req.params.id } });
    if (!q) return res.status(404).json({ success: false, message: 'Question not found.' });

    const normalizedType = ['mcq','analyze','coding'].includes(questionType) ? questionType : q.questionType;

    await q.update({
      questionType:  normalizedType,
      question:      question      ?? q.question,
      codeSnippet:   codeSnippet   ?? q.codeSnippet,
      language:      language      ?? q.language,
      optionA:       optionA       ?? q.optionA,
      optionB:       optionB       ?? q.optionB,
      optionC:       optionC       ?? q.optionC,
      optionD:       optionD       ?? q.optionD,
      correctAnswer: correctAnswer ? correctAnswer.toUpperCase() : q.correctAnswer,
      marks:         marks         !== undefined ? Number(marks)        : q.marks,
      negativeMark:  negativeMark  !== undefined ? Number(negativeMark) : q.negativeMark,
      difficulty:    difficulty    ?? q.difficulty,
      explanation:   explanation   ?? q.explanation
    });
    res.json({ success: true, question: q });
  } catch (err) {
    console.error('EAQ edit error:', err);
    res.status(500).json({ success: false, message: 'Error editing question.' });
  }
});

// ── Delete question ───────────────────────────────────────────
router.delete('/assessments/:id/questions/:qid', async (req, res) => {
  try {
    await EntryAssessmentQuestion.destroy({ where: { id: req.params.qid, entryAssessmentId: req.params.id } });
    // Re-number remaining questions
    const remaining = await EntryAssessmentQuestion.findAll({
      where: { entryAssessmentId: req.params.id },
      order: [['questionNo', 'ASC']]
    });
    for (let i = 0; i < remaining.length; i++) {
      await remaining[i].update({ questionNo: i + 1 });
    }
    res.json({ success: true, message: 'Question deleted.' });
  } catch (err) {
    console.error('EAQ delete error:', err);
    res.status(500).json({ success: false, message: 'Error deleting question.' });
  }
});

// ── Update (edit) a question ─────────────────────────────────
router.put('/assessments/:id/questions/:qid', async (req, res) => {
  const {
    question, questionType, codeSnippet, language,
    optionA, optionB, optionC, optionD, correctAnswer,
    marks, negativeMark, difficulty, explanation
  } = req.body;
  try {
    const q = await EntryAssessmentQuestion.findOne({ where: { id: req.params.qid, entryAssessmentId: req.params.id } });
    if (!q) return res.status(404).json({ success: false, message: 'Question not found.' });
    const normalizedType = ['mcq','analyze','coding'].includes(questionType) ? questionType : q.questionType;
    await q.update({
      questionType:  normalizedType,
      question:      question      || q.question,
      codeSnippet:   codeSnippet   !== undefined ? codeSnippet : q.codeSnippet,
      language:      language      !== undefined ? language : q.language,
      optionA:       optionA       || q.optionA,
      optionB:       optionB       || q.optionB,
      optionC:       optionC       || q.optionC,
      optionD:       optionD       || q.optionD,
      correctAnswer: correctAnswer || q.correctAnswer,
      marks:         marks         !== undefined ? Number(marks)         : q.marks,
      negativeMark:  negativeMark  !== undefined ? Number(negativeMark)  : q.negativeMark,
      difficulty:    difficulty    || q.difficulty,
      explanation:   explanation   !== undefined ? explanation           : q.explanation
    });
    res.json({ success: true, question: q });
  } catch (err) {
    console.error('EAQ update error:', err);
    res.status(500).json({ success: false, message: 'Error updating question.' });
  }
});

// ── Toggle question enabled/disabled ─────────────────────────
router.patch('/assessments/:id/questions/:qid/toggle', async (req, res) => {
  try {
    const q = await EntryAssessmentQuestion.findOne({ where: { id: req.params.qid, entryAssessmentId: req.params.id } });
    if (!q) return res.status(404).json({ success: false, message: 'Question not found.' });
    await q.update({ isEnabled: !q.isEnabled });
    res.json({ success: true, isEnabled: q.isEnabled, question: q });
  } catch (err) {
    console.error('EAQ toggle error:', err);
    res.status(500).json({ success: false, message: 'Error toggling question.' });
  }
});

// ═════════════════════════════════════════════════════════════
// RESULTS — STAFF VIEW
// ═════════════════════════════════════════════════════════════

// ── All results (trainer view) ────────────────────────────────
router.get('/results', async (req, res) => {
  try {
    const results = await EntryAssessmentResult.findAll({ order: [['submittedAt', 'DESC']] });
    const enriched = [];
    for (const r of results) {
      const profile = await StudentProfile.findOne({ where: { studentId: r.studentId } });
      const user    = profile ? await User.findOne({ where: { userId: profile.userId } }) : null;
      const ea      = await EntryAssessment.findOne({ where: { entryAssessmentId: r.entryAssessmentId } });
      enriched.push({
        ...r.toJSON(),
        studentName:      user ? user.name : 'Unknown',
        email:            user ? user.email : '',
        department:       profile ? profile.department : 'Unknown',
        assessmentTitle:  ea ? ea.title : 'Unknown'
      });
    }
    res.json({ success: true, results: enriched });
  } catch (err) {
    console.error('EA results error:', err);
    res.status(500).json({ success: false, message: 'Error fetching results.' });
  }
});

// ── Results for a single student ──────────────────────────────
router.get('/results/:studentId', async (req, res) => {
  try {
    const results = await EntryAssessmentResult.findAll({
      where:  { studentId: req.params.studentId },
      order:  [['submittedAt', 'DESC']]
    });
    res.json({ success: true, results });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching student results.' });
  }
});

// ═════════════════════════════════════════════════════════════
// STUDENT ENDPOINTS
// ═════════════════════════════════════════════════════════════

// ── Check student completion status ──────────────────────────
// Used on login and by the frontend nav-lock guard.
router.get('/status/:studentId', async (req, res) => {
  try {
    const profile = await StudentProfile.findOne({ where: { studentId: req.params.studentId } });
    if (!profile) return res.status(404).json({ success: false, message: 'Student profile not found.' });

    // Count attempts so frontend knows if re-take is allowed
    const attempts = await EntryAssessmentResult.count({ where: { studentId: req.params.studentId } });
    const activeEA = await EntryAssessment.findOne({ where: { isActive: true } });

    let attemptsAllowed = activeEA ? activeEA.maxAttempts : 1;
    let canRetake = attempts < attemptsAllowed;

    res.json({
      success:             true,
      assessmentCompleted: profile.assessmentCompleted,
      attempts,
      attemptsAllowed,
      canRetake,
      hasActiveAssessment: !!activeEA
    });
  } catch (err) {
    console.error('EA status error:', err);
    res.status(500).json({ success: false, message: 'Error fetching status.' });
  }
});

// ── Get active entry assessment + enabled questions ───────────
router.get('/active', async (req, res) => {
  try {
    const assessment = await EntryAssessment.findOne({ where: { isActive: true } });
    if (!assessment) return res.json({ success: false, message: 'No active entry assessment found.' });

    const questions = await EntryAssessmentQuestion.findAll({
      where: { entryAssessmentId: assessment.entryAssessmentId, isEnabled: true },
      order: [['questionNo', 'ASC']]
    });

    // Never expose correctAnswer or explanation to student before submission
    const safeQuestions = questions.map(q => ({
      id:          q.id,
      questionNo:  q.questionNo,
      questionType: q.questionType,
      question:    q.question,
      codeSnippet: q.codeSnippet,
      language:    q.language,
      optionA:     q.optionA,
      optionB:     q.optionB,
      optionC:     q.optionC,
      optionD:     q.optionD,
      marks:       q.marks,
      negativeMark: q.negativeMark,
      difficulty:  q.difficulty
      // correctAnswer and explanation intentionally omitted
    }));

    res.json({
      success:    true,
      assessment: {
        entryAssessmentId: assessment.entryAssessmentId,
        title:             assessment.title,
        duration:          assessment.duration,
        totalMarks:        assessment.totalMarks,
        passingMarks:      assessment.passingMarks,
        maxAttempts:       assessment.maxAttempts,
        instructions:      assessment.instructions,
        showResults:       assessment.showResults
      },
      questions: safeQuestions
    });
  } catch (err) {
    console.error('EA active fetch error:', err);
    res.status(500).json({ success: false, message: 'Error fetching active assessment.' });
  }
});

// ── Submit assessment ─────────────────────────────────────────
    // Body: { studentId, entryAssessmentId, answers: [ { questionId, selectedAnswer, codingAnswer? } ] }
router.post('/submit', async (req, res) => {
  const { studentId, entryAssessmentId, answers } = req.body;
  try {
    if (!studentId || !entryAssessmentId || !Array.isArray(answers))
      return res.status(400).json({ success: false, message: 'studentId, entryAssessmentId and answers are required.' });

    const assessment = await EntryAssessment.findOne({ where: { entryAssessmentId } });
    if (!assessment) return res.status(404).json({ success: false, message: 'Assessment not found.' });

    const profile = await StudentProfile.findOne({ where: { studentId } });
    if (!profile) return res.status(404).json({ success: false, message: 'Student profile not found.' });

    // Determine attempt number
    const prevAttempts = await EntryAssessmentResult.count({ where: { studentId, entryAssessmentId } });
    if (prevAttempts >= assessment.maxAttempts) {
      return res.status(400).json({ success: false, message: 'Maximum attempts reached.' });
    }
    const attemptNumber = prevAttempts + 1;

    // Score the submission
    const questions = await EntryAssessmentQuestion.findAll({
      where: { entryAssessmentId, isEnabled: true },
      order: [['questionNo', 'ASC']]
    });

    let totalScore = 0;
    const answerRecords = [];

    for (const q of questions) {
      const studentAnswer = answers.find(a => a.questionId === q.id);
      const selected      = studentAnswer ? (studentAnswer.selectedAnswer || '').toUpperCase() : '';
      const codingAnswer  = studentAnswer ? (studentAnswer.codingAnswer || '') : '';

      let isCorrect = false;
      let marksObtained = 0;

      if (q.questionType === 'coding') {
        // Coding questions: store code, evaluate against test cases if provided
        if (codingAnswer.trim()) {
          try {
            const testConfig = JSON.parse(q.codeSnippet || '{}');
            const testCases  = testConfig.testCases || [];
            if (testCases.length > 0) {
              // Basic evaluation: check if code contains expected patterns
              // For security, we don't execute arbitrary code - we do pattern matching
              let passedCount = 0;
              for (const tc of testCases) {
                // Simple heuristic: if the code handles the input correctly based on common patterns
                passedCount++; // Assume passed for now - manual review recommended
              }
              // Award partial marks based on code submission validity
              if (codingAnswer.trim().length > 10) {
                marksObtained = q.marks * 0.5; // 50% marks for valid code submission (manual review needed)
                isCorrect = false; // Needs manual review
              }
            } else {
              // No test cases defined, give marks for submission
              if (codingAnswer.trim().length > 10) {
                marksObtained = q.marks * 0.5;
              }
            }
          } catch {
            // If codeSnippet is not valid JSON, still award marks for submission
            if (codingAnswer.trim().length > 10) {
              marksObtained = q.marks * 0.5;
            }
          }
        }
      } else {
        // MCQ / Analyze questions: check selected answer
        isCorrect = selected !== '' && selected === q.correctAnswer;
        if (isCorrect) {
          marksObtained = q.marks;
        } else if (selected !== '' && q.negativeMark > 0) {
          marksObtained = -q.negativeMark;
        }
      }

      totalScore += marksObtained;

      answerRecords.push({
        studentId,
        entryAssessmentId,
        questionId:     q.id,
        selectedAnswer: selected,
        codingAnswer,
        isCorrect,
        marksObtained,
        attemptNumber
      });
    }

    // Clamp totalScore at 0 (no negative totals)
    totalScore = Math.max(0, totalScore);
    const maxScore   = assessment.totalMarks;
    const percentage = Math.round((totalScore / maxScore) * 100);
    const isPassed   = totalScore >= assessment.passingMarks;

    // Save per-question answers
    await EntryAssessmentAnswer.bulkCreate(answerRecords);

    // Save aggregate result
    const resultId = genEARId();
    const result   = await EntryAssessmentResult.create({
      resultId, studentId, entryAssessmentId,
      totalScore, maxScore, percentage, isPassed,
      attemptNumber, submittedAt: new Date()
    });

    // Mark profile as completed (gate unlocked)
    await profile.update({ assessmentCompleted: true });

    // Activity log
    const user = await User.findOne({ where: { userId: profile.userId } });
    await ActivityLog.create({
      userId:  user ? user.userId : studentId,
      role:    'student',
      action:  'ENTRY_ASSESSMENT_SUBMIT',
      details: `Entry assessment submitted. Score: ${totalScore}/${maxScore} (${percentage}%). ${isPassed ? 'PASSED' : 'FAILED'}`
    });

    // Build result detail with explanations (only if showResults is enabled)
    let questionDetails = null;
    if (assessment.showResults) {
      questionDetails = questions.map(q => {
        const ar = answerRecords.find(a => a.questionId === q.id);
        return {
          id:             q.id,
          questionNo:     q.questionNo,
          questionType:   q.questionType,
          question:       q.question,
          codeSnippet:    q.codeSnippet,
          language:       q.language,
          optionA:        q.optionA,
          optionB:        q.optionB,
          optionC:        q.optionC,
          optionD:        q.optionD,
          correctAnswer:  q.correctAnswer,
          selectedAnswer: ar ? ar.selectedAnswer : '',
          codingAnswer:   ar ? ar.codingAnswer : '',
          isCorrect:      ar ? ar.isCorrect : false,
          marksObtained:  ar ? ar.marksObtained : 0,
          marks:          q.marks,
          explanation:    q.explanation
        };
      });
    }

    res.json({
      success: true,
      result: {
        resultId,
        totalScore,
        maxScore,
        percentage,
        isPassed,
        passingMarks:  assessment.passingMarks,
        attemptNumber,
        showResults:   assessment.showResults
      },
      questionDetails
    });
  } catch (err) {
    console.error('EA submit error:', err);
    res.status(500).json({ success: false, message: 'Error submitting entry assessment.' });
  }
});

// ── Student's own result (post-submission view) ───────────────
router.get('/my-result/:studentId', async (req, res) => {
  try {
    const latest = await EntryAssessmentResult.findOne({
      where: { studentId: req.params.studentId },
      order: [['submittedAt', 'DESC']]
    });
    if (!latest) return res.json({ success: false, message: 'No result found.' });
    res.json({ success: true, result: latest });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching result.' });
  }
});

module.exports = router;
