-- ============================================================
-- CodeGate LMS - MySQL Table Creation Queries
-- Replaces localStorage with database storage
-- ============================================================

-- 1. USERS TABLE
CREATE TABLE IF NOT EXISTS users (
  userId VARCHAR(20) PRIMARY KEY,
  role ENUM('admin','hod','trainer','student') NOT NULL,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(200) NOT NULL,
  phone VARCHAR(20) DEFAULT '',
  collegeId VARCHAR(20) DEFAULT '',
  status ENUM('active','inactive','pending') DEFAULT 'active',
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 2. COLLEGES TABLE
CREATE TABLE IF NOT EXISTS colleges (
  collegeId VARCHAR(20) PRIMARY KEY,
  collegeName VARCHAR(150) NOT NULL,
  location VARCHAR(100) NOT NULL,
  status ENUM('active','inactive') DEFAULT 'active',
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 3. DEPARTMENTS TABLE
CREATE TABLE IF NOT EXISTS departments (
  departmentId VARCHAR(20) PRIMARY KEY,
  departmentName VARCHAR(100) NOT NULL,
  collegeId VARCHAR(20) NOT NULL,
  status ENUM('active','inactive') DEFAULT 'active',
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (collegeId) REFERENCES colleges(collegeId)
);

-- 4. BATCHES TABLE
CREATE TABLE IF NOT EXISTS batches (
  batchId VARCHAR(60) PRIMARY KEY,
  batchName VARCHAR(150) NOT NULL,
  departmentId VARCHAR(20) NOT NULL,
  collegeId VARCHAR(20) NOT NULL,
  academicYear VARCHAR(20) NOT NULL,
  status ENUM('active','inactive') DEFAULT 'active',
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (departmentId) REFERENCES departments(departmentId),
  FOREIGN KEY (collegeId) REFERENCES colleges(collegeId)
);

-- 5. SECTIONS TABLE
CREATE TABLE IF NOT EXISTS sections (
  sectionId VARCHAR(60) PRIMARY KEY,
  sectionName VARCHAR(10) NOT NULL,
  batchId VARCHAR(60) NOT NULL,
  departmentId VARCHAR(20) NOT NULL,
  collegeId VARCHAR(20) NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (batchId) REFERENCES batches(batchId),
  FOREIGN KEY (departmentId) REFERENCES departments(departmentId),
  FOREIGN KEY (collegeId) REFERENCES colleges(collegeId)
);

-- 6. SEMESTERS TABLE
CREATE TABLE IF NOT EXISTS semesters (
  semesterId VARCHAR(60) PRIMARY KEY,
  semesterNumber INT NOT NULL,
  semesterName VARCHAR(50) NOT NULL,
  batchId VARCHAR(60) NOT NULL,
  collegeId VARCHAR(20) NOT NULL,
  startDate DATE NULL,
  endDate DATE NULL,
  status ENUM('active','inactive','completed') DEFAULT 'active',
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (batchId) REFERENCES batches(batchId),
  FOREIGN KEY (collegeId) REFERENCES colleges(collegeId)
);

-- 7. STUDENT PROFILES TABLE
CREATE TABLE IF NOT EXISTS student_profiles (
  studentId VARCHAR(20) PRIMARY KEY,
  userId VARCHAR(20) NOT NULL,
  registerNo VARCHAR(30) NOT NULL,
  department VARCHAR(100) NOT NULL,
  departmentId VARCHAR(20) DEFAULT '',
  year VARCHAR(10) NOT NULL,
  semester VARCHAR(10) NOT NULL,
  semesterId VARCHAR(30) DEFAULT '',
  college VARCHAR(150) NOT NULL,
  collegeId VARCHAR(20) DEFAULT '',
  batchId VARCHAR(50) DEFAULT '',
  sectionId VARCHAR(50) DEFAULT '',
  hodId VARCHAR(20) DEFAULT '',
  trainerId VARCHAR(20) DEFAULT '',
  profileImage TEXT DEFAULT '',
  level VARCHAR(30) DEFAULT 'Beginner',
  points INT DEFAULT 0,
  completedAssessments INT DEFAULT 0,
  completedModules JSON DEFAULT (JSON_OBJECT()),
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(userId),
  FOREIGN KEY (departmentId) REFERENCES departments(departmentId),
  FOREIGN KEY (collegeId) REFERENCES colleges(collegeId),
  FOREIGN KEY (batchId) REFERENCES batches(batchId),
  FOREIGN KEY (sectionId) REFERENCES sections(sectionId),
  FOREIGN KEY (semesterId) REFERENCES semesters(semesterId)
);

-- 8. TRAINER PROFILES TABLE
CREATE TABLE IF NOT EXISTS trainer_profiles (
  trainerId VARCHAR(20) PRIMARY KEY,
  userId VARCHAR(20) NOT NULL,
  college VARCHAR(150) NOT NULL,
  collegeId VARCHAR(20) DEFAULT '',
  department VARCHAR(100) DEFAULT '',
  departmentId VARCHAR(20) DEFAULT '',
  specialization JSON DEFAULT (JSON_ARRAY()),
  experience INT DEFAULT 0,
  status VARCHAR(20) DEFAULT 'active',
  FOREIGN KEY (userId) REFERENCES users(userId),
  FOREIGN KEY (collegeId) REFERENCES colleges(collegeId),
  FOREIGN KEY (departmentId) REFERENCES departments(departmentId)
);

-- 9. HOD PROFILES TABLE
CREATE TABLE IF NOT EXISTS hod_profiles (
  hodId VARCHAR(20) PRIMARY KEY,
  userId VARCHAR(20) NOT NULL,
  department VARCHAR(100) NOT NULL,
  departmentId VARCHAR(20) DEFAULT '',
  college VARCHAR(150) NOT NULL,
  collegeId VARCHAR(20) DEFAULT '',
  FOREIGN KEY (userId) REFERENCES users(userId),
  FOREIGN KEY (collegeId) REFERENCES colleges(collegeId),
  FOREIGN KEY (departmentId) REFERENCES departments(departmentId)
);

-- 10. ADMIN PROFILES TABLE
CREATE TABLE IF NOT EXISTS admin_profiles (
  adminId VARCHAR(20) PRIMARY KEY,
  userId VARCHAR(20) NOT NULL,
  permissions JSON DEFAULT (JSON_ARRAY()),
  FOREIGN KEY (userId) REFERENCES users(userId)
);

-- 11. MODULES TABLE (replaces localStorage 'codegate_v2_modules')
CREATE TABLE IF NOT EXISTS modules (
  moduleId VARCHAR(20) PRIMARY KEY,
  moduleName VARCHAR(150) NOT NULL,
  description TEXT DEFAULT '',
  departmentId VARCHAR(20) DEFAULT '',
  collegeId VARCHAR(20) DEFAULT '',
  semesterId VARCHAR(50) DEFAULT '',
  totalTopics INT DEFAULT 0,
  type ENUM('mcq','coding') DEFAULT 'mcq',
  createdBy VARCHAR(20) DEFAULT '',
  status ENUM('active','inactive') DEFAULT 'active',
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (departmentId) REFERENCES departments(departmentId),
  FOREIGN KEY (collegeId) REFERENCES colleges(collegeId),
  FOREIGN KEY (semesterId) REFERENCES semesters(semesterId)
);

-- 12. ASSESSMENTS TABLE
CREATE TABLE IF NOT EXISTS assessments (
  assessmentId VARCHAR(20) PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  type ENUM('Quiz','Coding','Mixed') NOT NULL,
  duration INT DEFAULT 30,
  totalMarks INT DEFAULT 100,
  moduleId VARCHAR(20) DEFAULT '',
  collegeId VARCHAR(20) DEFAULT '',
  departmentId VARCHAR(20) DEFAULT '',
  batchId VARCHAR(50) DEFAULT '',
  createdBy VARCHAR(20) NOT NULL,
  status ENUM('active','inactive','draft') DEFAULT 'active',
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (moduleId) REFERENCES modules(moduleId),
  FOREIGN KEY (collegeId) REFERENCES colleges(collegeId),
  FOREIGN KEY (departmentId) REFERENCES departments(departmentId),
  FOREIGN KEY (batchId) REFERENCES batches(batchId),
  FOREIGN KEY (createdBy) REFERENCES users(userId)
);

-- 13. QUIZ QUESTIONS TABLE (replaces localStorage bulk quiz questions)
CREATE TABLE IF NOT EXISTS quiz_questions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  assessmentId VARCHAR(20) NOT NULL,
  questionNo INT NOT NULL,
  question TEXT NOT NULL,
  options JSON DEFAULT (JSON_ARRAY()),
  answer VARCHAR(200) NOT NULL,
  module VARCHAR(50) DEFAULT 'Module 1',
  moduleId VARCHAR(20) DEFAULT '',
  marks INT DEFAULT 1,
  FOREIGN KEY (assessmentId) REFERENCES assessments(assessmentId),
  FOREIGN KEY (moduleId) REFERENCES modules(moduleId)
);

-- 14. CODING QUESTIONS TABLE (replaces localStorage bulk coding questions)
CREATE TABLE IF NOT EXISTS coding_questions (
  codingQuestionId VARCHAR(20) PRIMARY KEY,
  assessmentId VARCHAR(20) DEFAULT '',
  title VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  difficulty VARCHAR(20) DEFAULT 'Easy',
  language JSON DEFAULT (JSON_ARRAY()),
  testCases JSON DEFAULT (JSON_ARRAY()),
  module VARCHAR(50) DEFAULT 'Module 1',
  moduleId VARCHAR(20) DEFAULT '',
  marks INT DEFAULT 10,
  FOREIGN KEY (assessmentId) REFERENCES assessments(assessmentId),
  FOREIGN KEY (moduleId) REFERENCES modules(moduleId)
);

-- 15. ASSESSMENT SETTINGS TABLE
CREATE TABLE IF NOT EXISTS assessment_settings (
  assessmentId VARCHAR(20) PRIMARY KEY,
  shuffleQuestions BOOLEAN DEFAULT FALSE,
  showResults BOOLEAN DEFAULT TRUE,
  allowTabSwitch BOOLEAN DEFAULT FALSE,
  maxAttempts INT DEFAULT 1,
  passingScore INT DEFAULT 40,
  autoSubmit BOOLEAN DEFAULT TRUE,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (assessmentId) REFERENCES assessments(assessmentId)
);

-- 16. ASSESSMENT SCHEDULES TABLE
CREATE TABLE IF NOT EXISTS assessment_schedules (
  scheduleId VARCHAR(20) PRIMARY KEY,
  assessmentId VARCHAR(20) NOT NULL,
  scheduledDate DATE NOT NULL,
  startTime VARCHAR(10) NOT NULL,
  endTime VARCHAR(10) NOT NULL,
  batchId VARCHAR(50) DEFAULT '',
  sectionId VARCHAR(50) DEFAULT '',
  departmentId VARCHAR(20) DEFAULT '',
  collegeId VARCHAR(20) DEFAULT '',
  createdBy VARCHAR(20) DEFAULT '',
  status ENUM('scheduled','active','completed','cancelled') DEFAULT 'scheduled',
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (assessmentId) REFERENCES assessments(assessmentId),
  FOREIGN KEY (batchId) REFERENCES batches(batchId),
  FOREIGN KEY (sectionId) REFERENCES sections(sectionId),
  FOREIGN KEY (departmentId) REFERENCES departments(departmentId),
  FOREIGN KEY (collegeId) REFERENCES colleges(collegeId)
);

-- 17. ASSESSMENT SESSIONS TABLE
CREATE TABLE IF NOT EXISTS assessment_sessions (
  sessionId VARCHAR(20) PRIMARY KEY,
  studentId VARCHAR(20) NOT NULL,
  assessmentId VARCHAR(20) NOT NULL,
  startTime DATETIME DEFAULT CURRENT_TIMESTAMP,
  endTime DATETIME NULL,
  status ENUM('started','submitted','expired','abandoned') DEFAULT 'started',
  tabSwitchCount INT DEFAULT 0,
  ipAddress VARCHAR(50) DEFAULT '',
  UNIQUE KEY uk_student_assessment (studentId, assessmentId),
  FOREIGN KEY (studentId) REFERENCES student_profiles(studentId),
  FOREIGN KEY (assessmentId) REFERENCES assessments(assessmentId)
);

-- 18. QUIZ SUBMISSIONS TABLE
CREATE TABLE IF NOT EXISTS quiz_submissions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  studentId VARCHAR(20) NOT NULL,
  assessmentId VARCHAR(20) NOT NULL,
  score FLOAT NOT NULL,
  submittedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (studentId) REFERENCES student_profiles(studentId),
  FOREIGN KEY (assessmentId) REFERENCES assessments(assessmentId)
);

