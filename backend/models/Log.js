const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

// ── Login History ────────────────────────────────────────────
const LoginHistory = sequelize.define('LoginHistory', {
  id:            { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  userId:        { type: DataTypes.STRING(20), allowNull: false },
  loginTime:     { type: DataTypes.DATE,       defaultValue: DataTypes.NOW },
  pointsAwarded: { type: DataTypes.INTEGER,    defaultValue: 0 }
}, { tableName: 'login_history', timestamps: false });

// ── Activity Log ─────────────────────────────────────────────
const ActivityLog = sequelize.define('ActivityLog', {
  id:        { type: DataTypes.INTEGER,     primaryKey: true, autoIncrement: true },
  userId:    { type: DataTypes.STRING(20),  allowNull: false },
  role:      { type: DataTypes.STRING(20),  allowNull: true },
  action:    { type: DataTypes.STRING(50),  allowNull: false },
  details:   { type: DataTypes.TEXT,        allowNull: true },
  timestamp: { type: DataTypes.DATE,        defaultValue: DataTypes.NOW }
}, { tableName: 'activity_logs', timestamps: false });

// ── Security Violation ───────────────────────────────────────
const SecurityViolation = sequelize.define('SecurityViolation', {
  id:           { type: DataTypes.INTEGER,    primaryKey: true, autoIncrement: true },
  studentId:    { type: DataTypes.STRING(20), allowNull: false },
  assessmentId: { type: DataTypes.STRING(20), allowNull: true },
  type:         { type: DataTypes.STRING(50), allowNull: false },
  count:        { type: DataTypes.INTEGER,    defaultValue: 1 },
  createdAt:    { type: DataTypes.DATE,       defaultValue: DataTypes.NOW }
}, { tableName: 'security_violations', timestamps: false });

module.exports = { LoginHistory, ActivityLog, SecurityViolation };
