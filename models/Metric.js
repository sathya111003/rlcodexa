const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

// ── Performance ───────────────────────────────────────────────
const Performance = sequelize.define('Performance', {
  studentId:        { type: DataTypes.STRING(20), primaryKey: true },
  quizzesCompleted: { type: DataTypes.INTEGER,    defaultValue: 0 },
  codingCompleted:  { type: DataTypes.INTEGER,    defaultValue: 0 },
  averageScore:     { type: DataTypes.FLOAT,      defaultValue: 0 },
  level:            { type: DataTypes.STRING(30), defaultValue: 'Beginner' },
  rank:             { type: DataTypes.INTEGER,    defaultValue: 0 }
}, { tableName: 'performances', timestamps: false });

// ── Certificate ───────────────────────────────────────────────
const Certificate = sequelize.define('Certificate', {
  certificateId:   { type: DataTypes.STRING(20),  primaryKey: true },
  studentId:       { type: DataTypes.STRING(20),  allowNull: false },
  certificateName: { type: DataTypes.STRING(100), allowNull: false },
  issueDate:       { type: DataTypes.DATE,        defaultValue: DataTypes.NOW },
  status:          { type: DataTypes.STRING(20),  defaultValue: 'issued' }
}, { tableName: 'certificates', timestamps: false });

// ── Notification ──────────────────────────────────────────────
const Notification = sequelize.define('Notification', {
  id:        { type: DataTypes.INTEGER,     primaryKey: true, autoIncrement: true },
  userId:    { type: DataTypes.STRING(20),  allowNull: false },
  title:     { type: DataTypes.STRING(150), allowNull: false },
  message:   { type: DataTypes.TEXT,        allowNull: false },
  isRead:    { type: DataTypes.BOOLEAN,     defaultValue: false },
  createdAt: { type: DataTypes.DATE,        defaultValue: DataTypes.NOW }
}, { tableName: 'notifications', timestamps: false });

// ── Leaderboard ───────────────────────────────────────────────
const Leaderboard = sequelize.define('Leaderboard', {
  studentId: { type: DataTypes.STRING(20), primaryKey: true },
  points:    { type: DataTypes.INTEGER,    defaultValue: 0 },
  rank:      { type: DataTypes.INTEGER,    defaultValue: 0 },
  updatedAt: { type: DataTypes.DATE,       defaultValue: DataTypes.NOW }
}, { tableName: 'leaderboards', timestamps: false });

// ── Analytics ─────────────────────────────────────────────────
const Analytics = sequelize.define('Analytics', {
  id:                   { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  totalStudents:        { type: DataTypes.INTEGER, defaultValue: 0 },
  totalTrainers:        { type: DataTypes.INTEGER, defaultValue: 0 },
  totalAssessments:     { type: DataTypes.INTEGER, defaultValue: 0 },
  completedAssessments: { type: DataTypes.INTEGER, defaultValue: 0 },
  generatedAt:          { type: DataTypes.DATE,    defaultValue: DataTypes.NOW }
}, { tableName: 'analytics', timestamps: false });

module.exports = { Performance, Certificate, Notification, Leaderboard, Analytics };