-- 19. CODING SUBMISSIONS TABLE
CREATE TABLE IF NOT EXISTS coding_submissions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  studentId VARCHAR(20) NOT NULL,
  codingQuestionId VARCHAR(20) NOT NULL,
  language VARCHAR(30) NOT NULL,
  code TEXT NOT NULL DEFAULT '',
  passedTestCases INT DEFAULT 0,
  totalTestCases INT DEFAULT 0,
  score FLOAT NOT NULL,
  submittedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (studentId) REFERENCES student_profiles(studentId),
  FOREIGN KEY (codingQuestionId) REFERENCES coding_questions(codingQuestionId)
);

-- 20. QUESTION ATTEMPTS TABLE
CREATE TABLE IF NOT EXISTS question_attempts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  studentId VARCHAR(20) NOT NULL,
  questionId VARCHAR(30) NOT NULL,
  questionType ENUM('quiz','coding') NOT NULL,
  assessmentId VARCHAR(20) DEFAULT '',
  selectedAnswer TEXT DEFAULT '',
  codeSubmitted TEXT NOT NULL DEFAULT '',
  isCorrect BOOLEAN DEFAULT FALSE,
  marksObtained FLOAT DEFAULT 0,
  timeTaken INT DEFAULT 0,
  attemptedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_student_question (studentId, questionId),
  FOREIGN KEY (studentId) REFERENCES student_profiles(studentId),
  FOREIGN KEY (assessmentId) REFERENCES assessments(assessmentId)
);

