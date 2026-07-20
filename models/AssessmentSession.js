const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const AssessmentSession = sequelize.define('AssessmentSession', {
  sessionId:      { type: DataTypes.STRING(20), primaryKey: true },
  studentId:      { type: DataTypes.STRING(20), allowNull: false },
  assessmentId:   { type: DataTypes.STRING(20), allowNull: false },
  startTime:      { type: DataTypes.DATE,       defaultValue: DataTypes.NOW },
  endTime:        { type: DataTypes.DATE,       allowNull: true },
  status:         { type: DataTypes.ENUM('started','submitted','expired','abandoned'), defaultValue: 'started' },
  tabSwitchCount: { type: DataTypes.INTEGER,    defaultValue: 0 },
  ipAddress:      { type: DataTypes.STRING(50), defaultValue: '' }
}, {
  tableName:  'assessment_sessions',
  timestamps: false,
  indexes:    [{ fields: ['studentId', 'assessmentId'] }]
});

module.exports = AssessmentSession;
