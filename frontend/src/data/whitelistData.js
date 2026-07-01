const firstNames = [
  'Aarav','Vivaan','Aditya','Vihaan','Arjun','Sai','Ananya','Diya','Aisha','Ishita',
  'Reyansh','Dhruv','Ayaan','Krishna','Ishaan','Anaya','Pari','Sara','Ayra','Kavya',
  'Shivansh','Ranbir','Karan','Kabir','Aryan','Tara','Kaira','Navya','Prisha','Anvi',
  'Shaurya','Nirvaan','Ojas','Atharv','Pranav','Bhavana','Riya','Manya','Seher','Tiya',
  'Vedant','Samar','Rudra','Harsh','Mohit','Ira','Myra','Kiara','Gauri','Trisha'
];

const lastNames = [
  'Sharma','Verma','Patel','Singh','Kumar','Gupta','Reddy','Yadav','Jain','Das',
  'Rao','Nair','Menon','Iyer','Pillai','Mehta','Shah','Desai','Joshi','Kulkarni',
  'Bose','Ghosh','Choudhury','Banerjee','Aggarwal','Mishra','Pandey','Tiwari','Dubey','Saxena',
  'Kohli','Sethi','Arora','Bhatia','Khanna','Kapoor','Malhotra','Chopra','Sinha','Dutta',
  'Chakraborty','Mukherjee','Saha','Bhowmick','Sen','Chandra','Thakur','Rajput','Srivastava','Trivedi'
];

const DEPARTMENTS = [
  "Computer Science & Engineering",
  "Information Technology",
  "Artificial Intelligence & Data Science",
  "Electronics & Communication Engineering",
  "BCA"
];

export const INITIAL_STUDENT_WHITELIST = Array.from({ length: 50 }, (_, i) => {
  const idx = i;
  const fIdx = idx % firstNames.length;
  const lIdx = idx % lastNames.length;
  const deptIdx = idx % DEPARTMENTS.length;
  const name = `${firstNames[fIdx]} ${lastNames[lIdx]}`;
  const email = `${firstNames[fIdx].toLowerCase()}.${lastNames[lIdx].toLowerCase()}@codegate.edu`;
  const stuNum = i + 1;
  const id = `STU-${stuNum < 10 ? '0' + stuNum : stuNum}`;

  return {
    id,
    name,
    email,
    department: DEPARTMENTS[deptIdx],
    college: "ABC Engineering College",
    registered: false,
    password: "",
    completedQuiz: false,
    quizScore: 0,
    completedCoding: false,
    codingScore: 0,
    testCasesPassed: 0,
    points: 0,
    level: "Novice",
    dailyStreakBonusAdded: false,
    infractionCount: 0,
    infractionLogs: [],
    loginLogs: [],
    weeklyCertIssued: false
  };
});
