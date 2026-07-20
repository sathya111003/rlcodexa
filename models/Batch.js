const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Batch = sequelize.define('Batch', {
  batchId:      { type: DataTypes.STRING(60),  primaryKey: true },
  batchName:    { type: DataTypes.STRING(150), allowNull: false },
  departmentId: { type: DataTypes.STRING(20),  allowNull: false },
  collegeId:    { type: DataTypes.STRING(20),  allowNull: false },
  academicYear: { type: DataTypes.STRING(20),  allowNull: false },
  status:       { type: DataTypes.ENUM('active','inactive'), defaultValue: 'active' },
  createdAt:    { type: DataTypes.DATE,        defaultValue: DataTypes.NOW }
}, { tableName: 'batches', timestamps: false });

module.exports = Batch;
