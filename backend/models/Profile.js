const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

// Helper: parse JSON array from TEXT column
const jsonGetter = (val) => {
  try { return val ? JSON.parse(val) : []; } catch { return []; }
};
const jsonSetter = (val) => JSON.stringify(Array.isArray(val) ? val : []);

// ── Student Profile ───────────────────────────────────────────
const StudentProfile = sequelize.define('StudentProfile', {
  studentId:            { type: DataTypes.STRING(20),  primaryKey: true },
  userId:               { type: DataTypes.STRING(20),  allowNull: false },
  registerNo:           { type: DataTypes.STRING(30),  allowNull: false },
  department:           { type: DataTypes.STRING(100), allowNull: false },
  departmentId:         { type: DataTypes.STRING(20),  defaultValue: '' },
  year:                 { type: DataTypes.STRING(10),  allowNull: false },
  semester:             { type: DataTypes.STRING(10),  allowNull: false },
  semesterId:           { type: DataTypes.STRING(30),  defaultValue: '' },
  college:              { type: DataTypes.STRING(150), allowNull: false },
  collegeId:            { type: DataTypes.STRING(20),  defaultValue: '' },
  batchId:              { type: DataTypes.STRING(50),  defaultValue: '' },
  sectionId:            { type: DataTypes.STRING(50),  defaultValue: '' },
  hodId:                { type: DataTypes.STRING(20),  defaultValue: '' },
  trainerId:            { type: DataTypes.STRING(20),  defaultValue: '' },
  profileImage:         { type: DataTypes.TEXT,        defaultValue: '' },
  level:                { type: DataTypes.STRING(30),  defaultValue: 'Beginner' },
  points:               { type: DataTypes.INTEGER,     defaultValue: 0 },
  completedAssessments: { type: DataTypes.INTEGER,     defaultValue: 0 },
  streakCount:          { type: DataTypes.INTEGER,     defaultValue: 1 },
  lastLoginDate:        { type: DataTypes.STRING(20),  defaultValue: '' },
  completedModules: {
    type: DataTypes.TEXT,
    defaultValue: '{}',
    get() {
      try {
        const val = this.getDataValue('completedModules');
        return val ? JSON.parse(val) : {};
      } catch {
        return {};
      }
    },
    set(val) {
      this.setDataValue('completedModules', JSON.stringify(val || {}));
    }
  },
  createdAt:            { type: DataTypes.DATE,        defaultValue: DataTypes.NOW }
}, { tableName: 'student_profiles', timestamps: false });

// ── Trainer Profile ───────────────────────────────────────────
const TrainerProfile = sequelize.define('TrainerProfile', {
  trainerId:      { type: DataTypes.STRING(20), primaryKey: true },
  userId:         { type: DataTypes.STRING(20), allowNull: false },
  college:        { type: DataTypes.STRING(150), allowNull: false },
  collegeId:      { type: DataTypes.STRING(20),  defaultValue: '' },
  department:     { type: DataTypes.STRING(100), defaultValue: '' },
  departmentId:   { type: DataTypes.STRING(20),  defaultValue: '' },
  specialization: {
    type: DataTypes.TEXT,
    defaultValue: '[]',
    get() { return jsonGetter(this.getDataValue('specialization')); },
    set(val) { this.setDataValue('specialization', jsonSetter(val)); }
  },
  experience: { type: DataTypes.INTEGER,     defaultValue: 0 },
  status:     { type: DataTypes.STRING(20),  defaultValue: 'active' }
}, { tableName: 'trainer_profiles', timestamps: false });

// ── HOD Profile ───────────────────────────────────────────────
const HodProfile = sequelize.define('HodProfile', {
  hodId:        { type: DataTypes.STRING(20),  primaryKey: true },
  userId:       { type: DataTypes.STRING(20),  allowNull: false },
  department:   { type: DataTypes.STRING(100), allowNull: false },
  departmentId: { type: DataTypes.STRING(20),  defaultValue: '' },
  college:      { type: DataTypes.STRING(150), allowNull: false },
  collegeId:    { type: DataTypes.STRING(20),  defaultValue: '' }
}, { tableName: 'hod_profiles', timestamps: false });

// ── Admin Profile ─────────────────────────────────────────────
const AdminProfile = sequelize.define('AdminProfile', {
  adminId: { type: DataTypes.STRING(20), primaryKey: true },
  userId:  { type: DataTypes.STRING(20), allowNull: false },
  permissions: {
    type: DataTypes.TEXT,
    defaultValue: '[]',
    get() { return jsonGetter(this.getDataValue('permissions')); },
    set(val) { this.setDataValue('permissions', jsonSetter(val)); }
  }
}, { tableName: 'admin_profiles', timestamps: false });

module.exports = { StudentProfile, TrainerProfile, HodProfile, AdminProfile };
