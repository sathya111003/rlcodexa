const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const StudentAttendance = sequelize.define('StudentAttendance', {
  id:           { type: DataTypes.INTEGER,    primaryKey: true, autoIncrement: true },
  studentId:    { type: DataTypes.STRING(20), allowNull: false },
  assessmentId: { type: DataTypes.STRING(20), allowNull: false },
  date:         { type: DataTypes.DATE,       defaultValue: DataTypes.NOW },
  status:       { type: DataTypes.ENUM('present','absent'), defaultValue: 'present' },
  loginTime:    { type: DataTypes.DATE,       defaultValue: DataTypes.NOW }
}, { tableName: 'student_attendance', timestamps: false });

module.exports = StudentAttendance;