-- 21. ASSESSMENT RESULTS TABLE
CREATE TABLE IF NOT EXISTS assessment_results (
  resultId VARCHAR(20) PRIMARY KEY,
  studentId VARCHAR(20) NOT NULL,
  assessmentId VARCHAR(20) NOT NULL,
  moduleId VARCHAR(20) DEFAULT '',
  totalScore FLOAT DEFAULT 0,
  maxScore FLOAT DEFAULT 100,
  percentage FLOAT DEFAULT 0,
  grade VARCHAR(5) DEFAULT '',
  status ENUM('pass','fail') DEFAULT 'fail',
  generatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uk_student_assessment (studentId, assessmentId),
  FOREIGN KEY (studentId) REFERENCES student_profiles(studentId),
  FOREIGN KEY (assessmentId) REFERENCES assessments(assessmentId),
  FOREIGN KEY (moduleId) REFERENCES modules(moduleId)
);

-- 22. STUDENT MODULES TABLE (replaces localStorage 'codegate_v2_completed_modules')
CREATE TABLE IF NOT EXISTS student_modules (
  id INT AUTO_INCREMENT PRIMARY KEY,
  studentId VARCHAR(20) NOT NULL,
  moduleId VARCHAR(20) NOT NULL,
  assignedBy VARCHAR(20) DEFAULT '',
  assignedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  status ENUM('assigned','in-progress','completed') DEFAULT 'assigned',
  UNIQUE KEY uk_student_module (studentId, moduleId),
  FOREIGN KEY (studentId) REFERENCES student_profiles(studentId),
  FOREIGN KEY (moduleId) REFERENCES modules(moduleId)
);

