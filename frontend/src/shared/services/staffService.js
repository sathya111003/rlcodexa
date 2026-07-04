import { get, post } from './api';

export const fetchTrainerAssessments = () => get('/trainer/assessments');
export const fetchTrainerSubmissions = () => get('/trainer/submissions');
export const createAssessment = (data) => post('/trainer/assessments', data);

export const addQuizQuestion = (data) => post('/trainer/questions/quiz', data);
export const addCodingQuestion = (data) => post('/trainer/questions/coding', data);

export const toggleModuleAccess = (studentId, moduleId, action) =>
  post(`/trainer/students/${studentId}/${action}`, { moduleId });

export const fetchCodingQuestions = () => get('/student/questions/coding');
export const fetchQuizQuestions = (assessmentId) =>
  get(`/student/questions/quiz/${assessmentId || 'ASM001'}`);
