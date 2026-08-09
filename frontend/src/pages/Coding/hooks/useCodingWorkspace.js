import { useState, useEffect, useContext, useMemo, useCallback } from 'react';
import { AuthContext, DataContext } from '../../../context';
import { runCode as apiRunCode } from '../../../services/studentService';

// ── Output comparison helpers ─────────────────────────────────
const strVal = (v) => {
  if (v === undefined || v === null) return '';
  if (typeof v === 'object') return JSON.stringify(v);
  return String(v);
};

const stripQuotes = (s) => String(s).replace(/["']/g, '');

const arrTokens = (s) => String(s).replace(/[[\]{}()"']/g, '').split(/[,\s]+/).filter(Boolean).join('|');

const valuesEqual = (a, b) => {
  const sa = String(a == null ? '' : a).trim();
  const sb = String(b == null ? '' : b).trim();
  if (sa === sb) return true;
  const na = Number(sa), nb = Number(sb);
  if (sa !== '' && sb !== '' && !Number.isNaN(na) && !Number.isNaN(nb) && na === nb) return true;
  const arrLike = sa.startsWith('[') || sa.startsWith('{');
  if (arrLike && (sb.startsWith('[') || sb.startsWith('{')) && arrTokens(sa) === arrTokens(sb)) return true;
  return stripQuotes(sa) === stripQuotes(sb);
};

const compareOutputs = (expected, gotResult, gotLogs, lang) => {
  const exp = String(expected == null ? '' : expected);
  if (lang === 'sql') {
    const hay = `${strVal(gotResult)}\n${strVal(gotLogs)}`.toLowerCase();
    return exp.length > 0 && hay.includes(exp.toLowerCase());
  }
  return valuesEqual(exp, strVal(gotResult)) || valuesEqual(exp, strVal(gotLogs));
};

// Dynamic test cases generator for questions
const generateCases = (q) => {
  // Prefer inline testCases from arena data
  if (q.testCases && q.testCases.length > 0) {
    return q.testCases.map(tc => ({ ...tc }));
  }

  const exampleInput = q.inputExample;
  const exampleOutput = q.outputExample;
  
  const cases = [
    { input: exampleInput, expected: exampleOutput }
  ];
  
  if (q.id === 'vdt-var-1') {
    cases.push({ input: 'a = 20, b = 30', expected: '[30, 20]' });
    cases.push({ input: 'a = -1, b = 5', expected: '[5, -1]' });
  } else if (q.id === 'vdt-var-2') {
    cases.push({ input: 'val = "hello"', expected: '"str"' });
    cases.push({ input: 'val = true', expected: '"bool"' });
  } else if (q.id === 'vdt-conv-1') {
    cases.push({ input: 's = "-99"', expected: '-99' });
    cases.push({ input: 's = "0"', expected: 0 });
  } else if (q.id === 'op-arith-1') {
    cases.push({ input: 'a = 20, b = 4, op = "/"', expected: '5' });
    cases.push({ input: 'a = 10, b = 0, op = "/"', expected: '"Error"' });
  } else if (q.id === 'op-log-1' || q.id === 'cond-easy-4') {
    cases.push({ input: 'year = 2000', expected: 'true' });
    cases.push({ input: 'year = 2100', expected: 'false' });
  } else if (q.id === 'cond-if-1') {
    cases.push({ input: 'marks = 95', expected: '"A"' });
    cases.push({ input: 'marks = 40', expected: '"F"' });
  } else if (q.id === 'cond-if-2') {
    cases.push({ input: 'a = 10, b = 2, c = 15', expected: '15' });
    cases.push({ input: 'a = -5, b = -1, c = -10', expected: '-1' });
  } else if (q.id === 'cond-sw-1') {
    cases.push({ input: 'n = 7', expected: '"Sunday"' });
    cases.push({ input: 'n = 9', expected: '"Invalid"' });
  } else if (q.id === 'cond-easy-1') {
    cases.push({ input: 'n = 8', expected: '"Even"' });
    cases.push({ input: 'n = 0', expected: '"Even"' });
  } else if (q.id === 'cond-easy-2') {
    cases.push({ input: 'n = 0', expected: '"Zero"' });
    cases.push({ input: 'n = 100', expected: '"Positive"' });
  } else if (q.id === 'cond-easy-3') {
    cases.push({ input: 'ch = "b"', expected: '"Consonant"' });
    cases.push({ input: 'ch = "e"', expected: '"Vowel"' });
  } else if (q.id === 'cond-easy-5') {
    cases.push({ input: 'a = -5, b = -2', expected: '-2' });
    cases.push({ input: 'a = 12, b = 12', expected: '12' });
  } else if (q.id === 'cond-easy-6') {
    cases.push({ input: 'n = 30', expected: 'true' });
    cases.push({ input: 'n = 9', expected: 'false' });
  } else if (q.id === 'cond-easy-7') {
    cases.push({ input: 'ch = "a"', expected: 'false' });
    cases.push({ input: 'ch = "0"', expected: 'true' });
  } else if (q.id === 'cond-easy-8') {
    cases.push({ input: 'n = 0', expected: '0' });
    cases.push({ input: 'n = 50', expected: '50' });
  } else if (q.id === 'cond-easy-9') {
    cases.push({ input: 'a = 1, b = 2, c = 3', expected: '1' });
    cases.push({ input: 'a = 10, b = 0, c = 20', expected: '0' });
  } else if (q.id === 'for-basics-1') {
    cases.push({ input: 'n = 3', expected: '"1 2 3"' });
    cases.push({ input: 'n = 1', expected: '"1"' });
  } else if (q.id === 'for-basics-2') {
    cases.push({ input: 'n = 5', expected: '15' });
    cases.push({ input: 'n = 1', expected: '1' });
  } else if (q.id === 'for-basics-3') {
    cases.push({ input: 'n = 5', expected: '"2 4"' });
    cases.push({ input: 'n = 1', expected: '""' });
  } else if (q.id === 'for-basics-4') {
    cases.push({ input: 'items = ["a", "b"]', expected: '"a b"' });
    cases.push({ input: 'items = []', expected: '""' });
  } else if (q.id === 'for-basics-5') {
    cases.push({ input: 'nums = [1, 2, 3]', expected: '6' });
    cases.push({ input: 'nums = []', expected: '0' });
  } else if (q.id === 'for-basics-6') {
    cases.push({ input: 'n = 3', expected: '"1 4 9"' });
    cases.push({ input: 'n = 1', expected: '"1"' });
  } else if (q.id === 'for-basics-7') {
    cases.push({ input: 'n = 5', expected: '"5 x 1 = 5\\n5 x 2 = 10\\n5 x 3 = 15\\n5 x 4 = 20\\n5 x 5 = 25\\n5 x 6 = 30\\n5 x 7 = 35\\n5 x 8 = 40\\n5 x 9 = 45\\n5 x 10 = 50"' });
    cases.push({ input: 'n = 1', expected: '"1 x 1 = 1\\n1 x 2 = 2\\n1 x 3 = 3\\n1 x 4 = 4\\n1 x 5 = 5\\n1 x 6 = 6\\n1 x 7 = 7\\n1 x 8 = 8\\n1 x 9 = 9\\n1 x 10 = 10"' });
  } else if (q.id === 'for-basics-8') {
    cases.push({ input: 'n = 3', expected: '6' });
    cases.push({ input: 'n = 0', expected: '1' });
  } else {
    cases.push({ input: exampleInput, expected: exampleOutput });
    cases.push({ input: exampleInput, expected: exampleOutput });
  }
  
  return cases;
};

// Safe parser for example inputs: e.g. "a = 5, b = 10" -> [5, 10]
const parseInputValues = (inputStr) => {
  if (!inputStr) return [];
  const parts = [];
  let current = '';
  let inBracket = 0;
  let inString = false;
  let quoteChar = '';
  
  for (let i = 0; i < inputStr.length; i++) {
    const char = inputStr[i];
    if ((char === '"' || char === "'") && (i === 0 || inputStr[i-1] !== '\\')) {
      if (!inString) {
        inString = true;
        quoteChar = char;
      } else if (char === quoteChar) {
        inString = false;
      }
    }
    if (!inString) {
      if (char === '[' || char === '{' || char === '(') inBracket++;
      if (char === ']' || char === '}' || char === ')') inBracket--;
    }
    if (char === ',' && inBracket === 0 && !inString) {
      parts.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  if (current) parts.push(current);
  
  return parts.map(part => {
    const eqIdx = part.indexOf('=');
    const valStr = eqIdx !== -1 ? part.substring(eqIdx + 1).trim() : part.trim();
    try {
      return new Function(`return (${valStr})`)();
    } catch (e) {
      return valStr;
    }
  });
};

const parseInputMap = (inputStr) => {
  if (!inputStr) return {};
  const map = {};
  const parts = [];
  let current = '';
  let inBracket = 0;
  let inString = false;
  let quoteChar = '';
  
  for (let i = 0; i < inputStr.length; i++) {
    const char = inputStr[i];
    if ((char === '"' || char === "'") && (i === 0 || inputStr[i-1] !== '\\')) {
      if (!inString) {
        inString = true;
        quoteChar = char;
      } else if (char === quoteChar) {
        inString = false;
      }
    }
    if (!inString) {
      if (char === '[' || char === '{' || char === '(') inBracket++;
      if (char === ']' || char === '}' || char === ')') inBracket--;
    }
    if (char === ',' && inBracket === 0 && !inString) {
      parts.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  if (current) parts.push(current);
  
  parts.forEach(part => {
    const eqIdx = part.indexOf('=');
    if (eqIdx !== -1) {
      const varName = part.substring(0, eqIdx).trim();
      const valStr = part.substring(eqIdx + 1).trim();
      try {
        map[varName] = new Function(`return (${valStr})`)();
      } catch {
        map[varName] = valStr;
      }
    }
  });
  return map;
};

export const useCodingWorkspace = ({
  selectedSubSubModule,
  selectedSubModule,
  selectedConcept,
  selectedTopic,
  language,
  onExitWorkspace
}) => {
  const { currentUser, isOnline } = useContext(AuthContext);
  const { updateCodingScore, addActivityLog, saveAssessmentResult } = useContext(DataContext);
  
  const [activeQuestionIdx, setActiveQuestionIdx] = useState(0);
  const [answersCode, setAnswersCode] = useState({});
  const [testStatus, setTestStatus] = useState({});
  const [globalTimer, setGlobalTimer] = useState(1800);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [logs, setLogs] = useState("Console ready. Write code and click 'Run'.");
  const [consoleTab, setConsoleTab] = useState('logs');
  const [executionPhase, setExecutionPhase] = useState('idle'); // 'idle' | 'running_code' | 'running_tests'
  const [hasRunSuccessfully, setHasRunSuccessfully] = useState(false);
  const [rulesAccepted, setRulesAccepted] = useState(false);
  const isArena = !!(selectedConcept && selectedTopic);

  const activeQuestions = useMemo(
    () => selectedSubSubModule?.questions || selectedSubModule?.questions || [],
    [selectedSubSubModule, selectedSubModule]
  );

  // Time Countdown
  useEffect(() => {
    if (!rulesAccepted) return;
    if (globalTimer <= 0) {
      handleSubmitCoding();
      return;
    }
    const interval = setInterval(() => {
      setGlobalTimer(prev => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [globalTimer, rulesAccepted]);

  // Load initial templates
  useEffect(() => {
    if (!activeQuestions.length) return;
    const initialCodes = {};
    const initialStatus = {};
    activeQuestions.forEach((q, idx) => {
      // Find template
      let defaultTemplate = q.templates?.[language] || '';
      if (defaultTemplate) {
        // Strip out the correct answer/solution from templates so the compiler starts empty
        if (language === 'javascript') {
          const firstBrace = defaultTemplate.indexOf('{');
          const lastBrace = defaultTemplate.lastIndexOf('}');
          if (firstBrace !== -1 && lastBrace !== -1) {
            defaultTemplate = defaultTemplate.substring(0, firstBrace + 1) + 
              '\n    // Write your JS code here\n' + 
              defaultTemplate.substring(lastBrace);
          }
        } else if (language === 'python') {
          const colonIdx = defaultTemplate.indexOf(':');
          if (colonIdx !== -1) {
            defaultTemplate = defaultTemplate.substring(0, colonIdx + 1) + 
              '\n    # Write your Python code here\n    pass\n';
          }
        } else if (language === 'java') {
          const firstBrace = defaultTemplate.indexOf('{');
          const lastBrace = defaultTemplate.lastIndexOf('}');
          if (firstBrace !== -1 && lastBrace !== -1) {
            defaultTemplate = defaultTemplate.substring(0, firstBrace + 1) + 
              '\n    // Write your Java code here\n' + 
              defaultTemplate.substring(lastBrace);
          }
        } else if (language === 'sql') {
          defaultTemplate = `-- Write SQL query here\n`;
        }
      } else {
        const name = q.title?.toLowerCase().replace(/[^a-z0-9]/g, '_') || 'solve';
        if (language === 'python') {
          defaultTemplate = `def ${name}():\n    # Write Python code here\n    pass\n`;
        } else if (language === 'javascript') {
          const camelName = name.replace(/_([a-z])/g, (g) => g[1].toUpperCase());
          defaultTemplate = `function ${camelName}() {\n    // Write JS code here\n\n}\n`;
        } else if (language === 'java') {
          defaultTemplate = `public class Solution {\n    public void ${name}() {\n        \n    }\n}\n`;
        } else if (language === 'sql') {
          defaultTemplate = `-- Write query here\n`;
        }
      }
      initialCodes[idx] = defaultTemplate;
      initialStatus[idx] = { hasRun: false, passed: 0, testCases: generateCases(q).map(c => ({ ...c, passed: false, got: undefined })) };
    });
    setAnswersCode(initialCodes);
    setTestStatus(initialStatus);
    setActiveQuestionIdx(0);
    setHasRunSuccessfully(false);
    setGlobalTimer(1800);
    setIsSubmitting(false);
    setLogs("Compiler environment ready. Monaco editor synced.");
    setConsoleTab('logs');
  }, [activeQuestions, language]);

  const activeQuestion = activeQuestions[activeQuestionIdx];
  const activeStatus = testStatus[activeQuestionIdx] || { hasRun: false, passed: 0, testCases: [] };

  const handleRunCode = useCallback(async () => {
    if (!activeQuestion || executionPhase !== 'idle') return;
    const currentCode = answersCode[activeQuestionIdx] || '';
    const startTime = Date.now();

    setExecutionPhase('running_code');
    setConsoleTab('logs');
    setLogs('▶  Running your code...\n');

    const exampleInput  = activeQuestion.inputExample;
    const exampleArgs   = parseInputValues(exampleInput);
    const testcases     = generateCases(activeQuestion);

    const expectedFuncName = (() => {
      const template = activeQuestion.templates?.[language] || '';
      if (template) {
        if (language === 'javascript') {
          const m = template.match(/function\s+(\w+)/) || template.match(/const\s+(\w+)\s*=\s*\(/) || template.match(/let\s+(\w+)\s*=\s*\(/) || template.match(/var\s+(\w+)\s*=\s*\(/);
          return m ? m[1] : null;
        }
        if (language === 'python') {
          const m = template.match(/def\s+(\w+)/);
          return m ? m[1] : null;
        }
        if (language === 'java') {
          const m = template.match(/(?:static\s+)?[\w<>[\].,]+\s+(\w+)\s*\(/);
          return m ? m[1] : null;
        }
      } else {
        const name = activeQuestion.title?.toLowerCase().replace(/[^a-z0-9]/g, '_') || 'solve';
        if (language === 'python') return name;
        if (language === 'javascript') return name.replace(/_([a-z])/g, (g) => g[1].toUpperCase());
      }
      return null;
    })();

    // ── Helper: run one case offline (JS only) ──────────────────────────
    const runOffline = (code, args, expName, inputStr) => {
      try {
        const varsObj = parseInputMap(inputStr);
        const varsJs = Object.entries(varsObj).map(([k, v]) => `let ${k} = ${JSON.stringify(v)};`).join('\n');
        
        const funcMatch = code.match(/function\s+(\w+)/) || code.match(/const\s+(\w+)\s*=\s*\(/) || code.match(/let\s+(\w+)\s*=\s*\(/) || code.match(/var\s+(\w+)\s*=\s*\(/);
        const funcName  = funcMatch ? funcMatch[1] : null;
        const executor = new Function('args', `
          let _logs = [];
          const console = { log: (...a) => _logs.push(a.map(String).join(' ')), error: (...a) => _logs.push('[ERR] ' + a.join(' ')) };
          try {
            ${varsJs}
            ${code}
            if (${expName ? `typeof ${expName} === 'function'` : 'false'}) {
              return { success: true, result: ${expName}(...args), logs: _logs };
            }
            ${funcName ? `if (typeof ${funcName} === 'function') { return { success: true, result: ${funcName}(...args), logs: _logs }; }` : ''}
            return { success: true, result: _logs.length > 0 ? _logs.join('\\n') : undefined, logs: _logs };
          }
          catch(e) { return { success: false, error: e.message, logs: _logs }; }
        `);
        return executor(args);
      } catch (e) {
        return { success: false, error: e.message, logs: '' };
      }
    };

    // ── Fire ALL calls at once ──────────────────────────────────────────
    let phase1Result, tcResults;

    if (isOnline) {
      // Phase 1 + all test cases in one Promise.all — no waiting between them
      const [p1, ...tcResponses] = await Promise.all([
        apiRunCode(language, currentCode, exampleArgs, expectedFuncName, exampleInput).catch(e => ({ success: false, error: e.message, logs: '' })),
        ...testcases.map(tc =>
          apiRunCode(language, currentCode, parseInputValues(tc.input), expectedFuncName, tc.input)
            .catch(e => ({ success: false, error: e.message, logs: '' }))
        )
      ]);
      phase1Result = p1;
      tcResults    = tcResponses;
    } else {
      // Offline — all synchronous, instant
      phase1Result = runOffline(currentCode, exampleArgs, expectedFuncName, exampleInput);
      tcResults    = testcases.map(tc => runOffline(currentCode, parseInputValues(tc.input), expectedFuncName, tc.input));
    }

    const elapsed = Date.now() - startTime;

    // ── Build Phase 1 (code output) display ────────────────────────────
    const p1Logs   = phase1Result.logs ? String(phase1Result.logs).trim() : '';
    const p1Output = phase1Result.result !== undefined && phase1Result.result !== null
      ? String(phase1Result.result) : '(no return value)';
    const p1Error  = phase1Result.success === false ? (phase1Result.error || 'Runtime error') : '';

    const ranOk = phase1Result.success !== false;
    const outputBlock =
      `──────────────────────────────────────────\n` +
      (p1Logs  ? `  Console: ${p1Logs.split('\n').join('\n           ')}\n` : '') +
      (p1Error ? `  Error  : ${p1Error}\n`
               : `  Output : ${p1Output}\n`) +
      `  Time   : ${elapsed}ms${isOnline ? '' : '  [offline]'}\n` +
      `──────────────────────────────────────────\n`;

    // ── Build test case results ─────────────────────────────────────────
    const results = testcases.map((tc, i) => {
      const resp         = tcResults[i];
      const expectedStr  = strVal(tc.expected);
      const gotResultStr = strVal(resp.result);
      const gotLogsStr   = strVal(resp.logs);
      const passed       = resp.success !== false && compareOutputs(expectedStr, gotResultStr, gotLogsStr, language);

      let gotRaw = resp.success !== false ? (gotResultStr !== '' ? resp.result : resp.logs) : `[ERROR] ${resp.error}`;
      if (gotRaw === undefined || gotRaw === null) {
        gotRaw = resp.logs || '';
      }
      return { input: tc.input, expected: tc.expected, got: gotRaw, passed };
    });

    const passedCount  = results.filter(r => r.passed).length;
    const summaryLines = results
      .map((r, i) =>
        `  [${i+1}/${testcases.length}] Case ${i+1}: ${r.passed ? '✓ Passed' : '✗ Failed'}` +
        (!r.passed ? ` (got: ${r.got})` : '') + '\n'
      ).join('');

    setLogs(
      '▶  Running your code...\n' +
      outputBlock +
      `\n─── Test Suite Results ───────────────────\n` +
      summaryLines +
      `──────────────────────────────────────────\n` +
      `  RESULT : ${passedCount}/${testcases.length} test cases passed\n` +
      `──────────────────────────────────────────`
    );

    setTestStatus(prev => ({
      ...prev,
      [activeQuestionIdx]: { hasRun: true, passed: passedCount, testCases: results }
    }));

    setHasRunSuccessfully(ranOk);
    setExecutionPhase('idle');
    setConsoleTab('testcases');

    addActivityLog(currentUser?.name, 'student', 'CODING_RUN',
      `Q${activeQuestionIdx + 1}: ${passedCount}/${testcases.length} passed.`);
  }, [activeQuestion, activeQuestionIdx, answersCode, language, currentUser, isOnline, addActivityLog, executionPhase]);


  const handleSubmitCoding = useCallback(async () => {
    if (isSubmitting || !activeQuestions.length) return;
    setIsSubmitting(true);
    setConsoleTab('logs');
    setLogs("Running full test suite for submission validation...\n");

    // Run test cases for any question that hasn't been executed yet
    const offlineRun = (code, args, expName) => {
      try {
        const funcMatch = code.match(/function\s+(\w+)/) || code.match(/const\s+(\w+)\s*=\s*\(/) || code.match(/let\s+(\w+)\s*=\s*\(/) || code.match(/var\s+(\w+)\s*=\s*\(/);
        const funcName  = funcMatch ? funcMatch[1] : null;
        const executor = new Function('args', `
          let _logs = [];
          const console = { log: (...a) => _logs.push(a.map(String).join(' ')), error: (...a) => _logs.push('[ERR] ' + a.join(' ')) };
          try {
            ${code}
            if (${expName ? `typeof ${expName} === 'function'` : 'false'}) {
              return { success: true, result: ${expName}(...args), logs: _logs };
            }
            ${funcName ? `if (typeof ${funcName} === 'function') { return { success: true, result: ${funcName}(...args), logs: _logs }; }` : ''}
            return { success: true, result: _logs.length > 0 ? _logs.join('\\n') : undefined, logs: _logs };
          }
          catch(e) { return { success: false, error: e.message, logs: _logs }; }
        `);
        return executor(args);
      } catch (e) {
        return { success: false, error: e.message, logs: '' };
      }
    };

    let totalPassed = 0;
    for (let idx = 0; idx < activeQuestions.length; idx++) {
      if (testStatus[idx]?.hasRun) {
        totalPassed += testStatus[idx].passed;
      } else {
        const q = activeQuestions[idx];
        const expectedFuncName = (() => {
          const template = q.templates?.[language] || '';
          if (template) {
            if (language === 'javascript') {
              const m = template.match(/function\s+(\w+)/) || template.match(/const\s+(\w+)\s*=\s*\(/) || template.match(/let\s+(\w+)\s*=\s*\(/) || template.match(/var\s+(\w+)\s*=\s*\(/);
              return m ? m[1] : null;
            }
            if (language === 'python') {
              const m = template.match(/def\s+(\w+)/);
              return m ? m[1] : null;
            }
            if (language === 'java') {
              const m = template.match(/(?:static\s+)?[\w<>[\].,]+\s+(\w+)\s*\(/);
              return m ? m[1] : null;
            }
          } else {
            const name = q.title?.toLowerCase().replace(/[^a-z0-9]/g, '_') || 'solve';
            if (language === 'python') return name;
            if (language === 'javascript') return name.replace(/_([a-z])/g, (g) => g[1].toUpperCase());
          }
          return null;
        })();

        // Execute actual test cases instead of keyword checking
        const userCode = answersCode[idx] || '';
        const testcases = generateCases(q);

        let results;
        if (isOnline) {
          const responses = await Promise.all(
            testcases.map(tc =>
              apiRunCode(language, userCode, parseInputValues(tc.input), expectedFuncName)
                .catch(e => ({ success: false, error: e.message, logs: '' }))
            )
          );
          results = testcases.map((tc, i) => {
            const resp = responses[i];
            return resp.success !== false && compareOutputs(strVal(tc.expected), strVal(resp.result), strVal(resp.logs), language);
          });
        } else {
          results = testcases.map(tc => {
            const resp = offlineRun(userCode, parseInputValues(tc.input), expectedFuncName);
            return resp.success !== false && compareOutputs(strVal(tc.expected), strVal(resp.result), strVal(resp.logs), language);
          });
        }

        const passedCount = results.filter(Boolean).length;
        totalPassed += passedCount;

        // Update test status so the UI reflects the actual results
        setTestStatus(prev => ({
          ...prev,
          [idx]: {
            hasRun: true,
            passed: passedCount,
            testCases: testcases.map((tc, i) => ({
              ...tc,
              got: '(evaluated at submission)',
              passed: results[i]
            }))
          }
        }));
      }
    }

    const totalCases = activeQuestions.length * 3;
    const score = Math.round((totalPassed / totalCases) * 100);

    updateCodingScore(totalPassed, totalCases, JSON.stringify(answersCode), language);

    const completionId = selectedSubSubModule ? selectedSubSubModule.id : (selectedSubModule?.id || '');
    const completionType = isArena ? 'coding_arena' : 'coding_sandbox';
    if (completionId && saveAssessmentResult) {
      saveAssessmentResult(completionType, completionId, score);
    }

    const label = isArena ? 'Module' : 'Sandbox';
    setLogs(prev => prev + `\n[SUCCESS] ${label} compilation complete.\nGrand Test marks submitted: ${score}%\nReturning to curriculum portal...`);

    setTimeout(() => {
      onExitWorkspace();
      setIsSubmitting(false);
    }, 2000);
  }, [isSubmitting, activeQuestions, testStatus, answersCode, language, isOnline, updateCodingScore, saveAssessmentResult, selectedSubSubModule, selectedSubModule, onExitWorkspace]);

  return {
    activeQuestionIdx,
    setActiveQuestionIdx,
    answersCode,
    setAnswersCode,
    testStatus,
    globalTimer,
    isSubmitting,
    logs,
    consoleTab,
    setConsoleTab,
    executionPhase,
    hasRunSuccessfully,
    activeQuestion,
    activeStatus,
    activeQuestions,
    handleRunCode,
    handleSubmitCoding,
    rulesAccepted,
    setRulesAccepted
  };
};
