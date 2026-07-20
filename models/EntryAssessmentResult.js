const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

// ── Entry Assessment Result ───────────────────────────────────
// One row per student attempt. Tracks aggregate score and pass/fail.
// Separate from assessment_results table (Quiz module — untouched).
const EntryAssessmentResult = sequelize.define('EntryAssessmentResult', {
  resultId:          { type: DataTypes.STRING(20),  primaryKey: true },
  studentId:         { type: DataTypes.STRING(20),  allowNull: false },
  entryAssessmentId: { type: DataTypes.STRING(20),  allowNull: false },
  totalScore:        { type: DataTypes.FLOAT,       defaultValue: 0 },
  maxScore:          { type: DataTypes.FLOAT,       defaultValue: 100 },
  percentage:        { type: DataTypes.FLOAT,       defaultValue: 0 },
  isPassed:          { type: DataTypes.BOOLEAN,     defaultValue: false },
  attemptNumber:     { type: DataTypes.INTEGER,     defaultValue: 1 },
  submittedAt:       { type: DataTypes.DATE,        defaultValue: DataTypes.NOW }
}, {
  tableName: 'entry_assessment_results',
  timestamps: false,
  indexes: [{ fields: ['studentId', 'entryAssessmentId'] }]
});

module.exports = EntryAssessmentResult;
