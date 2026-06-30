const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Department = sequelize.define('Department', {
  departmentId:   { type: DataTypes.STRING(20),  primaryKey: true },
  departmentName: { type: DataTypes.STRING(100), allowNull: false },
  collegeId:      { type: DataTypes.STRING(20),  allowNull: false },
  status:         { type: DataTypes.ENUM('active','inactive'), defaultValue: 'active' },
  createdAt:      { type: DataTypes.DATE,        defaultValue: DataTypes.NOW }
}, { tableName: 'departments', timestamps: false });

module.exports = Department;
