const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const QuestionAttempt = sequelize.define('QuestionAttempt', {
  id:             { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  studentId:      { type: DataTypes.STRING(20), allowNull: false },
  questionId:     { type: DataTypes.STRING(30), allowNull: false },
  questionType:   { type: DataTypes.ENUM('quiz', 'coding'), allowNull: false },
  assessmentId:   { type: DataTypes.STRING(20), defaultValue: '' },
  selectedAnswer: { type: DataTypes.TEXT, defaultValue: '' },
  codeSubmitted:  {
    type: DataTypes.TEXT,
    allowNull: false,
    defaultValue: ''
  },
  isCorrect:      { type: DataTypes.BOOLEAN, defaultValue: false },
  marksObtained:  { type: DataTypes.FLOAT, defaultValue: 0 },
  timeTaken:      { type: DataTypes.INTEGER, defaultValue: 0 },
  attemptedAt:    { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, {
  tableName: 'question_attempts',
  timestamps: false,
  indexes: [{ fields: ['studentId', 'questionId'] }]
});

module.exports = QuestionAttempt;