const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Message = sequelize.define('Message', {
  messageId:    { type: DataTypes.STRING(20),  primaryKey: true },
  senderId:     { type: DataTypes.STRING(20),  allowNull: false },
  senderName:   { type: DataTypes.STRING(100), allowNull: false },
  senderRole:   { type: DataTypes.ENUM('student','trainer','hod','admin'), allowNull: false },
  receiverId:   { type: DataTypes.STRING(20),  allowNull: false },
  receiverName: { type: DataTypes.STRING(100), allowNull: false },
  receiverRole: { type: DataTypes.ENUM('student','trainer','hod','admin'), allowNull: false },
  subject:      { type: DataTypes.STRING(150), defaultValue: '' },
  message:      { type: DataTypes.TEXT,        allowNull: false },
  isRead:       { type: DataTypes.BOOLEAN,     defaultValue: false },
  readAt:       { type: DataTypes.DATE,        allowNull: true },
  createdAt:    { type: DataTypes.DATE,        defaultValue: DataTypes.NOW }
}, {
  tableName: 'messages',
  timestamps: false
});

module.exports = Message;
