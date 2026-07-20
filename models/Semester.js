const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Semester = sequelize.define('Semester', {
  semesterId:     { type: DataTypes.STRING(60),  primaryKey: true },
  semesterNumber: { type: DataTypes.INTEGER,     allowNull: false },
  semesterName:   { type: DataTypes.STRING(50),  allowNull: false },
  batchId:        { type: DataTypes.STRING(60),  allowNull: false },
  collegeId:      { type: DataTypes.STRING(20),  allowNull: false },
  startDate:      { type: DataTypes.DATEONLY,    allowNull: true },
  endDate:        { type: DataTypes.DATEONLY,    allowNull: true },
  status:         { type: DataTypes.ENUM('active','inactive','completed'), defaultValue: 'active' },
  createdAt:      { type: DataTypes.DATE,        defaultValue: DataTypes.NOW }
}, { tableName: 'semesters', timestamps: false });

module.exports = Semester;
