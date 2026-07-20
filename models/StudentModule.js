const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const StudentModule = sequelize.define('StudentModule', {
  id:         { type: DataTypes.INTEGER,    primaryKey: true, autoIncrement: true },
  studentId:  { type: DataTypes.STRING(20), allowNull: false },
  moduleId:   { type: DataTypes.STRING(20), allowNull: false },
  assignedBy: { type: DataTypes.STRING(20), defaultValue: '' },
  assignedAt: { type: DataTypes.DATE,       defaultValue: DataTypes.NOW },
  status:     { type: DataTypes.ENUM('assigned','in-progress','completed'), defaultValue: 'assigned' }
}, {
  tableName:  'student_modules',
  timestamps: false,
  indexes:    [{ unique: true, fields: ['studentId', 'moduleId'] }]
});

module.exports = StudentModule;
