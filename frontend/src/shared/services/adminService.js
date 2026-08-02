import { get, post, put, remove } from './api';

// ── Colleges ──────────────────────────────────────────────────
export const fetchColleges = () => get('/admin/colleges');
export const createCollege = (data) => post('/admin/colleges', data);
export const updateCollege = (id, data) => put(`/admin/colleges/${id}`, data);
export const deleteCollege = (id) => remove(`/admin/colleges/${id}`);

// ── Departments ───────────────────────────────────────────────
export const fetchDepartments = (collegeId) =>
  get('/admin/departments', collegeId ? { collegeId } : undefined);
export const createDepartment = (data) => post('/admin/departments', data);
export const updateDepartment = (id, data) => put(`/admin/departments/${id}`, data);
export const deleteDepartment = (id) => remove(`/admin/departments/${id}`);

// ── Batches ───────────────────────────────────────────────────
export const fetchBatches = (collegeId, departmentId) => {
  const params = {};
  if (collegeId) params.collegeId = collegeId;
  if (departmentId) params.departmentId = departmentId;
  return get('/admin/batches', params);
};
export const createBatch = (data) => post('/admin/batches', data);
export const updateBatch = (id, data) => put(`/admin/batches/${id}`, data);

// ── Sections ──────────────────────────────────────────────────
export const fetchSections = (batchId, collegeId) => {
  const params = {};
  if (batchId) params.batchId = batchId;
  if (collegeId) params.collegeId = collegeId;
  return get('/admin/sections', params);
};
export const createSection = (data) => post('/admin/sections', data);
export const updateSection = (id, data) => put(`/admin/sections/${id}`, data);

// ── Semesters ─────────────────────────────────────────────────
export const fetchSemesters = (batchId, collegeId) => {
  const params = {};
  if (batchId) params.batchId = batchId;
  if (collegeId) params.collegeId = collegeId;
  return get('/admin/semesters', params);
};
export const createSemester = (data) => post('/admin/semesters', data);
export const updateSemester = (id, data) => put(`/admin/semesters/${id}`, data);

// ── Modules ───────────────────────────────────────────────────
export const fetchModules = (collegeId, departmentId) => {
  const params = {};
  if (collegeId) params.collegeId = collegeId;
  if (departmentId) params.departmentId = departmentId;
  return get('/admin/modules', params);
};
export const createModule = (data) => post('/admin/modules', data);
export const updateModule = (id, data) => put(`/admin/modules/${id}`, data);

// ── Staff ─────────────────────────────────────────────────────
export const fetchStaff = () => get('/admin/staff');
export const createStaff = (data) => post('/admin/staff', data);
export const updateStaff = (id, data) => put(`/admin/staff/${id}`, data);
export const deleteStaff = (userId) => remove(`/admin/staff/${userId}`);

// ── HODs & Trainers (filtered) ────────────────────────────────
export const fetchHods = (collegeId) =>
  get('/admin/hods', collegeId ? { collegeId } : undefined);
export const fetchTrainers = (collegeId) =>
  get('/admin/trainers', collegeId ? { collegeId } : undefined);

// ── Students ──────────────────────────────────────────────────
export const fetchStudents = () => get('/admin/students');
export const createStudent = (data) => post('/admin/students/create', data);
export const updateStudent = (id, data) => put(`/admin/students/${id}`, data);
export const approveStudent = (id) => post(`/admin/students/${id}/approve`);
export const deleteStudent = (id) => remove(`/admin/students/${id}`);
export const createWhitelistSlot = (data) => post('/admin/students/whitelist', data);
export const assignStudent = (data) => post('/admin/students/assign', data);

// ── Assessments ───────────────────────────────────────────────
export const createAssessment = (data) => post('/trainer/assessments', data);
export const updateAssessment = (id, data) => put(`/trainer/assessments/${id}`, data);
export const deleteAssessment = (id) => remove(`/trainer/assessments/${id}`);

// ── Question Bank ─────────────────────────────────────────────
export const fetchQuizQuestions = (assessmentId) =>
  get('/admin/questions/quiz', assessmentId ? { assessmentId } : undefined);
export const fetchCodingQuestions = (assessmentId) =>
  get('/admin/questions/coding', assessmentId ? { assessmentId } : undefined);
export const fetchQuestionSources = () => get('/admin/questions/sources');
export const createQuizQuestion = (data) => post('/admin/questions/quiz', data);
export const createCodingQuestion = (data) => post('/admin/questions/coding', data);
export const updateQuizQuestion = (id, data) => put(`/admin/questions/quiz/${id}`, data);
export const deleteQuizQuestion = (id) => remove(`/admin/questions/quiz/${id}`);
export const updateCodingQuestion = (id, data) => put(`/admin/questions/coding/${id}`, data);
export const deleteCodingQuestion = (id) => remove(`/admin/questions/coding/${id}`);

// ── Module Assignment ─────────────────────────────────────────
export const assignModules = (data) => post('/admin/modules/assign', data);
export const fetchModuleAssignments = () => get('/admin/modules/assignments');
export const fetchStudentsForAssignment = (departmentId) =>
  get('/admin/students/unassigned', departmentId ? { departmentId } : undefined);
export const assignTrainerToStudents = (data) => post('/admin/students/assign-trainer', data);

// ── System ────────────────────────────────────────────────────
export const fetchSyslogs = () => get('/admin/syslogs');
export const fetchAnalytics = () => get('/admin/analytics');
export const resetAll = () => post('/admin/reset');