-- 23. STUDENT PROGRESS TABLE
CREATE TABLE IF NOT EXISTS student_progress (
  id INT AUTO_INCREMENT PRIMARY KEY,
  studentId VARCHAR(20) NOT NULL,
  moduleId VARCHAR(20) NOT NULL,
  completedTopics INT DEFAULT 0,
  totalTopics INT DEFAULT 0,
  progressPercentage FLOAT DEFAULT 0,
  lastUpdated DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uk_student_module (studentId, moduleId),
  FOREIGN KEY (studentId) REFERENCES student_profiles(studentId),
  FOREIGN KEY (moduleId) REFERENCES modules(moduleId)
);

-- 24. EVALUATIONS TABLE
CREATE TABLE IF NOT EXISTS evaluations (
  evaluationId VARCHAR(20) PRIMARY KEY,
  studentId VARCHAR(20) NOT NULL,
  assessmentId VARCHAR(20) NOT NULL,
  quizMarks FLOAT DEFAULT 0,
  codingMarks FLOAT DEFAULT 0,
  totalMarks FLOAT DEFAULT 0,
  maxMarks FLOAT DEFAULT 100,
  remarks TEXT DEFAULT '',
  evaluatedBy VARCHAR(30) DEFAULT 'system',
  evaluatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uk_student_assessment (studentId, assessmentId),
  FOREIGN KEY (studentId) REFERENCES student_profiles(studentId),
  FOREIGN KEY (assessmentId) REFERENCES assessments(assessmentId)
);

