require('dotenv').config();
const sequelize = require('./config/db');

// Import all models
const User              = require('./models/User');
const { StudentProfile, TrainerProfile, HodProfile, AdminProfile } = require('./models/Profile');
const College           = require('./models/College');
const Department        = require('./models/Department');
const Batch             = require('./models/Batch');
const Section           = require('./models/Section');
const Semester          = require('./models/Semester');
const Module            = require('./models/Module');
const StudentModule     = require('./models/StudentModule');
const StudentProgress   = require('./models/StudentProgress');
const StudentAttendance = require('./models/StudentAttendance');
const Assessment        = require('./models/Assessment');
const AssessmentSchedule = require('./models/AssessmentSchedule');
const AssessmentSetting  = require('./models/AssessmentSetting');
const AssessmentSession  = require('./models/AssessmentSession');
const AssessmentResult   = require('./models/AssessmentResult');
const { QuizQuestion, CodingQuestion } = require('./models/Question');
const { QuizSubmission, CodingSubmission } = require('./models/Submission');
const QuestionAttempt   = require('./models/QuestionAttempt');
const Evaluation        = require('./models/Evaluation');
const { LoginHistory, ActivityLog, SecurityViolation } = require('./models/Log');
const { Performance, Certificate, Notification, Leaderboard, Analytics } = require('./models/Metric');
const EntryAssessment         = require('./models/EntryAssessment');
const EntryAssessmentQuestion = require('./models/EntryAssessmentQuestion');

const DEPARTMENT_NAMES = [
  "Computer Science & Engineering",
  "Information Technology",
  "Artificial Intelligence & Data Science",
  "Electronics & Communication Engineering",
  "BCA"
];

const firstNames = ["Aarav","Aditi","Vikram","Kavya","Rahul","Priyanka","Sanjay","Meera","Rohan","Sneha",
  "Arjun","Divya","Kartik","Ananya","Varun","Shruti","Siddharth","Neha","Manoj","Deepa",
  "Harish","Shweta","Alok","Riya","Nikhil","Tanu","Pavan","Kriti","Vivek","Pooja",
  "Aakash","Ishani","Raman","Komal","Dev","Swati","Raj","Nisha","Gaurav","Preeti",
  "Rishi","Anjali","Suresh","Ritu","Amit","Kiran","Vijay","Jyoti","Pranav","Megha"];
const lastNames  = ["Sharma","Patel","Singh","Nair","Verma","Rao","Gupta","Krishnan","Das","Reddy",
  "Bose","Joshi","Iyer","Sen","Malhotra","Mishra","Pillai","Balan","Choudhury","Nair",
  "Das","Roy","Prasad","Menon","Jha","Pandey","Saxena","Trivedi","Kapoor","Bhatt",
  "Dubey","Grover","Mehta","Deshmukh","Kulkarni","Joshi","Pillai","Shetty","Rao","Nair",
  "Iyer","Verma"];

