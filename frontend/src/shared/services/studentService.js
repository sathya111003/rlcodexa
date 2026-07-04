import { post } from './api';

export const runCode = (language, code, inputArgs) => {
  return post('/student/run-code', { language, code, inputArgs });
};