-- 25. STUDENT ATTENDANCE TABLE
CREATE TABLE IF NOT EXISTS student_attendance (
  id INT AUTO_INCREMENT PRIMARY KEY,
  studentId VARCHAR(20) NOT NULL,
  assessmentId VARCHAR(20) NOT NULL,
  date DATETIME DEFAULT CURRENT_TIMESTAMP,
  status ENUM('present','absent') DEFAULT 'present',
  loginTime DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (studentId) REFERENCES student_profiles(studentId),
  FOREIGN KEY (assessmentId) REFERENCES assessments(assessmentId)
);

-- 26. EXAM STRUCTURE TABLE
CREATE TABLE IF NOT EXISTS exam_structure (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category VARCHAR(50) NOT NULL,
  moduleId VARCHAR(50) NOT NULL,
  moduleTitle VARCHAR(150) NOT NULL,
  moduleIcon VARCHAR(10) DEFAULT '',
  subModuleId VARCHAR(50) NOT NULL,
  subModuleTitle VARCHAR(150) NOT NULL,
  groupId VARCHAR(50) NOT NULL,
  groupTitle VARCHAR(100) DEFAULT '',
  questionCount INT DEFAULT 10,
  displayOrder INT DEFAULT 0,
  type ENUM('mcq','coding') DEFAULT 'mcq'
);

-- 27. ENTRY ASSESSMENTS TABLE
CREATE TABLE IF NOT EXISTS entry_assessments (
  entryAssessmentId VARCHAR(20) PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  duration INT DEFAULT 60,
  totalMarks INT DEFAULT 100,
  passingMarks INT DEFAULT 40,
  maxAttempts INT DEFAULT 1,
  instructions TEXT DEFAULT '',
  isActive BOOLEAN DEFAULT FALSE,
  showResults BOOLEAN DEFAULT TRUE,
  createdBy VARCHAR(20) NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (createdBy) REFERENCES users(userId)
);

