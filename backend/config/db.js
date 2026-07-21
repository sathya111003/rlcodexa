require("dotenv").config();

const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    dialect: "mysql",

    logging: false,

    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },

    dialectOptions: {
      connectTimeout: 10000,

      // Uncomment if your RDS requires SSL
      // ssl: {
      //   require: true,
      //   rejectUnauthorized: false,
      // },
    },

    define: {
      timestamps: false,
      underscored: false,
    },
  }
);

// Test database connection
(async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected successfully.");
  } catch (error) {
    console.error("❌ Unable to connect to the database:");
    console.error(error);
  }
})();

module.exports = sequelize;