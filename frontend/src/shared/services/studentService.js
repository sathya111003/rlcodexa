import { post } from './api';

export const runCode = (language, code, inputArgs, expectedFuncName) => {
  return post('/student/run-code', { language, code, inputArgs, expectedFuncName });
};