-- 28. ENTRY ASSESSMENT QUESTIONS TABLE
CREATE TABLE IF NOT EXISTS entry_assessment_questions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  entryAssessmentId VARCHAR(20) NOT NULL,
  questionNo INT NOT NULL,
  questionType ENUM('mcq','analyze','coding') DEFAULT 'mcq',
  question TEXT NOT NULL,
  codeSnippet TEXT DEFAULT '',
  language VARCHAR(50) DEFAULT '',
  optionA VARCHAR(500) NOT NULL,
  optionB VARCHAR(500) NOT NULL,
  optionC VARCHAR(500) NOT NULL,
  optionD VARCHAR(500) NOT NULL,
  correctAnswer ENUM('A','B','C','D') NOT NULL,
  marks FLOAT DEFAULT 1,
  negativeMark FLOAT DEFAULT 0,
  difficulty ENUM('Easy','Medium','Hard') DEFAULT 'Medium',
  explanation TEXT DEFAULT '',
  isEnabled BOOLEAN DEFAULT TRUE,
  INDEX idx_entry_assessment (entryAssessmentId),
  FOREIGN KEY (entryAssessmentId) REFERENCES entry_assessments(entryAssessmentId)
);

-- 29. ENTRY ASSESSMENT ANSWERS TABLE
CREATE TABLE IF NOT EXISTS entry_assessment_answers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  studentId VARCHAR(20) NOT NULL,
  entryAssessmentId VARCHAR(20) NOT NULL,
  questionId INT NOT NULL,
  selectedAnswer VARCHAR(5) DEFAULT '',
  codingAnswer TEXT DEFAULT '',
  isCorrect BOOLEAN DEFAULT FALSE,
  marksObtained FLOAT DEFAULT 0,
  attemptNumber INT DEFAULT 1,
  INDEX idx_student_attempt (studentId, entryAssessmentId, attemptNumber),
  FOREIGN KEY (studentId) REFERENCES student_profiles(studentId),
  FOREIGN KEY (entryAssessmentId) REFERENCES entry_assessments(entryAssessmentId),
  FOREIGN KEY (questionId) REFERENCES entry_assessment_questions(id)
);

-- 30. ENTRY ASSESSMENT RESULTS TABLE
CREATE TABLE IF NOT EXISTS entry_assessment_results (
  resultId VARCHAR(20) PRIMARY KEY,
  studentId VARCHAR(20) NOT NULL,
  entryAssessmentId VARCHAR(20) NOT NULL,
  totalScore FLOAT DEFAULT 0,
  maxScore FLOAT DEFAULT 100,
  percentage FLOAT DEFAULT 0,
  isPassed BOOLEAN DEFAULT FALSE,
  attemptNumber INT DEFAULT 1,
  submittedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_student_entry (studentId, entryAssessmentId),
  FOREIGN KEY (studentId) REFERENCES student_profiles(studentId),
  FOREIGN KEY (entryAssessmentId) REFERENCES entry_assessments(entryAssessmentId)
);

-- 31. PERFORMANCES TABLE
CREATE TABLE IF NOT EXISTS performances (
  studentId VARCHAR(20) PRIMARY KEY,
  quizzesCompleted INT DEFAULT 0,
  codingCompleted INT DEFAULT 0,
  averageScore FLOAT DEFAULT 0,
  level VARCHAR(30) DEFAULT 'Beginner',
  `rank` INT DEFAULT 0,
  FOREIGN KEY (studentId) REFERENCES student_profiles(studentId)
);

-- 32. CERTIFICATES TABLE
CREATE TABLE IF NOT EXISTS certificates (
  certificateId VARCHAR(20) PRIMARY KEY,
  studentId VARCHAR(20) NOT NULL,
  certificateName VARCHAR(100) NOT NULL,
  issueDate DATETIME DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(20) DEFAULT 'issued',
  FOREIGN KEY (studentId) REFERENCES student_profiles(studentId)
);

-- 33. NOTIFICATIONS TABLE
CREATE TABLE IF NOT EXISTS notifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId VARCHAR(20) NOT NULL,
  title VARCHAR(150) NOT NULL,
  message TEXT NOT NULL,
  isRead BOOLEAN DEFAULT FALSE,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(userId)
);

