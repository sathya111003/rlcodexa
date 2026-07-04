import { get, post } from './api';

export const fetchQuizQuestions = (assessmentId = 'ASM001') =>
  get(`/student/questions/quiz/${assessmentId}`);

export const submitQuizScore = (data) => post('/student/submissions/quiz', data);

export const submitCodingScore = (data) => post('/student/submissions/coding', data);

export const fetchCompletedModules = () => get('/student/completed-modules');
export const saveCompletedModule = (data) => post('/student/completed-modules', data);
