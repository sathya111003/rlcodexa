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
      connectTimeout: 10000
    },
    define: {
      timestamps: false,
      underscored: false
    }
  }
);

// Fix: Sequelize 6.x injects a mssql-style `options` key into dialectOptions
// that MySQL2 3.x rejects. Remove it to prevent the "Ignoring invalid
// configuration option" warning.
if (sequelize.config.dialectOptions && sequelize.config.dialectOptions.options) {
  delete sequelize.config.dialectOptions.options;
}

module.exports = sequelize;
