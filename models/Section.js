const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Section = sequelize.define('Section', {
  sectionId:    { type: DataTypes.STRING(60),  primaryKey: true },
  sectionName:  { type: DataTypes.STRING(10),  allowNull: false },
  batchId:      { type: DataTypes.STRING(60),  allowNull: false },
  departmentId: { type: DataTypes.STRING(20),  allowNull: false },
  collegeId:    { type: DataTypes.STRING(20),  allowNull: false },
  createdAt:    { type: DataTypes.DATE,        defaultValue: DataTypes.NOW }
}, { tableName: 'sections', timestamps: false });

module.exports = Section;
