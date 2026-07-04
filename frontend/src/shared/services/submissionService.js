import { get, post } from './api';

export const fetchSubmissions = () => get('/trainer/submissions');

export const submitQuiz = (data) => post('/student/submissions/quiz', data);
export const submitCoding = (data) => post('/student/submissions/coding', data);
