const express    = require('express');
const cors       = require('cors');
const dotenv     = require('dotenv');
const sequelize  = require('./config/db');

dotenv.config();

const app  = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Routes ────────────────────────────────────────────────────
const authRoutes    = require('./routes/auth');
const adminRoutes   = require('./routes/admin');
const hodRoutes     = require('./routes/hod');
const trainerRoutes = require('./routes/trainer');
const studentRoutes = require('./routes/student');

app.use('/api/auth',    authRoutes);
app.use('/api/admin',   adminRoutes);
app.use('/api/hod',     hodRoutes);
app.use('/api/trainer', trainerRoutes);
app.use('/api/student', studentRoutes);

// ── Health check ──────────────────────────────────────────────
app.get('/api/health', async (req, res) => {
  let dbStatus = 'disconnected';
  try {
    await sequelize.authenticate();
    dbStatus = 'connected';
  } catch { /* DB not available */ }
  res.json({ status: 'online', database: dbStatus, dialect: 'mysql' });
});

// ── Start ─────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Express server running on http://localhost:${PORT}`);
  console.log(`   Connecting to MySQL...`);
});

// Sync all Sequelize models (create tables if not exist)
sequelize.authenticate()
  .then(() => {
    console.log('✅ MySQL connected successfully.');
    // Import all models so they are registered before sync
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
    return sequelize.sync({ alter: true });
  })
  .then(() => console.log('✅ All MySQL tables synced.\n'))
  .catch(err => {
    console.error('❌ MySQL connection failed:', err.message);
    console.log('   Server is still running. Check your .env DB credentials.\n');
  });
