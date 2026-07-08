const PROD_URL = import.meta.env.VITE_API_URL || 'https://rlcodexabackendlast.onrender.com/api';
export const API_BASE_URL = typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ? 'http://localhost:5000/api'
  : PROD_URL;

export const ENDPOINTS = {
  HEALTH: '/health',
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REGISTER: '/auth/register',
    REGISTER_DIRECT: '/auth/register-direct',
  },
  ADMIN: {
    STUDENTS: '/admin/students',
    STUDENT_APPROVE: (id) => `/admin/students/${id}/approve`,
    STUDENT_DELETE: (id) => `/admin/students/${id}`,
    STAFF: '/admin/staff',
    STAFF_DELETE: (userId) => `/admin/staff/${userId}`,
    COLLEGES: '/admin/colleges',
    COLLEGE_DELETE: (collegeId) => `/admin/colleges/${collegeId}`,
    DEPARTMENTS: '/admin/departments',
    BATCHES: '/admin/batches',
    SECTIONS: '/admin/sections',
    SEMESTERS: '/admin/semesters',
    MODULES: '/admin/modules',
    SYSLOGS: '/admin/syslogs',
    RESET: '/admin/reset',
    WHITELIST: '/admin/students/whitelist',
  },
  TRAINER: {
    ASSESSMENTS: '/trainer/assessments',
    SUBMISSIONS: '/trainer/submissions',
    QUESTIONS_QUIZ: '/trainer/questions/quiz',
    QUESTIONS_CODING: '/trainer/questions/coding',
    MODULES: (studentId, moduleId, action) => `/trainer/students/${studentId}/${action}`,
  },
  STUDENT: {
    SUBMISSIONS_QUIZ: '/student/submissions/quiz',
    SUBMISSIONS_CODING: '/student/submissions/coding',
    INFRACTIONS: '/student/infractions',
    COMPLETED_MODULES: '/student/completed-modules',
    QUESTIONS_QUIZ: (assessmentId) => `/student/questions/quiz/${assessmentId}`,
    QUESTIONS_CODING: '/student/questions/coding',
    RUN_CODE: '/student/run-code',
  },
  HOD: {
    REPORTS: '/hod/reports',
    INFRACTIONS: '/hod/infractions',
  },
};
