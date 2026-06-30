const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const AssessmentSchedule = sequelize.define('AssessmentSchedule', {
  scheduleId:    { type: DataTypes.STRING(20),  primaryKey: true },
  assessmentId:  { type: DataTypes.STRING(20),  allowNull: false },
  scheduledDate: { type: DataTypes.DATEONLY,    allowNull: false },
  startTime:     { type: DataTypes.STRING(10),  allowNull: false },
  endTime:       { type: DataTypes.STRING(10),  allowNull: false },
  batchId:       { type: DataTypes.STRING(50),  defaultValue: '' },
  sectionId:     { type: DataTypes.STRING(50),  defaultValue: '' },
  departmentId:  { type: DataTypes.STRING(20),  defaultValue: '' },
  collegeId:     { type: DataTypes.STRING(20),  defaultValue: '' },
  createdBy:     { type: DataTypes.STRING(20),  defaultValue: '' },
  status:        { type: DataTypes.ENUM('scheduled','active','completed','cancelled'), defaultValue: 'scheduled' },
  createdAt:     { type: DataTypes.DATE,        defaultValue: DataTypes.NOW }
}, { tableName: 'assessment_schedules', timestamps: false });

module.exports = AssessmentSchedule;
