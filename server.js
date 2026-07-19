const express    = require('express');
const cors       = require('cors');
const dotenv     = require('dotenv');
const sequelize  = require('./config/db');
const logger     = require('./utils/logger');

dotenv.config();

const app  = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(logger.request);

// ── DB ready flag ────────────────────────────────────────────
let dbReady = false;

// ── Routes ────────────────────────────────────────────────────
const authRoutes     = require('./routes/auth');
const adminRoutes    = require('./routes/admin');
const hodRoutes      = require('./routes/hod');
const trainerRoutes  = require('./routes/trainer');
const studentRoutes  = require('./routes/student');
const messageRoutes  = require('./routes/messages');

app.use('/api/auth',     authRoutes);
app.use('/api/admin',    adminRoutes);
app.use('/api/hod',      hodRoutes);
app.use('/api/trainer',  trainerRoutes);
app.use('/api/student',  studentRoutes);
app.use('/api/messages', messageRoutes);

// ── Root ──────────────────────────────────────────────────────
app.get('/', (req, res) => res.json({ success: true, message: 'CodeGate LMS API' }));

// ── Health check ──────────────────────────────────────────────
app.get('/api/health', async (req, res) => {
  let dbStatus = 'disconnected';
  try {
    await sequelize.authenticate({ timeout: 5000 });
    dbStatus = 'connected';
  } catch { /* DB not available */ }
  res.json({ status: 'online', database: dbStatus, dialect: 'mysql' });
});

// ── DB Connection Helper ──────────────────────────────────────
async function connectDB(retries = 5, delay = 3000) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      await sequelize.authenticate();
      logger.info('DB_CONNECTED', { dialect: 'mysql', attempt });
      return true;
    } catch (err) {
      logger.warn('DB_CONNECT_RETRY', {
        attempt,
        maxRetries: retries,
        error: err.message,
        retryIn: `${delay}ms`
      });
      if (attempt < retries) {
        await new Promise(resolve => setTimeout(resolve, delay));
        delay = Math.min(delay * 1.5, 15000);
      }
    }
  }
  return false;
}

// ── Sync Models ───────────────────────────────────────────────
function registerModels() {
  require('./models/User');
  require('./models/Profile');
  require('./models/Assessment');
  require('./models/AssessmentResult');
  require('./models/AssessmentSchedule');
  require('./models/AssessmentSession');
  require('./models/AssessmentSetting');
  require('./models/Batch');
  require('./models/College');
  require('./models/Department');
  require('./models/Evaluation');
  require('./models/Log');
  require('./models/Metric');
  require('./models/Module');
  require('./models/Question');
  require('./models/QuestionAttempt');
  require('./models/Section');
  require('./models/Semester');
  require('./models/StudentAttendance');
  require('./models/StudentModule');
  require('./models/StudentProgress');
  require('./models/Submission');
  require('./models/ExamStructure');
  require('./models/Message');
}

// ── Start Server ──────────────────────────────────────────────
async function startServer() {
  const connected = await connectDB(5, 3000);

  if (connected) {
    try {
      registerModels();
      await sequelize.sync({ alter: true });
      logger.info('DB_TABLES_SYNCED', { status: 'all tables synced' });
      dbReady = true;
    } catch (err) {
      logger.error('DB_SYNC_FAILED', { error: err.message });
    }
  } else {
    logger.error('DB_STARTUP_FAILED', { message: 'Could not connect to database after retries. Server starting in degraded mode.' });
  }

  app.listen(PORT, () => {
    logger.info('SERVER_START', { port: PORT, status: 'listening', dbReady });
  });
}

startServer();

// ── Graceful shutdown ─────────────────────────────────────────
process.on('unhandledRejection', (err) => {
  logger.error('UNHANDLED_REJECTION', { error: err.message || String(err) });
});
