const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME || 'rl_codexa_assessment',
  process.env.DB_USER || 'root',
  process.env.DB_PASS || '',
  {
    host:    process.env.DB_HOST || 'localhost',
    port:    Number(process.env.DB_PORT) || 3306,
    dialect: 'mysql',
    logging: false,   // set to console.log to see SQL queries
    pool: {
      max:     5,
      min:     0,
      acquire: 30000,
      idle:    10000
    },
    define: {
      timestamps:  false,   // models control their own timestamps
      underscored: false
    }
  }
);

module.exports = sequelize;
