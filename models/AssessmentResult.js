const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const AssessmentResult = sequelize.define('AssessmentResult', {
  resultId:     { type: DataTypes.STRING(20),  primaryKey: true },
  studentId:    { type: DataTypes.STRING(20),  allowNull: false },
  assessmentId: { type: DataTypes.STRING(20),  allowNull: false },
  moduleId:     { type: DataTypes.STRING(20),  defaultValue: '' },
  totalScore:   { type: DataTypes.FLOAT,       defaultValue: 0 },
  maxScore:     { type: DataTypes.FLOAT,       defaultValue: 100 },
  percentage:   { type: DataTypes.FLOAT,       defaultValue: 0 },
  grade:        { type: DataTypes.STRING(5),   defaultValue: '' },
  status:       { type: DataTypes.ENUM('pass','fail'), defaultValue: 'fail' },
  generatedAt:  { type: DataTypes.DATE,        defaultValue: DataTypes.NOW }
}, {
  tableName:  'assessment_results',
  timestamps: false,
  indexes: [{ unique: true, fields: ['studentId', 'assessmentId'] }]
});

module.exports = AssessmentResult;
