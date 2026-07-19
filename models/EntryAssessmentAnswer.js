const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

// ── Entry Assessment Answer ───────────────────────────────────
// Records each student's per-question response for an attempt.
// Separate from quiz_submissions / assessment_results (Quiz module).
const EntryAssessmentAnswer = sequelize.define('EntryAssessmentAnswer', {
  id:                { type: DataTypes.INTEGER,    primaryKey: true, autoIncrement: true },
  studentId:         { type: DataTypes.STRING(20), allowNull: false },
  entryAssessmentId: { type: DataTypes.STRING(20), allowNull: false },
  questionId:        { type: DataTypes.INTEGER,    allowNull: false }, // FK → entry_assessment_questions.id
  selectedAnswer:    { type: DataTypes.STRING(5),  defaultValue: '' }, // 'A','B','C','D', or '' if skipped
  codingAnswer:      { type: DataTypes.TEXT,        defaultValue: '' }, // student code for coding questions
  isCorrect:         { type: DataTypes.BOOLEAN,    defaultValue: false },
  marksObtained:     { type: DataTypes.FLOAT,      defaultValue: 0 },
  attemptNumber:     { type: DataTypes.INTEGER,    defaultValue: 1 }
}, {
  tableName: 'entry_assessment_answers',
  timestamps: false,
  indexes: [{ name: 'eaa_student_attempt_idx', fields: ['studentId', 'entryAssessmentId', 'attemptNumber'] }]
});

module.exports = EntryAssessmentAnswer;
