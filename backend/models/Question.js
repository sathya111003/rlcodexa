const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const jsonGetter = (val) => { try { return val ? JSON.parse(val) : []; } catch { return []; } };
const jsonSetter = (val) => JSON.stringify(Array.isArray(val) ? val : []);

// ── Quiz Question ─────────────────────────────────────────────
const QuizQuestion = sequelize.define('QuizQuestion', {
  id:           { type: DataTypes.INTEGER,     primaryKey: true, autoIncrement: true },
  assessmentId: { type: DataTypes.STRING(20),  allowNull: false },
  questionNo:   { type: DataTypes.INTEGER,     allowNull: false },
  question:     { type: DataTypes.TEXT,        allowNull: false },
  options: {
    type: DataTypes.TEXT,
    defaultValue: '[]',
    get() { return jsonGetter(this.getDataValue('options')); },
    set(val) { this.setDataValue('options', jsonSetter(val)); }
  },
  answer:   { type: DataTypes.STRING(200), allowNull: false },
  module:   { type: DataTypes.STRING(50),  defaultValue: 'Module 1' },
  moduleId: { type: DataTypes.STRING(20),  defaultValue: '' },
  marks:    { type: DataTypes.INTEGER,     defaultValue: 1 }
}, { tableName: 'quiz_questions', timestamps: false });

// ── Coding Question ───────────────────────────────────────────
const CodingQuestion = sequelize.define('CodingQuestion', {
  codingQuestionId: { type: DataTypes.STRING(20), primaryKey: true },
  assessmentId:     { type: DataTypes.STRING(20), defaultValue: '' },
  title:            { type: DataTypes.STRING(200), allowNull: false },
  description:      { type: DataTypes.TEXT,        allowNull: false },
  difficulty:       { type: DataTypes.STRING(20),  defaultValue: 'Easy' },
  language: {
    type: DataTypes.TEXT,
    defaultValue: '[]',
    get() { return jsonGetter(this.getDataValue('language')); },
    set(val) { this.setDataValue('language', jsonSetter(val)); }
  },
  testCases: {
    type: DataTypes.TEXT,
    defaultValue: '[]',
    get() { return jsonGetter(this.getDataValue('testCases')); },
    set(val) { this.setDataValue('testCases', jsonSetter(val)); }
  },
  module:   { type: DataTypes.STRING(50), defaultValue: 'Module 1' },
  moduleId: { type: DataTypes.STRING(20), defaultValue: '' },
  marks:    { type: DataTypes.INTEGER,    defaultValue: 10 }
}, { tableName: 'coding_questions', timestamps: false });

module.exports = { QuizQuestion, CodingQuestion };