async function seed() {
  try {
    console.log('🔌 Connecting to MySQL...');
    await sequelize.authenticate();
    console.log('✅ Connected. Dropping and recreating all tables...\n');

    // Drop all tables and recreate from models
    await sequelize.sync({ force: true });
    console.log('✅ All tables created fresh.\n');

    // ── 1. COLLEGE ────────────────────────────────────────────
    console.log('📦 Creating College...');
    const college = await College.create({
      collegeId: 'CLG001', collegeName: 'ABC Engineering College',
      location: 'Coimbatore', status: 'active'
    });

    // ── 2. DEPARTMENTS ────────────────────────────────────────
    console.log('📦 Creating Departments...');
    const departments = [];
    for (let i = 0; i < DEPARTMENT_NAMES.length; i++) {
      const dept = await Department.create({
        departmentId:   `DEPT${String(i + 1).padStart(3,'0')}`,
        departmentName: DEPARTMENT_NAMES[i],
        collegeId:      college.collegeId,
        status:         'active'
      });
      departments.push(dept);
    }

    // ── 3. BATCHES ────────────────────────────────────────────
    console.log('📦 Creating Batches...');
    const batches = [];
    for (let dept of departments) {
      const b1 = await Batch.create({ batchId: `BAT-${dept.departmentId}-2023`, batchName: `${dept.departmentName} 2023-2027`,
        departmentId: dept.departmentId, collegeId: college.collegeId, academicYear: '2023-2027', status: 'active' });
      const b2 = await Batch.create({ batchId: `BAT-${dept.departmentId}-2024`, batchName: `${dept.departmentName} 2024-2028`,
        departmentId: dept.departmentId, collegeId: college.collegeId, academicYear: '2024-2028', status: 'active' });
      batches.push(b1, b2);
    }

    // ── 4. SECTIONS ───────────────────────────────────────────
    console.log('📦 Creating Sections...');
    const sections = [];
    for (let batch of batches) {
      for (let secName of ['A','B']) {
        const sec = await Section.create({ sectionId: `SEC-${batch.batchId}-${secName}`,
          sectionName: secName, batchId: batch.batchId,
          departmentId: batch.departmentId, collegeId: college.collegeId });
        sections.push(sec);
      }
    }

    // ── 5. SEMESTERS ──────────────────────────────────────────
    console.log('📦 Creating Semesters...');
    const semesters = [];
    for (let dept of departments) {
      const deptBatch = batches.find(b => b.departmentId === dept.departmentId && b.academicYear === '2023-2027');
      if (deptBatch) {
        const sem5 = await Semester.create({ semesterId: `SEM-${deptBatch.batchId}-5`, semesterNumber: 5,
          semesterName: 'Semester 5', batchId: deptBatch.batchId, collegeId: college.collegeId,
          startDate: '2025-12-01', endDate: '2026-05-31', status: 'completed' });
        const sem6 = await Semester.create({ semesterId: `SEM-${deptBatch.batchId}-6`, semesterNumber: 6,
          semesterName: 'Semester 6', batchId: deptBatch.batchId, collegeId: college.collegeId,
          startDate: '2026-06-01', endDate: '2026-11-30', status: 'active' });
        semesters.push(sem5, sem6);
      }
    }

    // ── 6. MODULES ────────────────────────────────────────────
    console.log('📦 Creating Modules...');
    const moduleData = [
      { moduleId: 'MOD001', moduleName: 'Java Fundamentals',           description: 'Core Java concepts including OOP, collections, and exception handling', totalTopics: 8  },
      { moduleId: 'MOD002', moduleName: 'Python Programming',           description: 'Python basics, data structures, and functional programming',            totalTopics: 10 },
      { moduleId: 'MOD003', moduleName: 'Data Structures & Algorithms', description: 'Arrays, linked lists, trees, graphs, sorting and searching algorithms', totalTopics: 12 },
      { moduleId: 'MOD004', moduleName: 'Web Development Basics',       description: 'HTML, CSS, JavaScript fundamentals and DOM manipulation',               totalTopics: 8  },
      { moduleId: 'MOD005', moduleName: 'Database Management Systems',  description: 'SQL, normalization, transactions, and NoSQL basics',                    totalTopics: 6  }
    ];
    const modules = [];
    for (let m of moduleData) {
      const mod = await Module.create({ ...m, departmentId: departments[0].departmentId,
        collegeId: college.collegeId,
        semesterId: semesters.length > 0 ? semesters[semesters.length - 1].semesterId : '',
        createdBy: 'TR001', status: 'active' });
      modules.push(mod);
    }

    // ── 7. ADMIN / HOD / TRAINER ──────────────────────────────
    console.log('📦 Creating Staff accounts...');

    const adminUser = await User.create({ userId: 'USR001', role: 'admin',
      name: 'Admin', email: 'admin@codegate.edu',
      password: 'admin123', phone: '9876543210', collegeId: college.collegeId, status: 'active' });
    await AdminProfile.create({ adminId: 'ADM001', userId: adminUser.userId,
      permissions: ['manageColleges','manageHods','manageTrainers','manageStudents','manageAssessments',
        'viewAnalytics','manageDepartments','manageBatches','manageSections','manageSemesters','manageModules'] });

    const hodUser = await User.create({ userId: 'USR100', role: 'hod',
      name: 'HOD CSE', email: 'hod.cse@codegate.edu',
      password: 'hod123', phone: '9876543211', collegeId: college.collegeId, status: 'active' });
    await HodProfile.create({ hodId: 'HOD001', userId: hodUser.userId,
      department: departments[0].departmentName, departmentId: departments[0].departmentId,
      college: college.collegeName, collegeId: college.collegeId });

    const trainerUser = await User.create({ userId: 'USR200', role: 'trainer',
      name: 'Staff', email: 'staff@codegate.edu',
      password: 'staff123', phone: '9876543212', collegeId: college.collegeId, status: 'active' });
    await TrainerProfile.create({ trainerId: 'TR001', userId: trainerUser.userId,
      college: college.collegeName, collegeId: college.collegeId,
      department: departments[0].departmentName, departmentId: departments[0].departmentId,
      specialization: ['Java','Python','MongoDB'], experience: 5, status: 'active' });

    // ── 8. 50 STUDENTS ────────────────────────────────────────
    console.log('📦 Seeding 50 students...');
    const defaultBatch    = batches.find(b => b.departmentId === departments[0].departmentId && b.academicYear === '2023-2027');
    const defaultSemester = semesters.find(s => s.batchId === (defaultBatch ? defaultBatch.batchId : '') && s.semesterNumber === 6);

    const firstTenStudents = [
      { name: "Aarav Sharma", email: "aarav.sharma@codegate.edu" },
      { name: "Priya Nair", email: "priya.nair@codegate.edu" },
      { name: "Rohan Gupta", email: "rohan.gupta@codegate.edu" },
      { name: "Sneha Patel", email: "sneha.patel@codegate.edu" },
      { name: "Arjun Reddy", email: "arjun.reddy@codegate.edu" },
      { name: "Kavya Singh", email: "kavya.singh@codegate.edu" },
      { name: "Vikram update my content Das", email: "vikram.das@codegate.edu" },
      { name: "Ananya Iyer", email: "ananya.iyer@codegate.edu" },
      { name: "Karthik Menon", email: "karthik.menon@codegate.edu" },
      { name: "Divya Joshi", email: "divya.joshi@codegate.edu" }
    ];

    for (let i = 1; i <= 50; i++) {
      const fIdx   = (i - 1) % firstNames.length;
      const lIdx   = (i - 1) % lastNames.length;
      const deptIdx = (i - 1) % DEPARTMENT_NAMES.length;
      
      let name, email;
      if (i <= 10) {
        name = firstTenStudents[i - 1].name;
        email = firstTenStudents[i - 1].email;
      } else {
        name = `${firstNames[fIdx]} ${lastNames[lIdx]}`;
        email = `${firstNames[fIdx].toLowerCase()}.${lastNames[lIdx].toLowerCase()}${i}@codegate.edu`;
      }
      
      const userId = `USR${300 + i}`;
      const stuId  = `STU${i < 10 ? '0' + i : i}`;

      const isRegistered = i <= 10;
      const deptObj      = departments[deptIdx];
      const studentBatch = batches.find(b => b.departmentId === deptObj.departmentId && b.academicYear === '2023-2027');
      const studentSection = sections.find(s => s.batchId === (studentBatch ? studentBatch.batchId : '') && s.sectionName === (i % 2 === 0 ? 'B' : 'A'));
      const studentSemester = semesters.find(s => s.batchId === (studentBatch ? studentBatch.batchId : '') && s.semesterNumber === 6);

      await User.create({ userId, role: 'student', name, email,
        password: isRegistered ? 'password123' : 'waiting_registration',
        phone: `98765432${10 + i}`, collegeId: college.collegeId,
        status: isRegistered ? 'active' : 'inactive' });

      let points = 0, completedAssessments = 0, level = 'Beginner';
      if (isRegistered) {
        points = 40 + (i * 15) % 120;
        completedAssessments = i % 2 === 0 ? 2 : 0;
        if      (points >= 250) level = 'AI Architect';
        else if (points >= 180) level = 'Expert';
        else if (points >= 100) level = 'Specialist';
        else if (points >= 50)  level = 'Apprentice';
      }

      await StudentProfile.create({ studentId: stuId, userId,
        registerNo: `22BCA${i < 10 ? '00' + i : '0' + i}`,
        department: DEPARTMENT_NAMES[deptIdx], departmentId: deptObj.departmentId,
        year: '3', semester: '6', semesterId: studentSemester ? studentSemester.semesterId : '',
        college: college.collegeName, collegeId: college.collegeId,
        batchId: studentBatch ? studentBatch.batchId : '',
        sectionId: studentSection ? studentSection.sectionId : '',
        profileImage: '', level, points, completedAssessments });

      if (isRegistered) {
        await Leaderboard.create({ studentId: stuId, points, rank: i, updatedAt: new Date() });
        await Performance.create({ studentId: stuId,
          quizzesCompleted: completedAssessments > 0 ? 1 : 0,
          codingCompleted:  completedAssessments > 1 ? 1 : 0,
          averageScore: completedAssessments > 0 ? 80 + (i % 20) : 0, level, rank: i });
        await LoginHistory.create({ userId, loginTime: new Date(Date.now() - 3600000), pointsAwarded: 20 });

        for (let mod of modules) {
          await StudentModule.create({ studentId: stuId, moduleId: mod.moduleId,
            assignedBy: 'TR001', status: completedAssessments > 0 ? 'in-progress' : 'assigned' });
        }

        if (completedAssessments > 0 && points > 140) {
          await Certificate.create({ certificateId: `CERT${i < 10 ? '0' + i : i}`,
            studentId: stuId, certificateName: 'Assessment Completion', issueDate: new Date(), status: 'issued' });
        }
      }
    }

    // ── 9. ASSESSMENTS ────────────────────────────────────────
    console.log('📦 Creating Assessments...');
    const assQuiz = await Assessment.create({ assessmentId: 'ASM001', title: 'Java Fundamentals Quiz', type: 'Quiz',
      duration: 30, totalMarks: 100, createdBy: 'TR001', moduleId: 'MOD001',
      collegeId: college.collegeId, departmentId: departments[0].departmentId, status: 'active' });
    const assCoding = await Assessment.create({ assessmentId: 'ASM002', title: 'Reverse String Challenge', type: 'Coding',
      duration: 30, totalMarks: 100, createdBy: 'TR001', moduleId: 'MOD001',
      collegeId: college.collegeId, departmentId: departments[0].departmentId, status: 'active' });

    await AssessmentSetting.create({ assessmentId: 'ASM001', shuffleQuestions: true, showResults: true, allowTabSwitch: false, maxAttempts: 1, passingScore: 40, autoSubmit: true });
    await AssessmentSetting.create({ assessmentId: 'ASM002', shuffleQuestions: false, showResults: true, allowTabSwitch: false, maxAttempts: 1, passingScore: 40, autoSubmit: true });

    const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];
    await AssessmentSchedule.create({ scheduleId: 'SCH001', assessmentId: 'ASM001', scheduledDate: tomorrowStr,
      startTime: '10:00', endTime: '10:30', batchId: defaultBatch ? defaultBatch.batchId : '',
      departmentId: departments[0].departmentId, collegeId: college.collegeId, createdBy: 'TR001', status: 'scheduled' });
    await AssessmentSchedule.create({ scheduleId: 'SCH002', assessmentId: 'ASM002', scheduledDate: tomorrowStr,
      startTime: '11:00', endTime: '11:30', batchId: defaultBatch ? defaultBatch.batchId : '',
      departmentId: departments[0].departmentId, collegeId: college.collegeId, createdBy: 'TR001', status: 'scheduled' });

    // ── 10. QUESTIONS ─────────────────────────────────────────
    console.log('📦 Creating Questions...');
    await QuizQuestion.create({ assessmentId: 'ASM001', questionNo: 1, question: 'What is Java?',
      options: ['Language','Database','Browser','OS'], answer: 'Language', module: 'Module 1', moduleId: 'MOD001' });
    await QuizQuestion.create({ assessmentId: 'ASM001', questionNo: 2,
      question: 'Which component is used to compile, debug and execute the Java programs?',
      options: ['JRE','JIT','JDK','JVM'], answer: 'JDK', module: 'Module 1', moduleId: 'MOD001' });
    await QuizQuestion.create({ assessmentId: 'ASM001', questionNo: 3, question: 'Which of these is not a feature of Java?',
      options: ['Dynamic','Architecture Neutral','Use of pointers','Object-oriented'], answer: 'Use of pointers', module: 'Module 1', moduleId: 'MOD001' });

    await CodingQuestion.create({ codingQuestionId: 'CQ001', assessmentId: 'ASM002',
      title: 'Reverse String', description: "Write a program that takes a string input and returns its reverse. Example: 'hello' -> 'olleh'.",
      difficulty: 'Easy', language: ['Java','Python','JavaScript'],
      testCases: [{ input: 'hello', output: 'olleh' },{ input: 'world', output: 'dlrow' }],
      module: 'Module 1', moduleId: 'MOD001' });

    // ── 11. MOCK SUBMISSIONS & RESULTS ────────────────────────
    console.log('📦 Creating mock submissions...');
    await QuizSubmission.create({ studentId: 'STU02', assessmentId: 'ASM001', score: 100, submittedAt: new Date() });
    await CodingSubmission.create({ studentId: 'STU02', codingQuestionId: 'CQ001', language: 'JavaScript',
      code: "function reverse(s) { return s.split('').reverse().join(''); }",
      passedTestCases: 2, totalTestCases: 2, score: 100, submittedAt: new Date() });

    await Evaluation.create({ evaluationId: 'EVL001', studentId: 'STU02', assessmentId: 'ASM001', quizMarks: 100, totalMarks: 100, maxMarks: 100, evaluatedBy: 'system' });
    await Evaluation.create({ evaluationId: 'EVL002', studentId: 'STU02', assessmentId: 'ASM002', codingMarks: 100, totalMarks: 100, maxMarks: 100, evaluatedBy: 'system' });

    await AssessmentResult.create({ resultId: 'RES001', studentId: 'STU02', assessmentId: 'ASM001', moduleId: 'MOD001', totalScore: 100, maxScore: 100, percentage: 100, grade: 'A', status: 'pass' });
    await AssessmentResult.create({ resultId: 'RES002', studentId: 'STU02', assessmentId: 'ASM002', moduleId: 'MOD001', totalScore: 100, maxScore: 100, percentage: 100, grade: 'A', status: 'pass' });

    // ── 12. ACTIVITY LOGS & ANALYTICS ────────────────────────
    console.log('📦 Creating activity logs...');
    await ActivityLog.create({ userId: 'USR001', role: 'admin', action: 'DATABASE_INITIALIZATION',
      details: 'MySQL database seeded successfully with all colleges, departments, batches, users, assessments and questions.' });
    await Analytics.create({ totalStudents: 50, totalTrainers: 1, totalAssessments: 2, completedAssessments: 2, generatedAt: new Date() });

    // ── 13. ENTRY ASSESSMENTS ─────────────────────────────────
    console.log('📦 Creating Entry Assessments...');

    // Entry Assessment 1: CS Fundamentals (60 min, 50 marks)
    const ea1 = await EntryAssessment.create({
      entryAssessmentId: 'EA1001',
      title: 'Computer Science Fundamentals - Entry Test',
      duration: 60,
      totalMarks: 50,
      passingMarks: 20,
      maxAttempts: 2,
      instructions: 'This entry assessment covers core CS concepts including programming basics, code analysis, and coding logic. You have 60 minutes to complete all questions. Negative marking applies for incorrect MCQ answers.',
      isActive: false,
      showResults: true,
      createdBy: 'TR001'
    });

    // EA1 - MCQ Questions
    await EntryAssessmentQuestion.create({
      entryAssessmentId: 'EA1001', questionNo: 1, questionType: 'mcq',
      question: 'Which of the following is NOT a valid variable declaration in Java?',
      optionA: 'int x = 10;', optionB: 'double y = 3.14;', optionC: 'string z = "hello";', optionD: 'boolean flag = true;',
      correctAnswer: 'C', marks: 2, negativeMark: 0.5, difficulty: 'Easy', language: 'Java',
      explanation: 'In Java, strings are declared with capital S: "String" not "string". Java is case-sensitive.'
    });
    await EntryAssessmentQuestion.create({
      entryAssessmentId: 'EA1001', questionNo: 2, questionType: 'mcq',
      question: 'What is the time complexity of binary search?',
      optionA: 'O(n)', optionB: 'O(n log n)', optionC: 'O(log n)', optionD: 'O(1)',
      correctAnswer: 'C', marks: 2, negativeMark: 0.5, difficulty: 'Medium', language: 'DSA',
      explanation: 'Binary search halves the search space each step, giving O(log n) time complexity.'
    });
    await EntryAssessmentQuestion.create({
      entryAssessmentId: 'EA1001', questionNo: 3, questionType: 'mcq',
      question: 'Which data structure uses FIFO (First In First Out) principle?',
      optionA: 'Stack', optionB: 'Queue', optionC: 'Tree', optionD: 'Graph',
      correctAnswer: 'B', marks: 2, negativeMark: 0.5, difficulty: 'Easy', language: 'DSA',
      explanation: 'Queue follows FIFO - the first element added is the first one removed.'
    });
    await EntryAssessmentQuestion.create({
      entryAssessmentId: 'EA1001', questionNo: 4, questionType: 'mcq',
      question: 'What does the "final" keyword do in Java?',
      optionA: 'Makes a variable unchangeable', optionB: 'Makes a class inheritable', optionC: 'Makes a method overridable', optionD: 'Makes a package importable',
      correctAnswer: 'A', marks: 2, negativeMark: 0.5, difficulty: 'Medium', language: 'Java',
      explanation: 'The "final" keyword makes a variable constant (cannot be reassigned after initialization).'
    });
    await EntryAssessmentQuestion.create({
      entryAssessmentId: 'EA1001', questionNo: 5, questionType: 'mcq',
      question: 'Which SQL command is used to remove a table from a database?',
      optionA: 'DELETE', optionB: 'REMOVE', optionC: 'DROP', optionD: 'TRUNCATE',
      correctAnswer: 'C', marks: 2, negativeMark: 0.5, difficulty: 'Easy', language: 'SQL',
      explanation: 'DROP TABLE removes the entire table structure and data from the database.'
    });

    // EA1 - Analyze Questions (predict output)
    await EntryAssessmentQuestion.create({
      entryAssessmentId: 'EA1001', questionNo: 6, questionType: 'analyze',
      question: 'What will be the output of the following code?',
      codeSnippet: 'public class Main {\n    public static void main(String[] args) {\n        int x = 5;\n        int y = x++ + ++x;\n        System.out.println(y);\n    }\n}',
      language: 'Java',
      optionA: '10', optionB: '11', optionC: '12', optionD: '13',
      correctAnswer: 'C', marks: 3, negativeMark: 0.75, difficulty: 'Medium',
      explanation: 'x++ returns 5 then increments to 6. ++x increments to 7 then returns 7. So 5 + 7 = 12.'
    });
    await EntryAssessmentQuestion.create({
      entryAssessmentId: 'EA1001', questionNo: 7, questionType: 'analyze',
      question: 'What will be the output of this Python code?',
      codeSnippet: 'x = [1, 2, 3, 4, 5]\nprint(x[1:4])',
      language: 'Python',
      optionA: '[1, 2, 3, 4]', optionB: '[2, 3, 4]', optionC: '[2, 3, 4, 5]', optionD: '[1, 2, 3]',
      correctAnswer: 'B', marks: 3, negativeMark: 0.75, difficulty: 'Easy',
      explanation: 'Python slicing x[1:4] starts at index 1 (inclusive) and ends at index 4 (exclusive), giving [2, 3, 4].'
    });
    await EntryAssessmentQuestion.create({
      entryAssessmentId: 'EA1001', questionNo: 8, questionType: 'analyze',
      question: 'What is the output of this JavaScript code?',
      codeSnippet: 'console.log(typeof null);',
      language: 'JavaScript',
      optionA: '"null"', optionB: '"undefined"', optionC: '"object"', optionD: '"boolean"',
      correctAnswer: 'C', marks: 3, negativeMark: 0.75, difficulty: 'Medium',
      explanation: 'This is a well-known JavaScript bug. typeof null returns "object" due to a legacy implementation bug.'
    });

    // EA1 - Coding Questions
    await EntryAssessmentQuestion.create({
      entryAssessmentId: 'EA1001', questionNo: 9, questionType: 'coding',
      question: 'Write a function that takes an array of integers and returns the sum of all even numbers in the array.',
      codeSnippet: JSON.stringify({
        testCases: [
          { input: '[1, 2, 3, 4, 5, 6]', expectedOutput: '12' },
          { input: '[10, 15, 20, 25]', expectedOutput: '30' },
          { input: '[1, 3, 5, 7]', expectedOutput: '0' }
        ]
      }),
      language: 'Java',
      optionA: 'N/A', optionB: 'N/A', optionC: 'N/A', optionD: 'N/A',
      correctAnswer: 'A', marks: 6, negativeMark: 0, difficulty: 'Easy',
      explanation: 'Filter the array for even numbers and sum them. Example: [1,2,3,4,5,6] -> 2+4+6 = 12'
    });
    await EntryAssessmentQuestion.create({
      entryAssessmentId: 'EA1001', questionNo: 10, questionType: 'coding',
      question: 'Write a function that checks if a given string is a palindrome (reads the same forwards and backwards). Return true if it is, false otherwise.',
      codeSnippet: JSON.stringify({
        testCases: [
          { input: '"racecar"', expectedOutput: 'true' },
          { input: '"hello"', expectedOutput: 'false' },
          { input: '"madam"', expectedOutput: 'true' }
        ]
      }),
      language: 'Java',
      optionA: 'N/A', optionB: 'N/A', optionC: 'N/A', optionD: 'N/A',
      correctAnswer: 'A', marks: 6, negativeMark: 0, difficulty: 'Medium',
      explanation: 'Compare the string with its reverse. "racecar" reversed is "racecar" -> true.'
    });

    // Entry Assessment 2: Programming Aptitude (45 min, 40 marks)
    const ea2 = await EntryAssessment.create({
      entryAssessmentId: 'EA1002',
      title: 'Programming Aptitude - Entry Test',
      duration: 45,
      totalMarks: 40,
      passingMarks: 16,
      maxAttempts: 2,
      instructions: 'Test your programming aptitude with MCQs, code analysis, and coding problems. Duration: 45 minutes.',
      isActive: false,
      showResults: true,
      createdBy: 'TR001'
    });

    // EA2 - MCQ Questions
    await EntryAssessmentQuestion.create({
      entryAssessmentId: 'EA1002', questionNo: 1, questionType: 'mcq',
      question: 'What is the default value of an int variable in Java?',
      optionA: 'null', optionB: '0', optionC: '1', optionD: 'undefined',
      correctAnswer: 'B', marks: 2, negativeMark: 0.5, difficulty: 'Easy', language: 'Java',
      explanation: 'Instance variables in Java get default values: int defaults to 0.'
    });
    await EntryAssessmentQuestion.create({
      entryAssessmentId: 'EA1002', questionNo: 2, questionType: 'mcq',
      question: 'Which of the following is a mutable data structure in Python?',
      optionA: 'Tuple', optionB: 'String', optionC: 'List', optionD: 'Frozen Set',
      correctAnswer: 'C', marks: 2, negativeMark: 0.5, difficulty: 'Easy', language: 'Python',
      explanation: 'Lists are mutable - you can add, remove, and modify elements after creation.'
    });
    await EntryAssessmentQuestion.create({
      entryAssessmentId: 'EA1002', questionNo: 3, questionType: 'mcq',
      question: 'What is the space complexity of a recursive Fibonacci function without memoization?',
      optionA: 'O(1)', optionB: 'O(n)', optionC: 'O(2^n)', optionD: 'O(n^2)',
      correctAnswer: 'B', marks: 2, negativeMark: 0.5, difficulty: 'Medium', language: 'DSA',
      explanation: 'The recursion depth is n, and each call uses O(1) stack space, giving O(n) space complexity.'
    });
    await EntryAssessmentQuestion.create({
      entryAssessmentId: 'EA1002', questionNo: 4, questionType: 'mcq',
      question: 'Which OOP principle allows a class to have multiple methods with the same name but different parameters?',
      optionA: 'Inheritance', optionB: 'Encapsulation', optionC: 'Polymorphism', optionD: 'Abstraction',
      correctAnswer: 'C', marks: 2, negativeMark: 0.5, difficulty: 'Medium', language: 'OOP',
      explanation: 'Polymorphism allows methods to have different implementations based on their parameters.'
    });

    // EA2 - Analyze Questions
    await EntryAssessmentQuestion.create({
      entryAssessmentId: 'EA1002', questionNo: 5, questionType: 'analyze',
      question: 'What will be the output of this code?',
      codeSnippet: 'def func(n):\n    if n <= 1:\n        return n\n    return func(n-1) + func(n-2)\n\nprint(func(5))',
      language: 'Python',
      optionA: '3', optionB: '5', optionC: '8', optionD: '13',
      correctAnswer: 'B', marks: 3, negativeMark: 0.75, difficulty: 'Medium',
      explanation: 'This is the Fibonacci sequence. func(5) = func(4) + func(3) = 3 + 2 = 5.'
    });
    await EntryAssessmentQuestion.create({
      entryAssessmentId: 'EA1002', questionNo: 6, questionType: 'analyze',
      question: 'What does this code print?',
      codeSnippet: 'String s = "Hello";\ns = s + " World";\ns = s.substring(0, 5);\nSystem.out.println(s);',
      language: 'Java',
      optionA: '"Hello"', optionB: '" World"', optionC: '"Hello World"', optionD: '"Hello "',
      correctAnswer: 'A', marks: 3, negativeMark: 0.75, difficulty: 'Easy',
      explanation: 'substring(0,5) extracts characters from index 0 to 4, giving "Hello".'
    });
    await EntryAssessmentQuestion.create({
      entryAssessmentId: 'EA1002', questionNo: 7, questionType: 'analyze',
      question: 'What will be the output?',
      codeSnippet: 'let arr = [1, 2, 3, 4, 5];\nlet result = arr.filter(x => x % 2 === 0).map(x => x * x);\nconsole.log(result);',
      language: 'JavaScript',
      optionA: '[1, 4, 9, 16, 25]', optionB: '[4, 16]', optionC: '[2, 4]', optionD: '[16, 4]',
      correctAnswer: 'B', marks: 3, negativeMark: 0.75, difficulty: 'Medium',
      explanation: 'filter keeps [2, 4] (even numbers), then map squares them to [4, 16].'
    });

    // EA2 - Coding Questions
    await EntryAssessmentQuestion.create({
      entryAssessmentId: 'EA1002', questionNo: 8, questionType: 'coding',
      question: 'Write a function that takes a string and returns the count of each character. Return the result as a string in the format "char:count" pairs separated by commas.',
      codeSnippet: JSON.stringify({
        testCases: [
          { input: '"aab"', expectedOutput: '"a:2,b:1"' },
          { input: '"hello"', expectedOutput: '"h:1,e:1,l:2,o:1"' }
        ]
      }),
      language: 'Java',
      optionA: 'N/A', optionB: 'N/A', optionC: 'N/A', optionD: 'N/A',
      correctAnswer: 'A', marks: 4, negativeMark: 0, difficulty: 'Medium',
      explanation: 'Count occurrences of each character using a HashMap or array, then format as string.'
    });
    await EntryAssessmentQuestion.create({
      entryAssessmentId: 'EA1002', questionNo: 9, questionType: 'coding',
      question: 'Write a function that reverses the words in a sentence (not the characters). Example: "Hello World" should become "World Hello".',
      codeSnippet: JSON.stringify({
        testCases: [
          { input: '"Hello World"', expectedOutput: '"World Hello"' },
          { input: '"I love coding"', expectedOutput: '"coding love I"' }
        ]
      }),
      language: 'Python',
      optionA: 'N/A', optionB: 'N/A', optionC: 'N/A', optionD: 'N/A',
      correctAnswer: 'A', marks: 4, negativeMark: 0, difficulty: 'Easy',
      explanation: 'Split the string by spaces, reverse the array of words, and join back with spaces.'
    });
    await EntryAssessmentQuestion.create({
      entryAssessmentId: 'EA1002', questionNo: 10, questionType: 'coding',
      question: 'Write a function that finds the second largest number in an array of integers. Assume the array has at least 2 distinct elements.',
      codeSnippet: JSON.stringify({
        testCases: [
          { input: '[5, 1, 4, 3, 2]', expectedOutput: '4' },
          { input: '[10, 20, 5, 15]', expectedOutput: '15' }
        ]
      }),
      language: 'Java',
      optionA: 'N/A', optionB: 'N/A', optionC: 'N/A', optionD: 'N/A',
      correctAnswer: 'A', marks: 4, negativeMark: 0, difficulty: 'Medium',
      explanation: 'Sort the array or track the two largest values. Second largest in [5,1,4,3,2] is 4.'
    });

    // Activate EA1 for testing
    await ea1.update({ isActive: true });

    console.log('\n✅ MySQL database seeded successfully!');
    console.log(`   • 1 College, ${departments.length} Departments, ${batches.length} Batches`);
    console.log(`   • ${sections.length} Sections, ${semesters.length} Semesters, ${modules.length} Modules`);
    console.log(`   • 1 Admin, 1 HOD, 1 Trainer, 50 Students`);
    console.log(`   • 2 Assessments, 3 Quiz Questions, 1 Coding Question`);
    console.log(`   • 2 Assessment Schedules, 2 Assessment Settings`);
    console.log(`   • 2 Entry Assessments, 20 Entry Assessment Questions`);
    console.log('\n🔑 Test Credentials:');
    console.log('   Student : aarav.sharma@codegate.edu  / password123');
    console.log('   Trainer : staff@codegate.edu          / staff123');
    console.log('   HOD     : hod.cse@codegate.edu        / hod123');
    console.log('   Admin   : admin@codegate.edu          / admin123\n');

    await sequelize.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    console.error(error);
    process.exit(1);
  }
}

seed();
