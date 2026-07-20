const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME || 'rlcodexa_assessment',
  process.env.DB_USER || 'admin',
  process.env.DB_PASSWORD || process.env.DB_PASS || 'rlcodexa2026',
  {
    host: process.env.DB_HOST || 'rl-codexa-assessment.c32i6kwoy1q3.ap-south-2.rds.amazonaws.com',
    port: parseInt(process.env.DB_PORT, 10) || 3306,
    dialect: 'mysql',
    logging: false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    },
    dialectOptions: {
      connectTimeout: 10000,
      options: {
        requestTimeout: 10000
      }
    },
    define: {
      timestamps: false,
      underscored: false
    }
  }
);

module.exports = sequelize;
