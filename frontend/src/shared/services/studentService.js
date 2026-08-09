import { post } from './api';

export const runCode = (language, code, inputArgs, expectedFuncName, inputString) => {
  return post('/student/run-code', { language, code, inputArgs, expectedFuncName, inputString });
};
