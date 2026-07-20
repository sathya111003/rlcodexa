require('dotenv').config();

// ── MySQL2 monkey-patch (fixes Sequelize 6 + mysql2 3 warning) ──
// Sequelize 6.x injects a mssql-style `options` key into dialectOptions
// on every connection. MySQL2 3.x rejects it. We patch mysql2's
// createConnection/createPool to strip it before mysql2 validates.
const mysql2 = require('mysql2');
const _origCreateConnection = mysql2.createConnection.bind(mysql2);
const _origCreatePool      = mysql2.createPool.bind(mysql2);

function stripInvalidKeys(config) {
  if (config && typeof config === 'object' && config.options) {
    delete config.options;
  }
  return config;
}

mysql2.createConnection = (cfg) => _origCreateConnection(stripInvalidKeys(cfg));
mysql2.createPool      = (cfg) => _origCreatePool(stripInvalidKeys(cfg));

const { Sequelize } = require('sequelize');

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

module.exports = sequelize;
