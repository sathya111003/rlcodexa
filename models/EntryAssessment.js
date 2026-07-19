const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

// ── Entry Assessment ──────────────────────────────────────────
// Separate from the existing 'assessments' table (Quiz/Coding module).
// This table drives the mandatory pre-LMS entry gate assessment.
const EntryAssessment = sequelize.define('EntryAssessment', {
  entryAssessmentId: { type: DataTypes.STRING(20),  primaryKey: true },
  title:             { type: DataTypes.STRING(200), allowNull: false },
  duration:          { type: DataTypes.INTEGER,     defaultValue: 60 },   // minutes
  totalMarks:        { type: DataTypes.INTEGER,     defaultValue: 100 },
  passingMarks:      { type: DataTypes.INTEGER,     defaultValue: 40 },
  maxAttempts:       { type: DataTypes.INTEGER,     defaultValue: 1 },
  instructions:      { type: DataTypes.TEXT,        defaultValue: '' },
  isActive:          { type: DataTypes.BOOLEAN,     defaultValue: false },
  showResults:       { type: DataTypes.BOOLEAN,     defaultValue: true },
  createdBy:         { type: DataTypes.STRING(20),  allowNull: false },
  createdAt:         { type: DataTypes.DATE,        defaultValue: DataTypes.NOW }
}, { tableName: 'entry_assessments', timestamps: false });

module.exports = EntryAssessment;
