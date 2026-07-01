import { get, post } from './api';

export const fetchTrainerAssessments = () => get('/trainer/assessments');
export const fetchTrainerSubmissions = () => get('/trainer/submissions');
export const addQuizQuestion = (payload) => post('/trainer/questions/quiz', payload);
export const addCodingQuestion = (payload) => post('/trainer/questions/coding', payload);
export const toggleModuleAccess = (studentId, moduleId, action) => post(`/trainer/students/${studentId}/${action}`, { moduleId });
