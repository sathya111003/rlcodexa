const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Assessment = sequelize.define('Assessment', {
  assessmentId: { type: DataTypes.STRING(20),  primaryKey: true },
  title:        { type: DataTypes.STRING(200), allowNull: false },
  type:         { type: DataTypes.ENUM('Quiz','Coding','Mixed'), allowNull: false },
  duration:     { type: DataTypes.INTEGER,     defaultValue: 30 },
  totalMarks:   { type: DataTypes.INTEGER,     defaultValue: 100 },
  moduleId:     { type: DataTypes.STRING(20),  defaultValue: '' },
  collegeId:    { type: DataTypes.STRING(20),  defaultValue: '' },
  departmentId: { type: DataTypes.STRING(20),  defaultValue: '' },
  batchId:      { type: DataTypes.STRING(50),  defaultValue: '' },
  createdBy:    { type: DataTypes.STRING(20),  allowNull: false },
  status:       { type: DataTypes.ENUM('active','inactive','draft'), defaultValue: 'active' },
  createdAt:    { type: DataTypes.DATE,        defaultValue: DataTypes.NOW }
}, { tableName: 'assessments', timestamps: false });

module.exports = Assessment;
