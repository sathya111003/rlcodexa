const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const AssessmentSetting = sequelize.define('AssessmentSetting', {
  assessmentId:      { type: DataTypes.STRING(20),  primaryKey: true },
  shuffleQuestions:  { type: DataTypes.BOOLEAN,     defaultValue: false },
  showResults:       { type: DataTypes.BOOLEAN,     defaultValue: true },
  allowTabSwitch:    { type: DataTypes.BOOLEAN,     defaultValue: false },
  maxAttempts:       { type: DataTypes.INTEGER,     defaultValue: 1 },
  passingScore:      { type: DataTypes.INTEGER,     defaultValue: 40 },
  autoSubmit:        { type: DataTypes.BOOLEAN,     defaultValue: true },
  createdAt:         { type: DataTypes.DATE,        defaultValue: DataTypes.NOW }
}, { tableName: 'assessment_settings', timestamps: false });

module.exports = AssessmentSetting;
