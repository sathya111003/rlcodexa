const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

// ── Entry Assessment Question ─────────────────────────────────
// Stores MCQ questions belonging to an EntryAssessment.
// Separate from quiz_questions table (Quiz module — untouched).
const EntryAssessmentQuestion = sequelize.define('EntryAssessmentQuestion', {
  id:                 { type: DataTypes.INTEGER,     primaryKey: true, autoIncrement: true },
  entryAssessmentId:  { type: DataTypes.STRING(20),  allowNull: false },
  questionNo:         { type: DataTypes.INTEGER,     allowNull: false },
  questionType:       { type: DataTypes.ENUM('mcq','analyze','coding'), defaultValue: 'mcq' },
  question:           { type: DataTypes.TEXT,        allowNull: false },
  codeSnippet:        { type: DataTypes.TEXT,        defaultValue: '' },
  language:           { type: DataTypes.STRING(50),  defaultValue: '' },
  optionA:            { type: DataTypes.STRING(500), allowNull: false },
  optionB:            { type: DataTypes.STRING(500), allowNull: false },
  optionC:            { type: DataTypes.STRING(500), allowNull: false },
  optionD:            { type: DataTypes.STRING(500), allowNull: false },
  correctAnswer:      { type: DataTypes.ENUM('A','B','C','D'), allowNull: false },
  marks:              { type: DataTypes.FLOAT,       defaultValue: 1 },
  negativeMark:       { type: DataTypes.FLOAT,       defaultValue: 0 },
  difficulty:         { type: DataTypes.ENUM('Easy','Medium','Hard'), defaultValue: 'Medium' },
  explanation:        { type: DataTypes.TEXT,        defaultValue: '' },
  isEnabled:          { type: DataTypes.BOOLEAN,     defaultValue: true }
}, {
  tableName: 'entry_assessment_questions',
  timestamps: false,
  indexes: [{ fields: ['entryAssessmentId'] }]
});

module.exports = EntryAssessmentQuestion;
