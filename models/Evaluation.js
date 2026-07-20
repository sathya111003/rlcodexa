const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Evaluation = sequelize.define('Evaluation', {
  evaluationId: { type: DataTypes.STRING(20),  primaryKey: true },
  studentId:    { type: DataTypes.STRING(20),  allowNull: false },
  assessmentId: { type: DataTypes.STRING(20),  allowNull: false },
  quizMarks:    { type: DataTypes.FLOAT,       defaultValue: 0 },
  codingMarks:  { type: DataTypes.FLOAT,       defaultValue: 0 },
  totalMarks:   { type: DataTypes.FLOAT,       defaultValue: 0 },
  maxMarks:     { type: DataTypes.FLOAT,       defaultValue: 100 },
  remarks:      { type: DataTypes.TEXT,        defaultValue: '' },
  evaluatedBy:  { type: DataTypes.STRING(30),  defaultValue: 'system' },
  evaluatedAt:  { type: DataTypes.DATE,        defaultValue: DataTypes.NOW }
}, {
  tableName:  'evaluations',
  timestamps: false,
  indexes:    [{ unique: true, fields: ['studentId', 'assessmentId'] }]
});

module.exports = Evaluation;
