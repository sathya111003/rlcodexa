const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

// ── Quiz Submission ───────────────────────────────────────────
const QuizSubmission = sequelize.define('QuizSubmission', {
  id:           { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  studentId:    { type: DataTypes.STRING(20), allowNull: false },
  assessmentId: { type: DataTypes.STRING(20), allowNull: false },
  score:        { type: DataTypes.FLOAT, allowNull: false },
  submittedAt:  { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, {
  tableName: 'quiz_submissions',
  timestamps: false
});

// ── Coding Submission ─────────────────────────────────────────
const CodingSubmission = sequelize.define('CodingSubmission', {
  id:               { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  studentId:        { type: DataTypes.STRING(20), allowNull: false },
  codingQuestionId: { type: DataTypes.STRING(20), allowNull: false },
  language:         { type: DataTypes.STRING(30), allowNull: false },
  code: {
    type: DataTypes.TEXT,
    allowNull: false,
    defaultValue: ''
  },
  passedTestCases:  { type: DataTypes.INTEGER, defaultValue: 0 },
  totalTestCases:   { type: DataTypes.INTEGER, defaultValue: 0 },
  score:            { type: DataTypes.FLOAT, allowNull: false },
  submittedAt:      { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, {
  tableName: 'coding_submissions',
  timestamps: false
});

module.exports = {
  QuizSubmission,
  CodingSubmission
};