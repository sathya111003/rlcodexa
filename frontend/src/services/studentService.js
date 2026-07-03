import { post } from './api';

/**
 * Executes student code on backend compiler VM runtime.
 * @param {string} language - 'javascript', 'python', 'java', 'sql'
 * @param {string} code - User's code
 * @param {Array} inputArgs - Inputs to execute
 */
export const runCode = (language, code, inputArgs) => {
  return post('/student/run-code', { language, code, inputArgs });
};
