process.env.NODE_ENV = process.env.NODE_ENV || 'production';

// Suppress mysql2 "Ignoring invalid configuration option" warning
// caused by Sequelize 6.x injecting mssql-style 'options' into dialectOptions
const _emitWarning = process.emitWarning;
process.emitWarning = function (warning, type, code) {
  if (typeof warning === 'string' && warning.includes('Ignoring invalid configuration option')) return;
  return _emitWarning.call(this, warning, type, code);
};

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
const notificationRoutes = require('./routes/notifications');

app.use('/api/auth',     authRoutes);
app.use('/api/admin',    adminRoutes);
app.use('/api/hod',      hodRoutes);
app.use('/api/trainer',  trainerRoutes);
app.use('/api/student',  studentRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/notifications', notificationRoutes);

// ── Root ──────────────────────────────────────────────────────
app.get('/', (req, res) => res.json({ success: true, message: 'rlcodex LMS API' }));

// ── API root (prevents "Cannot GET /api" from hosting health checks) ──
app.get('/api', (req, res) => res.json({ success: true, message: 'rlcodex LMS API', version: '2.0.0', status: 'online' }));

// ── Health check ──────────────────────────────────────────────
app.get('/api/health', async (req, res) => {
  let dbStatus = 'disconnected';
  try {
    await sequelize.authenticate({ timeout: 5000 });
    dbStatus = 'connected';
  } catch { /* DB not available */ }
  res.json({ status: 'online', database: dbStatus, dialect: 'mysql' });
});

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

// ── Safe DB Connect (never crashes the process) ──────────────
async function safeConnect() {
  try {
    await Promise.race([
      sequelize.authenticate(),
      new Promise((_, reject) => setTimeout(() => reject(new Error('DB_CONNECT_TIMEOUT')), 15000))
    ]);
    logger.info('DB_CONNECTED', { dialect: 'mysql' });
    registerModels();
    await sequelize.sync({ alter: true });
    logger.info('DB_TABLES_SYNCED', { status: 'all tables synced' });
    dbReady = true;
  } catch (err) {
    logger.error('DB_CONNECTION_FAILED', { error: err.message });
    logger.info('SERVER_RUNNING', { message: 'Server is up. DB will retry on next request.' });
  }
}

// ── Listen FIRST (Render needs port bound immediately) ────────
app.listen(PORT, '0.0.0.0', () => {
  logger.info('SERVER_START', { port: PORT, status: 'listening' });
  safeConnect();
});

// ── Prevent crashes from DB errors ────────────────────────────
process.on('unhandledRejection', (err) => {
  logger.error('UNHANDLED_REJECTION', { error: err.message || String(err) });
});

process.on('uncaughtException', (err) => {
  logger.error('UNCAUGHT_EXCEPTION', { error: err.message || String(err) });
});
