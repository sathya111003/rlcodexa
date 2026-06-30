const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const StudentProgress = sequelize.define('StudentProgress', {
  id:                 { type: DataTypes.INTEGER,  primaryKey: true, autoIncrement: true },
  studentId:          { type: DataTypes.STRING(20), allowNull: false },
  moduleId:           { type: DataTypes.STRING(20), allowNull: false },
  completedTopics:    { type: DataTypes.INTEGER,    defaultValue: 0 },
  totalTopics:        { type: DataTypes.INTEGER,    defaultValue: 0 },
  progressPercentage: { type: DataTypes.FLOAT,      defaultValue: 0 },
  lastUpdated:        { type: DataTypes.DATE,       defaultValue: DataTypes.NOW }
}, {
  tableName:  'student_progress',
  timestamps: false,
  indexes:    [{ unique: true, fields: ['studentId', 'moduleId'] }]
});

module.exports = StudentProgress;