-- 34. LEADERBOARDS TABLE
CREATE TABLE IF NOT EXISTS leaderboards (
  studentId VARCHAR(20) PRIMARY KEY,
  points INT DEFAULT 0,
  `rank` INT DEFAULT 0,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (studentId) REFERENCES student_profiles(studentId)
);

-- 35. ANALYTICS TABLE
CREATE TABLE IF NOT EXISTS analytics (
  id INT AUTO_INCREMENT PRIMARY KEY,
  totalStudents INT DEFAULT 0,
  totalTrainers INT DEFAULT 0,
  totalAssessments INT DEFAULT 0,
  completedAssessments INT DEFAULT 0,
  generatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 36. LOGIN HISTORY TABLE
CREATE TABLE IF NOT EXISTS login_history (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId VARCHAR(20) NOT NULL,
  loginTime DATETIME DEFAULT CURRENT_TIMESTAMP,
  pointsAwarded INT DEFAULT 0,
  FOREIGN KEY (userId) REFERENCES users(userId)
);

-- 37. ACTIVITY LOGS TABLE
CREATE TABLE IF NOT EXISTS activity_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId VARCHAR(20) NOT NULL,
  role VARCHAR(20) NULL,
  action VARCHAR(50) NOT NULL,
  details TEXT NULL,
  `timestamp` DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(userId)
);

-- 38. SECURITY VIOLATIONS TABLE
CREATE TABLE IF NOT EXISTS security_violations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  studentId VARCHAR(20) NOT NULL,
  assessmentId VARCHAR(20) NULL,
  type VARCHAR(50) NOT NULL,
  count INT DEFAULT 1,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (studentId) REFERENCES student_profiles(studentId),
  FOREIGN KEY (assessmentId) REFERENCES assessments(assessmentId)
);

-- ============================================================
-- SEED DATA: Default Admin User
-- ============================================================
INSERT INTO users (userId, role, name, email, password, status)
VALUES ('USR001', 'admin', 'Admin', 'admin@codegate.edu', 'admin123', 'active')
ON DUPLICATE KEY UPDATE name = name;

-- ============================================================
-- SEED DATA: Default HOD
-- ============================================================
INSERT INTO users (userId, role, name, email, password, status)
VALUES ('USR100', 'hod', 'HOD CSE', 'hod.cse@codegate.edu', 'hod123', 'active')
ON DUPLICATE KEY UPDATE name = name;

-- ============================================================
-- SEED DATA: Default Staff
-- ============================================================
INSERT INTO users (userId, role, name, email, password, status)
VALUES ('USR200', 'trainer', 'Staff', 'staff@codegate.edu', 'staff123', 'active')
ON DUPLICATE KEY UPDATE name = name;

-- ============================================================
-- SEED DATA: Sample Students (STU01 - STU10)
-- ============================================================
INSERT INTO users (userId, role, name, email, password, status) VALUES
('USR301', 'student', 'Aarav Sharma',    'aarav.sharma@codegate.edu',   'password123', 'active'),
('USR302', 'student', 'Priya Nair',      'priya.nair@codegate.edu',     'password123', 'active'),
('USR303', 'student', 'Rohan Gupta',     'rohan.gupta@codegate.edu',    'password123', 'active'),
('USR304', 'student', 'Sneha Patel',     'sneha.patel@codegate.edu',    'password123', 'active'),
('USR305', 'student', 'Arjun Reddy',     'arjun.reddy@codegate.edu',    'password123', 'active'),
('USR306', 'student', 'Kavya Singh',     'kavya.singh@codegate.edu',    'password123', 'active'),
('USR307', 'student', 'Vikram update my content Das',      'vikram.das@codegate.edu',     'password123', 'active'),
('USR308', 'student', 'Ananya Iyer',     'ananya.iyer@codegate.edu',    'password123', 'active'),
('USR309', 'student', 'Karthik Menon',   'karthik.menon@codegate.edu',  'password123', 'active'),
('USR310', 'student', 'Divya Joshi',     'divya.joshi@codegate.edu',    'password123', 'active')
ON DUPLICATE KEY UPDATE name = name;
