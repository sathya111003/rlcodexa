const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const sequelize = require('./config/db');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');
const hodRoutes = require('./routes/hod');
const trainerRoutes = require('./routes/trainer');
const studentRoutes = require('./routes/student');
const entryAssessmentRoutes = require('./routes/entryAssessment');

app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/hod', hodRoutes);
app.use('/api/trainer', trainerRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/entry-assessment', entryAssessmentRoutes);

app.get('/api/health', async (req, res) => {
  let dbStatus = 'disconnected';
  try {
    await sequelize.authenticate();
    dbStatus = 'connected';
  } catch {
    // Health should reflect that data-backed routes are unavailable.
  }

  res.json({
    status: dbStatus === 'connected' ? 'online' : 'offline',
    database: dbStatus,
    dialect: 'mysql'
  });
});

const registerModels = () => {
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
  require('./models/EntryAssessment');
  require('./models/EntryAssessmentQuestion');
  require('./models/EntryAssessmentAnswer');
  require('./models/EntryAssessmentResult');
};

sequelize.authenticate()
  .then(() => {
    console.log('MySQL connected successfully.');
    registerModels();
    return sequelize.sync({ alter: true });
  })
  .then(() => {
    console.log('All MySQL tables synced.\n');
    app.listen(PORT, () => {
      console.log(`Express server running on http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('MySQL connection failed:', err.message);
    console.log('Server not started. Check your .env DB credentials.\n');
    process.exit(1);
  });
