export const mockColleges = [
  { collegeId: "CLG001", collegeName: "ABC Engineering College", location: "Coimbatore", status: "active", createdAt: new Date().toISOString() }
];

export const mockDepartments = [
  { departmentId: "DEPT001", departmentName: "Computer Science & Engineering", collegeId: "CLG001", status: "active" },
  { departmentId: "DEPT002", departmentName: "Information Technology", collegeId: "CLG001", status: "active" },
  { departmentId: "DEPT003", departmentName: "Artificial Intelligence & Data Science", collegeId: "CLG001", status: "active" },
];

export const mockStaff = [
  { userId: "USR020", name: "Dr. Raman Saxena (HOD)", email: "hod.cse@codegate.edu", role: "hod", status: "active", phone: "9876543211", details: { department: "Computer Science & Engineering", college: "ABC Engineering College", departmentId: "DEPT001" } },
  { userId: "USR010", name: "Prof. Tanu Mishra (Trainer)", email: "staff@codegate.edu", role: "trainer", status: "active", phone: "9876543212", details: { specialization: ["Java", "Python"], college: "ABC Engineering College", department: "Computer Science & Engineering", experience: 5 } },
];

export const mockStudents = Array.from({ length: 10 }, (_, i) => ({
  id: `STU${String(i + 1).padStart(2, '0')}`,
  name: `Student ${i + 1}`,
  email: `student${i + 1}@codegate.edu`,
  department: "Computer Science & Engineering",
  departmentId: "DEPT001",
  college: "ABC Engineering College",
  collegeId: "CLG001",
  registered: i < 5,
  status: i < 5 ? 'active' : 'inactive',
  completedQuiz: i < 3,
  quizScore: i < 3 ? 75 + i * 5 : 0,
  completedCoding: i < 2,
  codingScore: i < 2 ? 80 + i * 10 : 0,
  points: i < 5 ? 40 + i * 15 : 0,
  level: i < 5 ? (i < 2 ? 'Beginner' : 'Apprentice') : 'Beginner',
  infractionCount: i === 0 ? 0 : 0,
  hodId: "HOD001",
  trainerId: "TR001",
}));

export const mockAssessments = [
  { assessmentId: "ASM001", title: "Java Fundamentals Quiz", type: "Quiz", duration: 30, totalMarks: 100, status: "active" },
  { assessmentId: "ASM002", title: "Reverse String Challenge", type: "Coding", duration: 30, totalMarks: 100, status: "active" },
];

export const mockActivityLogs = [
  { time: "10:30:00", user: "USR100", role: "admin", action: "LOGIN", details: "Admin terminal authorized." },
  { time: "10:29:00", user: "USR020", role: "hod", action: "LOGIN", details: "HOD terminal authorized." },
  { time: "10:28:00", user: "STU02", role: "student", action: "SUBMIT", details: "Quiz submission recorded." },
];
