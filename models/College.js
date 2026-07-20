const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const College = sequelize.define('College', {
  collegeId:   { type: DataTypes.STRING(20),  primaryKey: true },
  collegeName: { type: DataTypes.STRING(150), allowNull: false },
  location:    { type: DataTypes.STRING(100), allowNull: false },
  status:      { type: DataTypes.ENUM('active','inactive'), defaultValue: 'active' },
  createdAt:   { type: DataTypes.DATE,        defaultValue: DataTypes.NOW }
}, { tableName: 'colleges', timestamps: false });

module.exports = College;
