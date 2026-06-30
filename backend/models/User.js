const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const User = sequelize.define('User', {
  userId:    { type: DataTypes.STRING(20),  primaryKey: true },
  role:      { type: DataTypes.ENUM('admin','hod','trainer','student'), allowNull: false },
  name:      { type: DataTypes.STRING(100), allowNull: false },
  email:     { type: DataTypes.STRING(150), allowNull: false, unique: true },
  password:  { type: DataTypes.STRING(200), allowNull: false },
  phone:     { type: DataTypes.STRING(20),  defaultValue: '' },
  collegeId: { type: DataTypes.STRING(20),  defaultValue: '' },
  status:    { type: DataTypes.ENUM('active','inactive','pending'), defaultValue: 'active' },
  createdAt: { type: DataTypes.DATE,        defaultValue: DataTypes.NOW }
}, {
  tableName:  'users',
  timestamps: false
});

module.exports = User;
