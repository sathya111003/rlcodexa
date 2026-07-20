const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Module = sequelize.define('Module', {
  moduleId:     { type: DataTypes.STRING(20),  primaryKey: true },
  moduleName:   { type: DataTypes.STRING(150), allowNull: false },
  description:  { type: DataTypes.TEXT,        defaultValue: '' },
  departmentId: { type: DataTypes.STRING(20),  defaultValue: '' },
  collegeId:    { type: DataTypes.STRING(20),  defaultValue: '' },
  semesterId:   { type: DataTypes.STRING(50),  defaultValue: '' },
  totalTopics:  { type: DataTypes.INTEGER,     defaultValue: 0 },
  type:         { type: DataTypes.ENUM('mcq','coding'), defaultValue: 'mcq' },
  createdBy:    { type: DataTypes.STRING(20),  defaultValue: '' },
  status:       { type: DataTypes.ENUM('active','inactive'), defaultValue: 'active' },
  createdAt:    { type: DataTypes.DATE,        defaultValue: DataTypes.NOW }
}, { tableName: 'modules', timestamps: false });

module.exports = Module;
