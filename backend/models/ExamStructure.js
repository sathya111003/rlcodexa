const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const ExamStructure = sequelize.define('ExamStructure', {
  id:             { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  category:       { type: DataTypes.STRING(50),  allowNull: false },
  moduleId:       { type: DataTypes.STRING(50),  allowNull: false },
  moduleTitle:    { type: DataTypes.STRING(150), allowNull: false },
  moduleIcon:     { type: DataTypes.STRING(10),  defaultValue: '' },
  subModuleId:    { type: DataTypes.STRING(50),  allowNull: false },
  subModuleTitle: { type: DataTypes.STRING(150), allowNull: false },
  groupId:        { type: DataTypes.STRING(50),  allowNull: false },
  groupTitle:     { type: DataTypes.STRING(100), defaultValue: '' },
  questionCount:  { type: DataTypes.INTEGER,     defaultValue: 10 },
  displayOrder:   { type: DataTypes.INTEGER,     defaultValue: 0 },
  type:           { type: DataTypes.ENUM('mcq','coding'), defaultValue: 'mcq' }
}, { tableName: 'exam_structure', timestamps: false });

module.exports = ExamStructure;
