const JS_CONCEPTS = [
  // ═════════════════════════════════════════════════════════════════════════════════
  // CONCEPT 1: Variables & Data Types
  // ═════════════════════════════════════════════════════════════════════════════════
  {
    id: 'js-variables',
    title: 'Variables & Data Types',
    icon: '\uD83D\uDCE6',
    description: 'Master JavaScript variables using let, const, var, and understand type coercion.',
    order: 1,
    topics: [
      // ── Topic: Variables ────────────────────────────────────────────────────────
      {
        id: 'js-variables-vars',
        title: 'Variables',
        order: 1,
        modules: [
          // ── Module 1: Variable Declaration & Assignment ──
          {
            id: 'js-variables-vars-mod-01',
            title: 'Variable Declaration & Assignment',
            order: 1,
            questions: [
              {
                id: 'js-variables-vars-01',
                title: 'Swap Two Numbers',
                desc: 'Write a function that swaps two numbers using destructuring assignment and returns them as an array.',
                inputExample: 'a = 5, b = 10',
                outputExample: '[10, 5]',
                constraints: ['-10^9 <= a, b <= 10^9'],
                templates: {
                  javascript: 'function swap(a, b) {\n    return [b, a];\n}\n'
                },
                testCases: [
                  { input: 'a = 5, b = 10', expected: '[10, 5]' },
                  { input: 'a = 20, b = 30', expected: '[30, 20]' },
                  { input: 'a = -1, b = 5', expected: '[5, -1]' }
                ],
                verifyKeyword: (code) => code.includes('return')
              },
              {
                id: 'js-variables-vars-02',
                title: 'Typeof Check',
                desc: 'Write a function that takes any value and returns its type as a string using the typeof operator.',
                inputExample: 'val = 42',
                outputExample: '"number"',
                constraints: ['Input can be any JavaScript value.'],
                templates: {
                  javascript: 'function getType(val) {\n    return typeof val;\n}\n'
                },
                testCases: [
                  { input: 'val = 42', expected: '"number"' },
                  { input: '"hello"', expected: '"string"' },
                  { input: 'true', expected: '"boolean"' }
                ],
                verifyKeyword: (code) => code.includes('typeof')
              },
              {
                id: 'js-variables-vars-03',
                title: 'Sum of Two Numbers',
                desc: 'Write a function that takes two numbers and returns their sum using basic arithmetic.',
                inputExample: 'a = 3, b = 7',
                outputExample: '10',
                constraints: ['-10^9 <= a, b <= 10^9'],
                templates: {
                  javascript: 'function sum(a, b) {\n    return a + b;\n}\n'
                },
                testCases: [
                  { input: 'a = 3, b = 7', expected: '10' },
                  { input: 'a = -5, b = 10', expected: '5' },
                  { input: 'a = 0, b = 0', expected: '0' }
                ],
                verifyKeyword: (code) => code.includes('return')
              },
              {
                id: 'js-variables-vars-04',
                title: 'Constant vs Variable',
                desc: 'Write a function that declares PI as a constant and returns the area of a circle given its radius. Use const for PI.',
                inputExample: 'radius = 2',
                outputExample: '12.56636',
                constraints: ['0 <= radius <= 10^6'],
                templates: {
                  javascript: 'function areaOfCircle(radius) {\n    const PI = 3.14159;\n    return PI * radius * radius;\n}\n'
                },
                testCases: [
                  { input: 'radius = 2', expected: '12.56636' },
                  { input: 'radius = 5', expected: '78.53975' },
                  { input: 'radius = 0', expected: '0' }
                ],
                verifyKeyword: (code) => code.includes('const')
              },
              {
                id: 'js-variables-vars-05',
                title: 'Variable Reassignment',
                desc: 'Write a function that declares a variable using let, reassigns it to a new value, and returns the new value.',
                inputExample: 'none',
                outputExample: '10',
                constraints: ['Must use let and reassignment.'],
                templates: {
                  javascript: 'function reassignDemo() {\n    let x = 5;\n    x = 10;\n    return x;\n}\n'
                },
                testCases: [
                  { input: 'none', expected: '10' },
                  { input: 'none', expected: '10' },
                  { input: 'none', expected: '10' }
                ],
                verifyKeyword: (code) => /\blet\b/.test(code) && /=\s*[^=]/.test(code.split('let')[1] || '')
              },
              {
                id: 'js-variables-vars-06',
                title: 'Multiple Variables with Rest',
                desc: 'Write a function that takes a first name and a rest parameter for last names, then returns the full name by joining them with a space.',
                inputExample: "first = 'John', ...rest = ['Michael', 'Doe']",
                outputExample: '"John Michael Doe"',
                constraints: ['At least 1 name provided.'],
                templates: {
                  javascript: 'function fullName(first, ...rest) {\n    return [first, ...rest].join(\' \');\n}\n'
                },
                testCases: [
                  { input: "first = 'John', ...rest = ['Michael', 'Doe']", expected: '"John Michael Doe"' },
                  { input: "first = 'Jane', ...rest = ['Doe']", expected: '"Jane Doe"' },
                  { input: "first = 'Alice', ...rest = []", expected: '"Alice"' }
                ],
                verifyKeyword: (code) => code.includes('...')
              },
              {
                id: 'js-variables-vars-07',
                title: 'Null vs Undefined',
                desc: 'Write a function that takes a value and returns "null" if it is null, "undefined" if it is undefined, or "defined" otherwise.',
                inputExample: 'val = null',
                outputExample: '"null"',
                constraints: ['Input can be any type.'],
                templates: {
                  javascript: 'function checkValue(val) {\n    if (val === null) return "null";\n    if (val === undefined) return "undefined";\n    return "defined";\n}\n'
                },
                testCases: [
                  { input: 'val = null', expected: '"null"' },
                  { input: 'val = undefined', expected: '"undefined"' },
                  { input: 'val = 42', expected: '"defined"' }
                ],
                verifyKeyword: (code) => code.includes('null') && code.includes('undefined')
              },
              {
                id: 'js-variables-vars-08',
                title: 'Template Literals',
                desc: 'Write a function that takes a name and age and returns a greeting string using a template literal.',
                inputExample: "name = 'Alice', age = 30",
                outputExample: '"Hello, my name is Alice and I am 30 years old."',
                constraints: ['Name is a string, age is a number.'],
                templates: {
                  javascript: 'function greet(name, age) {\n    return `Hello, my name is ${name} and I am ${age} years old.`;\n}\n'
                },
                testCases: [
                  { input: "name = 'Alice', age = 30", expected: '"Hello, my name is Alice and I am 30 years old."' },
                  { input: "name = 'Bob', age = 25", expected: '"Hello, my name is Bob and I am 25 years old."' },
                  { input: "name = 'Charlie', age = 40", expected: '"Hello, my name is Charlie and I am 40 years old."' }
                ],
                verifyKeyword: (code) => code.includes('`') && code.includes('${')
              },
              {
                id: 'js-variables-vars-09',
                title: 'Variable Hoisting',
                desc: 'Write a function that demonstrates hoisting by returning the value of a var-declared variable before its assignment. The function should return undefined for the hoisted var.',
                inputExample: 'none',
                outputExample: 'undefined',
                constraints: ['Demonstrate var hoisting behavior.'],
                templates: {
                  javascript: 'function hoistingDemo() {\n    return typeof hoistedVar === "undefined" ? undefined : hoistedVar;\n    var hoistedVar = 5;\n}\n'
                },
                testCases: [
                  { input: 'none', expected: 'undefined' },
                  { input: 'none', expected: 'undefined' },
                  { input: 'none', expected: 'undefined' }
                ],
                verifyKeyword: (code) => code.includes('var')
              },
              {
                id: 'js-variables-vars-10',
                title: 'Block Scope',
                desc: 'Write a function that demonstrates block scope by declaring a let variable inside an if block and returning it. The variable should not be accessible outside the block.',
                inputExample: 'flag = true',
                outputExample: '"block scoped"',
                constraints: ['Demonstrate let block scope.'],
                templates: {
                  javascript: 'function blockScopeDemo(flag) {\n    if (flag) {\n        let message = "block scoped";\n        return message;\n    }\n    return "not in block";\n}\n'
                },
                testCases: [
                  { input: 'flag = true', expected: '"block scoped"' },
                  { input: 'flag = false', expected: '"not in block"' },
                  { input: 'flag = true', expected: '"block scoped"' }
                ],
                verifyKeyword: (code) => /\blet\b/.test(code)
              }
            ]
          },
          // ── Module 2: Type Coercion & Conversion ──
          {
            id: 'js-variables-vars-mod-02',
            title: 'Type Coercion & Conversion',
            order: 2,
            questions: [
              {
                id: 'js-variables-vars-11',
                title: 'String to Number',
                desc: 'Write a function that converts a string to a number using Number(). Return NaN if the string cannot be converted.',
                inputExample: 's = "42"',
                outputExample: '42',
                constraints: ['Input is a string.'],
                templates: {
                  javascript: 'function stringToNumber(s) {\n    return Number(s);\n}\n'
                },
                testCases: [
                  { input: 's = "42"', expected: '42' },
                  { input: 's = "3.14"', expected: '3.14' },
                  { input: 's = "abc"', expected: 'NaN' }
                ],
                verifyKeyword: (code) => code.includes('Number(') || code.includes('parseInt') || code.includes('parseFloat')
              },
              {
                id: 'js-variables-vars-12',
                title: 'Number to String',
                desc: 'Write a function that converts a number to a string using the String() function or toString() method.',
                inputExample: 'n = 42',
                outputExample: '"42"',
                constraints: ['Input is a number.'],
                templates: {
                  javascript: 'function numberToString(n) {\n    return String(n);\n}\n'
                },
                testCases: [
                  { input: 'n = 42', expected: '"42"' },
                  { input: 'n = 3.14', expected: '"3.14"' },
                  { input: 'n = -10', expected: '"-10"' }
                ],
                verifyKeyword: (code) => code.includes('String(') || code.includes('toString(')
              },
              {
                id: 'js-variables-vars-13',
                title: 'Boolean Coercion',
                desc: 'Write a function that returns the boolean equivalent of a value using the Boolean() function or double NOT operator.',
                inputExample: 'val = 0',
                outputExample: 'false',
                constraints: ['Input can be any type.'],
                templates: {
                  javascript: 'function toBoolean(val) {\n    return Boolean(val);\n}\n'
                },
                testCases: [
                  { input: 'val = 0', expected: 'false' },
                  { input: 'val = 1', expected: 'true' },
                  { input: 'val = ""', expected: 'false' }
                ],
                verifyKeyword: (code) => code.includes('Boolean(') || code.includes('!!')
              },
              {
                id: 'js-variables-vars-14',
                title: 'Loose vs Strict Equality',
                desc: 'Write a function that compares two values using strict equality (===) and returns true if they are strictly equal.',
                inputExample: 'a = 5, b = "5"',
                outputExample: 'false',
                constraints: ['Values can be of any type.'],
                templates: {
                  javascript: 'function strictEquals(a, b) {\n    return a === b;\n}\n'
                },
                testCases: [
                  { input: 'a = 5, b = "5"', expected: 'false' },
                  { input: 'a = 10, b = 10', expected: 'true' },
                  { input: 'a = null, b = undefined', expected: 'false' }
                ],
                verifyKeyword: (code) => code.includes('===')
              },
              {
                id: 'js-variables-vars-15',
                title: 'parseInt vs Number',
                desc: 'Write a function that parses a string to an integer using parseInt with a radix of 10.',
                inputExample: 's = "42px"',
                outputExample: '42',
                constraints: ['Input is a string that may contain non-numeric characters.'],
                templates: {
                  javascript: 'function parseToInt(s) {\n    return parseInt(s, 10);\n}\n'
                },
                testCases: [
                  { input: 's = "42px"', expected: '42' },
                  { input: 's = "3.14"', expected: '3' },
                  { input: 's = "abc"', expected: 'NaN' }
                ],
                verifyKeyword: (code) => code.includes('parseInt')
              },
              {
                id: 'js-variables-vars-16',
                title: 'NaN Check',
                desc: 'Write a function that checks if a value is NaN using isNaN() or Number.isNaN().',
                inputExample: 'val = NaN',
                outputExample: 'true',
                constraints: ['Input can be any type.'],
                templates: {
                  javascript: 'function checkNaN(val) {\n    return isNaN(val);\n}\n'
                },
                testCases: [
                  { input: 'val = NaN', expected: 'true' },
                  { input: 'val = 42', expected: 'false' },
                  { input: 'val = "abc"', expected: 'true' }
                ],
                verifyKeyword: (code) => code.includes('isNaN')
              },
              {
                id: 'js-variables-vars-17',
                title: 'toFixed Precision',
                desc: 'Write a function that formats a number to a given number of decimal places using toFixed().',
                inputExample: 'n = 3.14159, decimals = 2',
                outputExample: '"3.14"',
                constraints: ['0 <= decimals <= 10'],
                templates: {
                  javascript: 'function formatNumber(n, decimals) {\n    return n.toFixed(decimals);\n}\n'
                },
                testCases: [
                  { input: 'n = 3.14159, decimals = 2', expected: '"3.14"' },
                  { input: 'n = 10, decimals = 4', expected: '"10.0000"' },
                  { input: 'n = 2.5, decimals = 0', expected: '"3"' }
                ],
                verifyKeyword: (code) => code.includes('toFixed')
              },
              {
                id: 'js-variables-vars-18',
                title: 'String Concatenation vs Addition',
                desc: 'Write a function that takes a string and a number and returns the concatenated result. JavaScript coerces the number to a string when using + with a string operand.',
                inputExample: 's = "The value is ", n = 42',
                outputExample: '"The value is 42"',
                constraints: ['s is a string, n is a number.'],
                templates: {
                  javascript: 'function concatValue(s, n) {\n    return s + n;\n}\n'
                },
                testCases: [
                  { input: 's = "The value is ", n = 42', expected: '"The value is 42"' },
                  { input: 's = "Count: ", n = 0', expected: '"Count: 0"' },
                  { input: 's = "Negative: ", n = -5', expected: '"Negative: -5"' }
                ],
                verifyKeyword: (code) => code.includes('+')
              },
              {
                id: 'js-variables-vars-19',
                title: 'Unary Plus Operator',
                desc: 'Write a function that converts a value to a number using the unary plus operator (+).',
                inputExample: 'val = "42"',
                outputExample: '42',
                constraints: ['Input can be a string or number.'],
                templates: {
                  javascript: 'function unaryPlus(val) {\n    return +val;\n}\n'
                },
                testCases: [
                  { input: 'val = "42"', expected: '42' },
                  { input: 'val = "3.14"', expected: '3.14' },
                  { input: 'val = "abc"', expected: 'NaN' }
                ],
                verifyKeyword: (code) => /\+[a-zA-Z]/.test(code) || code.includes('+val') || code.includes('+value')
              },
              {
                id: 'js-variables-vars-20',
                title: 'Falsy Values Check',
                desc: 'Write a function that takes an array of values and returns only the falsy ones (false, 0, "", null, undefined, NaN).',
                inputExample: 'arr = [0, 1, "", "hello", null, undefined, NaN, true]',
                outputExample: '[0, "", null, undefined, NaN]',
                constraints: ['Array contains mixed types.'],
                templates: {
                  javascript: 'function getFalsyValues(arr) {\n    return arr.filter(val => !val);\n}\n'
                },
                testCases: [
                  { input: 'arr = [0, 1, "", "hello", null, undefined, NaN, true]', expected: '[0, "", null, undefined, NaN]' },
                  { input: 'arr = [false, true, 0, 1, "", "text"]', expected: '[false, 0, ""]' },
                  { input: 'arr = [42, "string", {}, []]', expected: '[]' }
                ],
                verifyKeyword: (code) => code.includes('filter') || code.includes('!val') || code.includes('!v')
              }
            ]
          }
        ]
      },
      // ── Topic: Data Types ────────────────────────────────────────────────────────
      {
        id: 'js-variables-types',
        title: 'Data Types',
        order: 2,
        modules: [
          // ── Module 3: Primitive & Reference Types ──
          {
            id: 'js-variables-types-mod-01',
            title: 'Primitive & Reference Types',
            order: 1,
            questions: [
              {
                id: 'js-variables-types-01',
                title: 'Typeof Check',
                desc: 'Write a function that uses typeof to identify and return the type of a value. Handle special cases like arrays (return "array") and null (return "null").',
                inputExample: 'val = [1, 2, 3]',
                outputExample: '"array"',
                constraints: ['Input can be any type.'],
                templates: {
                  javascript: 'function getExactType(val) {\n    if (Array.isArray(val)) return "array";\n    if (val === null) return "null";\n    return typeof val;\n}\n'
                },
                testCases: [
                  { input: 'val = [1, 2, 3]', expected: '"array"' },
                  { input: 'val = null', expected: '"null"' },
                  { input: 'val = {a: 1}', expected: '"object"' }
                ],
                verifyKeyword: (code) => code.includes('typeof')
              },
              {
                id: 'js-variables-types-02',
                title: 'String Length',
                desc: 'Write a function that returns the length of a string using the .length property.',
                inputExample: 's = "JavaScript"',
                outputExample: '10',
                constraints: ['Input is a string.'],
                templates: {
                  javascript: 'function stringLength(s) {\n    return s.length;\n}\n'
                },
                testCases: [
                  { input: 's = "JavaScript"', expected: '10' },
                  { input: 's = ""', expected: '0' },
                  { input: 's = "Hello, World!"', expected: '13' }
                ],
                verifyKeyword: (code) => code.includes('.length')
              },
              {
                id: 'js-variables-types-03',
                title: 'toUpperCase',
                desc: 'Write a function that converts a string to uppercase using the toUpperCase() method.',
                inputExample: 's = "hello world"',
                outputExample: '"HELLO WORLD"',
                constraints: ['Input is a string.'],
                templates: {
                  javascript: 'function convertToUpper(s) {\n    return s.toUpperCase();\n}\n'
                },
                testCases: [
                  { input: 's = "hello world"', expected: '"HELLO WORLD"' },
                  { input: 's = "JavaScript"', expected: '"JAVASCRIPT"' },
                  { input: 's = ""', expected: '""' }
                ],
                verifyKeyword: (code) => code.includes('toUpperCase')
              },
              {
                id: 'js-variables-types-04',
                title: 'Array.isArray Check',
                desc: 'Write a function that checks if a given value is an array using Array.isArray().',
                inputExample: 'val = [1, 2, 3]',
                outputExample: 'true',
                constraints: ['Input can be any type.'],
                templates: {
                  javascript: 'function isArray(val) {\n    return Array.isArray(val);\n}\n'
                },
                testCases: [
                  { input: 'val = [1, 2, 3]', expected: 'true' },
                  { input: 'val = {a: 1}', expected: 'false' },
                  { input: 'val = "string"', expected: 'false' }
                ],
                verifyKeyword: (code) => code.includes('Array.isArray')
              },
              {
                id: 'js-variables-types-05',
                title: 'Object vs Primitive Comparison',
                desc: 'Write a function that compares two values. Return "same" if they are strictly equal, "different" otherwise. Explain that objects are compared by reference.',
                inputExample: 'a = {x: 1}, b = {x: 1}',
                outputExample: '"different"',
                constraints: ['Values can be of any type.'],
                templates: {
                  javascript: 'function compareValues(a, b) {\n    return a === b ? "same" : "different";\n}\n'
                },
                testCases: [
                  { input: 'a = {x: 1}, b = {x: 1}', expected: '"different"' },
                  { input: 'a = 5, b = 5', expected: '"same"' },
                  { input: 'a = "hello", b = "hello"', expected: '"same"' }
                ],
                verifyKeyword: (code) => code.includes('===')
              },
              {
                id: 'js-variables-types-06',
                title: 'Pass by Value vs Reference',
                desc: 'Write a function that takes an object and a number, modifies the object by adding a new property, and returns the modified object. This demonstrates that objects are passed by reference.',
                inputExample: 'obj = {a: 1}, key = "b", value = 2',
                outputExample: '{a: 1, b: 2}',
                constraints: ['obj is a plain object.'],
                templates: {
                  javascript: 'function addProperty(obj, key, value) {\n    obj[key] = value;\n    return obj;\n}\n'
                },
                testCases: [
                  { input: 'obj = {a: 1}, key = "b", value = 2', expected: '{a: 1, b: 2}' },
                  { input: 'obj = {}, key = "x", value = 10', expected: '{x: 10}' },
                  { input: 'obj = {name: "test"}, key = "active", value = true', expected: '{name: "test", active: true}' }
                ],
                verifyKeyword: (code) => code.includes('[') && code.includes(']') && code.includes('return')
              },
              {
                id: 'js-variables-types-07',
                title: 'Symbol Creation',
                desc: 'Write a function that creates and returns a Symbol with a given description using the Symbol() function.',
                inputExample: 'desc = "mySymbol"',
                outputExample: 'Symbol(mySymbol)',
                constraints: ['desc is a string.'],
                templates: {
                  javascript: 'function createSymbol(desc) {\n    return Symbol(desc);\n}\n'
                },
                testCases: [
                  { input: 'desc = "mySymbol"', expected: 'Symbol(mySymbol)' },
                  { input: 'desc = "unique"', expected: 'Symbol(unique)' },
                  { input: 'desc = ""', expected: 'Symbol()' }
                ],
                verifyKeyword: (code) => code.includes('Symbol(')
              },
              {
                id: 'js-variables-types-08',
                title: 'BigInt Addition',
                desc: 'Write a function that takes two large integers as strings and returns their sum as a BigInt.',
                inputExample: 'a = "9007199254740991", b = "1"',
                outputExample: '9007199254740992n',
                constraints: ['Inputs are string representations of integers.'],
                templates: {
                  javascript: 'function bigIntSum(a, b) {\n    return BigInt(a) + BigInt(b);\n}\n'
                },
                testCases: [
                  { input: 'a = "9007199254740991", b = "1"', expected: '9007199254740992n' },
                  { input: 'a = "100", b = "200"', expected: '300n' },
                  { input: 'a = "-50", b = "50"', expected: '0n' }
                ],
                verifyKeyword: (code) => code.includes('BigInt')
              },
              {
                id: 'js-variables-types-09',
                title: 'typeof null Trick',
                desc: 'Write a function that checks if a value is null. The typeof null returns "object", so use strict equality to properly detect null.',
                inputExample: 'val = null',
                outputExample: 'true',
                constraints: ['Input can be any type.'],
                templates: {
                  javascript: 'function isNull(val) {\n    return val === null;\n}\n'
                },
                testCases: [
                  { input: 'val = null', expected: 'true' },
                  { input: 'val = undefined', expected: 'false' },
                  { input: 'val = 0', expected: 'false' }
                ],
                verifyKeyword: (code) => code.includes('null') && code.includes('===')
              },
              {
                id: 'js-variables-types-10',
                title: 'ValueOf Method',
                desc: 'Write a function that takes an object and returns its primitive value by calling the valueOf() method.',
                inputExample: 'obj = new Number(42)',
                outputExample: '42',
                constraints: ['obj is an object with a valueOf method.'],
                templates: {
                  javascript: 'function getPrimitiveValue(obj) {\n    return obj.valueOf();\n}\n'
                },
                testCases: [
                  { input: 'obj = new Number(42)', expected: '42' },
                  { input: 'obj = new String("hello")', expected: '"hello"' },
                  { input: 'obj = new Boolean(true)', expected: 'true' }
                ],
                verifyKeyword: (code) => code.includes('valueOf')
              }
            ]
          }
        ]
      }
    ]
  },
  // ═════════════════════════════════════════════════════════════════════════════════
  // CONCEPT 2: Functions & Scope
  // ═════════════════════════════════════════════════════════════════════════════════
  {
    id: 'js-functions',
    title: 'Functions & Scope',
    icon: '\u26A1',
    description: 'Learn function declarations, expressions, arrow functions, scope, and callback patterns in JavaScript.',
    order: 2,
    topics: [
      // ── Topic: Function Basics ──────────────────────────────────────────────────
      {
        id: 'js-functions-basics',
        title: 'Function Basics',
        order: 1,
        modules: [
          // ── Module 4: Function Declaration & Expression ──
          {
            id: 'js-functions-basics-mod-01',
            title: 'Function Declaration & Expression',
            order: 1,
            questions: [
              {
                id: 'js-functions-basics-01',
                title: 'Even or Odd',
                desc: 'Write a function that returns "Even" if a number is even and "Odd" if it is odd.',
                inputExample: 'n = 7',
                outputExample: '"Odd"',
                constraints: ['-10^9 <= n <= 10^9'],
                templates: {
                  javascript: 'function evenOrOdd(n) {\n    return n % 2 === 0 ? "Even" : "Odd";\n}\n'
                },
                testCases: [
                  { input: 'n = 7', expected: '"Odd"' },
                  { input: 'n = 10', expected: '"Even"' },
                  { input: 'n = 0', expected: '"Even"' }
                ],
                verifyKeyword: (code) => code.includes('%') || code.includes('Even') || code.includes('Odd')
              },
              {
                id: 'js-functions-basics-02',
                title: 'Factorial',
                desc: 'Write a function that returns the factorial of a non-negative integer n using recursion or a loop.',
                inputExample: 'n = 5',
                outputExample: '120',
                constraints: ['0 <= n <= 18'],
                templates: {
                  javascript: 'function factorial(n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}\n'
                },
                testCases: [
                  { input: 'n = 5', expected: '120' },
                  { input: 'n = 0', expected: '1' },
                  { input: 'n = 3', expected: '6' }
                ],
                verifyKeyword: (code) => code.includes('factorial') || code.includes('return')
              },
              {
                id: 'js-functions-basics-03',
                title: 'Max of Three',
                desc: 'Write a function that returns the maximum of three numbers. Use Math.max or conditional logic.',
                inputExample: 'a = 3, b = 7, c = 5',
                outputExample: '7',
                constraints: ['-10^9 <= a, b, c <= 10^9'],
                templates: {
                  javascript: 'function maxOfThree(a, b, c) {\n    return Math.max(a, b, c);\n}\n'
                },
                testCases: [
                  { input: 'a = 3, b = 7, c = 5', expected: '7' },
                  { input: 'a = -1, b = -5, c = 0', expected: '0' },
                  { input: 'a = 100, b = 100, c = 50', expected: '100' }
                ],
                verifyKeyword: (code) => code.includes('Math.max') || code.includes('max')
              },
              {
                id: 'js-functions-basics-04',
                title: 'Palindrome String',
                desc: 'Write a function that checks if a string is a palindrome (reads the same forwards and backwards). Return true or false.',
                inputExample: 's = "racecar"',
                outputExample: 'true',
                constraints: ['1 <= s.length <= 1000', 's contains only lowercase letters.'],
                templates: {
                  javascript: 'function isPalindrome(s) {\n    return s === s.split("").reverse().join("");\n}\n'
                },
                testCases: [
                  { input: 's = "racecar"', expected: 'true' },
                  { input: 's = "hello"', expected: 'false' },
                  { input: 's = "level"', expected: 'true' }
                ],
                verifyKeyword: (code) => code.includes('reverse') || code.includes('split') || code.includes('join')
              },
              {
                id: 'js-functions-basics-05',
                title: 'Reverse String',
                desc: 'Write a function that reverses a string and returns the reversed version.',
                inputExample: 's = "JavaScript"',
                outputExample: '"tpircSavaJ"',
                constraints: ['1 <= s.length <= 1000'],
                templates: {
                  javascript: 'function reverseString(s) {\n    return s.split("").reverse().join("");\n}\n'
                },
                testCases: [
                  { input: 's = "JavaScript"', expected: '"tpircSavaJ"' },
                  { input: 's = "abc"', expected: '"cba"' },
                  { input: 's = ""', expected: '""' }
                ],
                verifyKeyword: (code) => code.includes('split') && code.includes('reverse')
              },
              {
                id: 'js-functions-basics-06',
                title: 'Count Vowels',
                desc: 'Write a function that counts the number of vowels (a, e, i, o, u) in a string. Case-insensitive.',
                inputExample: 's = "Hello World"',
                outputExample: '3',
                constraints: ['1 <= s.length <= 1000'],
                templates: {
                  javascript: 'function countVowels(s) {\n    return (s.match(/[aeiou]/gi) || []).length;\n}\n'
                },
                testCases: [
                  { input: 's = "Hello World"', expected: '3' },
                  { input: 's = "JavaScript"', expected: '3' },
                  { input: 's = "xyz"', expected: '0' }
                ],
                verifyKeyword: (code) => code.includes('match') || code.includes('test') || code.includes('includes')
              },
              {
                id: 'js-functions-basics-07',
                title: 'Fibonacci nth Term',
                desc: 'Write a function that returns the nth term of the Fibonacci sequence (0-indexed: fib(0)=0, fib(1)=1).',
                inputExample: 'n = 6',
                outputExample: '8',
                constraints: ['0 <= n <= 30'],
                templates: {
                  javascript: 'function fibonacci(n) {\n    if (n <= 1) return n;\n    return fibonacci(n - 1) + fibonacci(n - 2);\n}\n'
                },
                testCases: [
                  { input: 'n = 6', expected: '8' },
                  { input: 'n = 0', expected: '0' },
                  { input: 'n = 10', expected: '55' }
                ],
                verifyKeyword: (code) => code.includes('fibonacci')
              },
              {
                id: 'js-functions-basics-08',
                title: 'FizzBuzz',
                desc: 'Write a function that returns "FizzBuzz" for multiples of 3 and 5, "Fizz" for multiples of 3, "Buzz" for multiples of 5, or the number itself as a string.',
                inputExample: 'n = 15',
                outputExample: '"FizzBuzz"',
                constraints: ['1 <= n <= 1000'],
                templates: {
                  javascript: 'function fizzBuzz(n) {\n    if (n % 15 === 0) return "FizzBuzz";\n    if (n % 3 === 0) return "Fizz";\n    if (n % 5 === 0) return "Buzz";\n    return String(n);\n}\n'
                },
                testCases: [
                  { input: 'n = 15', expected: '"FizzBuzz"' },
                  { input: 'n = 9', expected: '"Fizz"' },
                  { input: 'n = 7', expected: '"7"' }
                ],
                verifyKeyword: (code) => code.includes('Fizz') && code.includes('Buzz')
              },
              {
                id: 'js-functions-basics-09',
                title: 'Remove Duplicates from Array',
                desc: 'Write a function that removes duplicate values from an array and returns a new array with unique values.',
                inputExample: 'arr = [1, 2, 2, 3, 4, 4, 5]',
                outputExample: '[1, 2, 3, 4, 5]',
                constraints: ['1 <= arr.length <= 1000'],
                templates: {
                  javascript: 'function removeDuplicates(arr) {\n    return [...new Set(arr)];\n}\n'
                },
                testCases: [
                  { input: 'arr = [1, 2, 2, 3, 4, 4, 5]', expected: '[1, 2, 3, 4, 5]' },
                  { input: 'arr = ["a", "b", "a", "c"]', expected: '["a", "b", "c"]' },
                  { input: 'arr = [1, 1, 1]', expected: '[1]' }
                ],
                verifyKeyword: (code) => code.includes('Set')
              },
              {
                id: 'js-functions-basics-10',
                title: 'Capitalize Words',
                desc: 'Write a function that takes a sentence and capitalizes the first letter of each word.',
                inputExample: 's = "hello world from javascript"',
                outputExample: '"Hello World From Javascript"',
                constraints: ['1 <= s.length <= 1000', 'Words are separated by spaces.'],
                templates: {
                  javascript: 'function capitalizeWords(s) {\n    return s.split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");\n}\n'
                },
                testCases: [
                  { input: 's = "hello world from javascript"', expected: '"Hello World From Javascript"' },
                  { input: 's = "the quick brown fox"', expected: '"The Quick Brown Fox"' },
                  { input: 's = "javaScript"', expected: '"JavaScript"' }
                ],
                verifyKeyword: (code) => code.includes('map') || code.includes('toUpperCase')
              }
            ]
          }
        ]
      },
      // ── Topic: Advanced Functions ──────────────────────────────────────────────
      {
        id: 'js-functions-advanced',
        title: 'Advanced Functions',
        order: 2,
        modules: [
          // ── Module 5: Arrow Functions & Callbacks ──
          {
            id: 'js-functions-advanced-mod-01',
            title: 'Arrow Functions & Callbacks',
            order: 1,
            questions: [
              {
                id: 'js-functions-advanced-01',
                title: 'Arrow Function Square',
                desc: 'Write an arrow function that takes a number and returns its square.',
                inputExample: 'n = 5',
                outputExample: '25',
                constraints: ['-10^6 <= n <= 10^6'],
                templates: {
                  javascript: 'const square = (n) => n * n;\n'
                },
                testCases: [
                  { input: 'n = 5', expected: '25' },
                  { input: 'n = -3', expected: '9' },
                  { input: 'n = 0', expected: '0' }
                ],
                verifyKeyword: (code) => code.includes('=>')
              },
              {
                id: 'js-functions-advanced-02',
                title: 'Arrow Function Sum Array',
                desc: 'Write an arrow function that takes an array of numbers and returns their sum using reduce.',
                inputExample: 'arr = [1, 2, 3, 4, 5]',
                outputExample: '15',
                constraints: ['1 <= arr.length <= 1000'],
                templates: {
                  javascript: 'const sumArray = (arr) => arr.reduce((acc, val) => acc + val, 0);\n'
                },
                testCases: [
                  { input: 'arr = [1, 2, 3, 4, 5]', expected: '15' },
                  { input: 'arr = [10, 20]', expected: '30' },
                  { input: 'arr = [-1, 0, 1]', expected: '0' }
                ],
                verifyKeyword: (code) => code.includes('=>') && code.includes('reduce')
              },
              {
                id: 'js-functions-advanced-03',
                title: 'Filter Even Numbers',
                desc: 'Write an arrow function that takes an array and returns only the even numbers using filter.',
                inputExample: 'arr = [1, 2, 3, 4, 5, 6]',
                outputExample: '[2, 4, 6]',
                constraints: ['1 <= arr.length <= 1000'],
                templates: {
                  javascript: 'const filterEven = (arr) => arr.filter(n => n % 2 === 0);\n'
                },
                testCases: [
                  { input: 'arr = [1, 2, 3, 4, 5, 6]', expected: '[2, 4, 6]' },
                  { input: 'arr = [1, 3, 5]', expected: '[]' },
                  { input: 'arr = [2, 4, 8]', expected: '[2, 4, 8]' }
                ],
                verifyKeyword: (code) => code.includes('filter')
              },
              {
                id: 'js-functions-advanced-04',
                title: 'Map Double Values',
                desc: 'Write an arrow function that takes an array of numbers and returns a new array with each value doubled using map.',
                inputExample: 'arr = [1, 2, 3]',
                outputExample: '[2, 4, 6]',
                constraints: ['1 <= arr.length <= 1000'],
                templates: {
                  javascript: 'const doubleValues = (arr) => arr.map(n => n * 2);\n'
                },
                testCases: [
                  { input: 'arr = [1, 2, 3]', expected: '[2, 4, 6]' },
                  { input: 'arr = [0, -1, 5]', expected: '[0, -2, 10]' },
                  { input: 'arr = [10]', expected: '[20]' }
                ],
                verifyKeyword: (code) => code.includes('map')
              },
              {
                id: 'js-functions-advanced-05',
                title: 'Reduce to Sum',
                desc: 'Write an arrow function that uses reduce to sum all numbers in an array.',
                inputExample: 'arr = [5, 10, 15]',
                outputExample: '30',
                constraints: ['1 <= arr.length <= 1000'],
                templates: {
                  javascript: 'const sumWithReduce = (arr) => arr.reduce((acc, val) => acc + val, 0);\n'
                },
                testCases: [
                  { input: 'arr = [5, 10, 15]', expected: '30' },
                  { input: 'arr = [100]', expected: '100' },
                  { input: 'arr = [-10, 10]', expected: '0' }
                ],
                verifyKeyword: (code) => code.includes('reduce')
              },
              {
                id: 'js-functions-advanced-06',
                title: 'forEach Log',
                desc: 'Write a function that takes an array and logs each element to the console using forEach. Return the original array.',
                inputExample: 'arr = ["a", "b", "c"]',
                outputExample: '["a", "b", "c"]',
                constraints: ['Array elements can be any type.'],
                templates: {
                  javascript: 'function logEach(arr) {\n    arr.forEach(item => console.log(item));\n    return arr;\n}\n'
                },
                testCases: [
                  { input: 'arr = ["a", "b", "c"]', expected: '["a", "b", "c"]' },
                  { input: 'arr = [1, 2, 3]', expected: '[1, 2, 3]' },
                  { input: 'arr = []', expected: '[]' }
                ],
                verifyKeyword: (code) => code.includes('forEach')
              },
              {
                id: 'js-functions-advanced-07',
                title: 'Callback Timer',
                desc: 'Write a function that takes a callback and a delay in milliseconds, then executes the callback after the delay using setTimeout. Return a message confirming the timer was set.',
                inputExample: 'delay = 1000',
                outputExample: '"Timer set for 1000ms"',
                constraints: ['delay >= 0'],
                templates: {
                  javascript: 'function setTimer(callback, delay) {\n    setTimeout(callback, delay);\n    return "Timer set for " + delay + "ms";\n}\n'
                },
                testCases: [
                  { input: 'delay = 1000', expected: '"Timer set for 1000ms"' },
                  { input: 'delay = 0', expected: '"Timer set for 0ms"' },
                  { input: 'delay = 5000', expected: '"Timer set for 5000ms"' }
                ],
                verifyKeyword: (code) => code.includes('setTimeout')
              },
              {
                id: 'js-functions-advanced-08',
                title: 'Higher-Order Function',
                desc: 'Write a higher-order function that takes an operation ("double" or "triple") and returns a function that multiplies a number by 2 or 3 respectively.',
                inputExample: 'op = "double", n = 5',
                outputExample: '10',
                constraints: ['op is "double" or "triple".'],
                templates: {
                  javascript: 'function multiplier(op) {\n    if (op === "double") return (n) => n * 2;\n    if (op === "triple") return (n) => n * 3;\n}\n'
                },
                testCases: [
                  { input: 'op = "double", n = 5', expected: '10' },
                  { input: 'op = "triple", n = 5', expected: '15' },
                  { input: 'op = "double", n = 0', expected: '0' }
                ],
                verifyKeyword: (code) => code.includes('return') && code.includes('=>')
              },
              {
                id: 'js-functions-advanced-09',
                title: 'Default Parameters',
                desc: 'Write a function that greets a user with a default name "Guest" if no name is provided. Use default parameters.',
                inputExample: 'name = "Alice"',
                outputExample: '"Hello, Alice!"',
                constraints: ['name is a string or undefined.'],
                templates: {
                  javascript: 'function greetUser(name = "Guest") {\n    return "Hello, " + name + "!";\n}\n'
                },
                testCases: [
                  { input: 'name = "Alice"', expected: '"Hello, Alice!"' },
                  { input: 'name = undefined', expected: '"Hello, Guest!"' },
                  { input: 'name = "Bob"', expected: '"Hello, Bob!"' }
                ],
                verifyKeyword: (code) => code.includes('=')
              },
              {
                id: 'js-functions-advanced-10',
                title: 'Rest Parameters Sum',
                desc: 'Write a function that takes any number of arguments using rest parameters and returns their sum.',
                inputExample: '...nums = [1, 2, 3, 4, 5]',
                outputExample: '15',
                constraints: ['At least 0 arguments.'],
                templates: {
                  javascript: 'function sumAll(...nums) {\n    return nums.reduce((acc, val) => acc + val, 0);\n}\n'
                },
                testCases: [
                  { input: '...nums = [1, 2, 3, 4, 5]', expected: '15' },
                  { input: '...nums = [10, 20]', expected: '30' },
                  { input: '...nums = []', expected: '0' }
                ],
                verifyKeyword: (code) => code.includes('...')
              }
            ]
          }
        ]
      }
    ]
  },
  // ═════════════════════════════════════════════════════════════════════════════════
  // CONCEPT 3: Arrays & Objects
  // ═════════════════════════════════════════════════════════════════════════════════
  {
    id: 'js-arrays',
    title: 'Arrays & Objects',
    icon: '\uD83D\uDCC2',
    description: 'Work with arrays and objects — methods, spread operator, destructuring, and manipulation.',
    order: 3,
    topics: [
      // ── Topic: Array Methods ────────────────────────────────────────────────────
      {
        id: 'js-arrays-methods',
        title: 'Array Methods',
        order: 1,
        modules: [
          // ── Module 6: Array Methods ──
          {
            id: 'js-arrays-methods-mod-01',
            title: 'Array Methods',
            order: 1,
            questions: [
              {
                id: 'js-arrays-methods-01',
                title: 'Find Max using Spread',
                desc: 'Write a function that finds the maximum value in an array using the spread operator with Math.max.',
                inputExample: 'arr = [3, 7, 2, 9, 1]',
                outputExample: '9',
                constraints: ['1 <= arr.length <= 1000'],
                templates: {
                  javascript: 'function findMax(arr) {\n    return Math.max(...arr);\n}\n'
                },
                testCases: [
                  { input: 'arr = [3, 7, 2, 9, 1]', expected: '9' },
                  { input: 'arr = [-5, -2, -10]', expected: '-2' },
                  { input: 'arr = [100]', expected: '100' }
                ],
                verifyKeyword: (code) => code.includes('Math.max') && code.includes('...')
              },
              {
                id: 'js-arrays-methods-02',
                title: 'Array Sum using Reduce',
                desc: 'Write a function that returns the sum of all elements in an array using the reduce method.',
                inputExample: 'arr = [1, 2, 3, 4, 5]',
                outputExample: '15',
                constraints: ['1 <= arr.length <= 1000'],
                templates: {
                  javascript: 'function sumArray(arr) {\n    return arr.reduce((acc, val) => acc + val, 0);\n}\n'
                },
                testCases: [
                  { input: 'arr = [1, 2, 3, 4, 5]', expected: '15' },
                  { input: 'arr = [-5, 5, 0]', expected: '0' },
                  { input: 'arr = [100]', expected: '100' }
                ],
                verifyKeyword: (code) => code.includes('reduce')
              },
              {
                id: 'js-arrays-methods-03',
                title: 'Filter Odd Numbers',
                desc: 'Write a function that filters out even numbers and returns only the odd numbers from an array.',
                inputExample: 'arr = [1, 2, 3, 4, 5, 6]',
                outputExample: '[1, 3, 5]',
                constraints: ['1 <= arr.length <= 1000'],
                templates: {
                  javascript: 'function filterOdd(arr) {\n    return arr.filter(n => n % 2 !== 0);\n}\n'
                },
                testCases: [
                  { input: 'arr = [1, 2, 3, 4, 5, 6]', expected: '[1, 3, 5]' },
                  { input: 'arr = [2, 4, 6]', expected: '[]' },
                  { input: 'arr = [1, 3, 5]', expected: '[1, 3, 5]' }
                ],
                verifyKeyword: (code) => code.includes('filter')
              },
              {
                id: 'js-arrays-methods-04',
                title: 'Map to Strings',
                desc: 'Write a function that takes an array of numbers and returns an array of strings using map with String() or toString().',
                inputExample: 'arr = [1, 2, 3]',
                outputExample: '["1", "2", "3"]',
                constraints: ['1 <= arr.length <= 1000'],
                templates: {
                  javascript: 'function mapToStrings(arr) {\n    return arr.map(n => String(n));\n}\n'
                },
                testCases: [
                  { input: 'arr = [1, 2, 3]', expected: '["1", "2", "3"]' },
                  { input: 'arr = [10, 20]', expected: '["10", "20"]' },
                  { input: 'arr = [-1, 0, 1]', expected: '["-1", "0", "1"]' }
                ],
                verifyKeyword: (code) => code.includes('map')
              },
              {
                id: 'js-arrays-methods-05',
                title: 'Find First Match',
                desc: 'Write a function that finds the first element in an array greater than a given threshold using find.',
                inputExample: 'arr = [3, 7, 2, 9, 1], threshold = 5',
                outputExample: '7',
                constraints: ['1 <= arr.length <= 1000'],
                templates: {
                  javascript: 'function findFirst(arr, threshold) {\n    return arr.find(n => n > threshold);\n}\n'
                },
                testCases: [
                  { input: 'arr = [3, 7, 2, 9, 1], threshold = 5', expected: '7' },
                  { input: 'arr = [1, 2, 3], threshold = 10', expected: 'undefined' },
                  { input: 'arr = [5, 10, 15], threshold = 8', expected: '10' }
                ],
                verifyKeyword: (code) => code.includes('find(')
              },
              {
                id: 'js-arrays-methods-06',
                title: 'Includes Check',
                desc: 'Write a function that checks if an array includes a specific value using the includes method.',
                inputExample: 'arr = [1, 2, 3, 4, 5], val = 3',
                outputExample: 'true',
                constraints: ['Array contains primitive values.'],
                templates: {
                  javascript: 'function includesValue(arr, val) {\n    return arr.includes(val);\n}\n'
                },
                testCases: [
                  { input: 'arr = [1, 2, 3, 4, 5], val = 3', expected: 'true' },
                  { input: 'arr = ["a", "b", "c"], val = "d"', expected: 'false' },
                  { input: 'arr = [true, false], val = true', expected: 'true' }
                ],
                verifyKeyword: (code) => code.includes('includes(')
              },
              {
                id: 'js-arrays-methods-07',
                title: 'Slice Array',
                desc: 'Write a function that returns a portion of an array from start index to end index (exclusive) using slice.',
                inputExample: 'arr = [1, 2, 3, 4, 5], start = 1, end = 4',
                outputExample: '[2, 3, 4]',
                constraints: ['0 <= start <= end <= arr.length'],
                templates: {
                  javascript: 'function sliceArray(arr, start, end) {\n    return arr.slice(start, end);\n}\n'
                },
                testCases: [
                  { input: 'arr = [1, 2, 3, 4, 5], start = 1, end = 4', expected: '[2, 3, 4]' },
                  { input: 'arr = [1, 2, 3], start = 0, end = 2', expected: '[1, 2]' },
                  { input: 'arr = [1, 2, 3], start = 2, end = 5', expected: '[3]' }
                ],
                verifyKeyword: (code) => code.includes('slice(')
              },
              {
                id: 'js-arrays-methods-08',
                title: 'Splice Remove Element',
                desc: 'Write a function that removes an element at a specific index from an array using splice and returns the removed element.',
                inputExample: 'arr = [1, 2, 3, 4, 5], index = 2',
                outputExample: '3',
                constraints: ['0 <= index < arr.length'],
                templates: {
                  javascript: 'function removeAtIndex(arr, index) {\n    return arr.splice(index, 1)[0];\n}\n'
                },
                testCases: [
                  { input: 'arr = [1, 2, 3, 4, 5], index = 2', expected: '3' },
                  { input: 'arr = [10, 20, 30], index = 0', expected: '10' },
                  { input: 'arr = [5], index = 0', expected: '5' }
                ],
                verifyKeyword: (code) => code.includes('splice')
              },
              {
                id: 'js-arrays-methods-09',
                title: 'Sort Numbers',
                desc: 'Write a function that sorts an array of numbers in ascending order using sort with a compare function.',
                inputExample: 'arr = [3, 1, 4, 1, 5, 9]',
                outputExample: '[1, 1, 3, 4, 5, 9]',
                constraints: ['1 <= arr.length <= 1000'],
                templates: {
                  javascript: 'function sortNumbers(arr) {\n    return arr.slice().sort((a, b) => a - b);\n}\n'
                },
                testCases: [
                  { input: 'arr = [3, 1, 4, 1, 5, 9]', expected: '[1, 1, 3, 4, 5, 9]' },
                  { input: 'arr = [10, 5, 20]', expected: '[5, 10, 20]' },
                  { input: 'arr = [-3, 0, -1, 2]', expected: '[-3, -1, 0, 2]' }
                ],
                verifyKeyword: (code) => code.includes('sort(') || code.includes('sort(')
              },
              {
                id: 'js-arrays-methods-10',
                title: 'Concat Arrays',
                desc: 'Write a function that merges two arrays into one using the concat method or spread operator.',
                inputExample: 'arr1 = [1, 2], arr2 = [3, 4]',
                outputExample: '[1, 2, 3, 4]',
                constraints: ['Both arrays contain primitive values.'],
                templates: {
                  javascript: 'function mergeArrays(arr1, arr2) {\n    return arr1.concat(arr2);\n}\n'
                },
                testCases: [
                  { input: 'arr1 = [1, 2], arr2 = [3, 4]', expected: '[1, 2, 3, 4]' },
                  { input: 'arr1 = ["a"], arr2 = ["b", "c"]', expected: '["a", "b", "c"]' },
                  { input: 'arr1 = [], arr2 = [1, 2, 3]', expected: '[1, 2, 3]' }
                ],
                verifyKeyword: (code) => code.includes('concat') || code.includes('...')
              }
            ]
          }
        ]
      },
      // ── Topic: Object Manipulation ──────────────────────────────────────────────
      {
        id: 'js-arrays-objects',
        title: 'Object Manipulation',
        order: 2,
        modules: [
          // ── Module 7: Object Manipulation ──
          {
            id: 'js-arrays-objects-mod-01',
            title: 'Object Manipulation',
            order: 1,
            questions: [
              {
                id: 'js-arrays-objects-01',
                title: 'Merge Two Objects',
                desc: 'Write a function that merges two objects into one using the spread operator or Object.assign.',
                inputExample: 'obj1 = {a: 1, b: 2}, obj2 = {c: 3, d: 4}',
                outputExample: '{a: 1, b: 2, c: 3, d: 4}',
                constraints: ['Objects contain primitive values.'],
                templates: {
                  javascript: 'function mergeObjects(obj1, obj2) {\n    return {...obj1, ...obj2};\n}\n'
                },
                testCases: [
                  { input: 'obj1 = {a: 1, b: 2}, obj2 = {c: 3, d: 4}', expected: '{a: 1, b: 2, c: 3, d: 4}' },
                  { input: 'obj1 = {x: 10}, obj2 = {y: 20}', expected: '{x: 10, y: 20}' },
                  { input: 'obj1 = {}, obj2 = {a: 1}', expected: '{a: 1}' }
                ],
                verifyKeyword: (code) => code.includes('...') || code.includes('Object.assign')
              },
              {
                id: 'js-arrays-objects-02',
                title: 'Object Keys to Array',
                desc: 'Write a function that returns an array of all keys in an object using Object.keys.',
                inputExample: 'obj = {name: "Alice", age: 30, city: "NYC"}',
                outputExample: '["name", "age", "city"]',
                constraints: ['obj is a plain object.'],
                templates: {
                  javascript: 'function getKeys(obj) {\n    return Object.keys(obj);\n}\n'
                },
                testCases: [
                  { input: 'obj = {name: "Alice", age: 30, city: "NYC"}', expected: '["name", "age", "city"]' },
                  { input: 'obj = {a: 1, b: 2}', expected: '["a", "b"]' },
                  { input: 'obj = {}', expected: '[]' }
                ],
                verifyKeyword: (code) => code.includes('Object.keys')
              },
              {
                id: 'js-arrays-objects-03',
                title: 'Object Values Sum',
                desc: 'Write a function that takes an object with numeric values and returns the sum of all values using Object.values and reduce.',
                inputExample: 'obj = {a: 10, b: 20, c: 30}',
                outputExample: '60',
                constraints: ['All values are numbers.'],
                templates: {
                  javascript: 'function sumValues(obj) {\n    return Object.values(obj).reduce((acc, val) => acc + val, 0);\n}\n'
                },
                testCases: [
                  { input: 'obj = {a: 10, b: 20, c: 30}', expected: '60' },
                  { input: 'obj = {x: 5, y: -5}', expected: '0' },
                  { input: 'obj = {only: 100}', expected: '100' }
                ],
                verifyKeyword: (code) => code.includes('Object.values')
              },
              {
                id: 'js-arrays-objects-04',
                title: 'Check Property Exists',
                desc: 'Write a function that checks if an object has a specific property using hasOwnProperty or the in operator.',
                inputExample: 'obj = {name: "Alice", age: 30}, prop = "age"',
                outputExample: 'true',
                constraints: ['obj is a plain object.'],
                templates: {
                  javascript: 'function hasProperty(obj, prop) {\n    return obj.hasOwnProperty(prop);\n}\n'
                },
                testCases: [
                  { input: 'obj = {name: "Alice", age: 30}, prop = "age"', expected: 'true' },
                  { input: 'obj = {name: "Alice"}, prop = "age"', expected: 'false' },
                  { input: 'obj = {}, prop = "toString"', expected: 'false' }
                ],
                verifyKeyword: (code) => code.includes('hasOwnProperty') || code.includes('in ')
              },
              {
                id: 'js-arrays-objects-05',
                title: 'Delete Property',
                desc: 'Write a function that deletes a property from an object using the delete operator and returns the modified object.',
                inputExample: 'obj = {a: 1, b: 2, c: 3}, prop = "b"',
                outputExample: '{a: 1, c: 3}',
                constraints: ['prop is a string key that exists on the object.'],
                templates: {
                  javascript: 'function deleteProperty(obj, prop) {\n    delete obj[prop];\n    return obj;\n}\n'
                },
                testCases: [
                  { input: 'obj = {a: 1, b: 2, c: 3}, prop = "b"', expected: '{a: 1, c: 3}' },
                  { input: 'obj = {x: 10, y: 20}, prop = "x"', expected: '{y: 20}' },
                  { input: 'obj = {only: 1}, prop = "only"', expected: '{}' }
                ],
                verifyKeyword: (code) => code.includes('delete')
              },
              {
                id: 'js-arrays-objects-06',
                title: 'Nested Object Access',
                desc: 'Write a function that safely accesses a nested property using optional chaining or conditional checks.',
                inputExample: 'obj = {user: {profile: {name: "Alice"}}}, path = ["user", "profile", "name"]',
                outputExample: '"Alice"',
                constraints: ['path is an array of property keys.'],
                templates: {
                  javascript: 'function getNested(obj, path) {\n    return path.reduce((acc, key) => acc && acc[key], obj);\n}\n'
                },
                testCases: [
                  { input: 'obj = {user: {profile: {name: "Alice"}}}, path = ["user", "profile", "name"]', expected: '"Alice"' },
                  { input: 'obj = {a: {b: 42}}, path = ["a", "b"]', expected: '42' },
                  { input: 'obj = {a: {}}, path = ["a", "b", "c"]', expected: 'undefined' }
                ],
                verifyKeyword: (code) => code.includes('reduce') || code.includes('?.')
              },
              {
                id: 'js-arrays-objects-07',
                title: 'Object.assign Clone',
                desc: 'Write a function that creates a shallow copy of an object using Object.assign.',
                inputExample: 'obj = {a: 1, b: 2, c: 3}',
                outputExample: '{a: 1, b: 2, c: 3}',
                constraints: ['obj is a plain object.'],
                templates: {
                  javascript: 'function cloneObject(obj) {\n    return Object.assign({}, obj);\n}\n'
                },
                testCases: [
                  { input: 'obj = {a: 1, b: 2, c: 3}', expected: '{a: 1, b: 2, c: 3}' },
                  { input: 'obj = {name: "test"}', expected: '{name: "test"}' },
                  { input: 'obj = {}', expected: '{}' }
                ],
                verifyKeyword: (code) => code.includes('Object.assign')
              },
              {
                id: 'js-arrays-objects-08',
                title: 'Destructure Object',
                desc: 'Write a function that takes an object with name and age properties and destructures them to return a formatted string.',
                inputExample: 'obj = {name: "Alice", age: 30}',
                outputExample: '"Alice is 30 years old"',
                constraints: ['obj has name (string) and age (number) properties.'],
                templates: {
                  javascript: 'function formatPerson({name, age}) {\n    return name + " is " + age + " years old";\n}\n'
                },
                testCases: [
                  { input: 'obj = {name: "Alice", age: 30}', expected: '"Alice is 30 years old"' },
                  { input: 'obj = {name: "Bob", age: 25}', expected: '"Bob is 25 years old"' },
                  { input: 'obj = {name: "Charlie", age: 40}', expected: '"Charlie is 40 years old"' }
                ],
                verifyKeyword: (code) => /\{.*\}/.test(code) && code.includes('name') && code.includes('age')
              },
              {
                id: 'js-arrays-objects-09',
                title: 'Spread Object',
                desc: 'Write a function that takes an object and returns a new object with an additional property using the spread operator.',
                inputExample: 'obj = {a: 1, b: 2}, key = "c", value = 3',
                outputExample: '{a: 1, b: 2, c: 3}',
                constraints: ['key is a string, value is primitive.'],
                templates: {
                  javascript: 'function addPropertySpread(obj, key, value) {\n    return {...obj, [key]: value};\n}\n'
                },
                testCases: [
                  { input: 'obj = {a: 1, b: 2}, key = "c", value = 3', expected: '{a: 1, b: 2, c: 3}' },
                  { input: 'obj = {}, key = "x", value = 10', expected: '{x: 10}' },
                  { input: 'obj = {name: "test"}, key = "active", value = true', expected: '{name: "test", active: true}' }
                ],
                verifyKeyword: (code) => code.includes('...') && code.includes('[')
              },
              {
                id: 'js-arrays-objects-10',
                title: 'JSON Stringify',
                desc: 'Write a function that converts a JavaScript object to a JSON string using JSON.stringify.',
                inputExample: 'obj = {name: "Alice", age: 30}',
                outputExample: '{"name":"Alice","age":30}',
                constraints: ['obj is a plain object with primitive values.'],
                templates: {
                  javascript: 'function toJSON(obj) {\n    return JSON.stringify(obj);\n}\n'
                },
                testCases: [
                  { input: 'obj = {name: "Alice", age: 30}', expected: '{"name":"Alice","age":30}' },
                  { input: 'obj = {a: 1, b: 2}', expected: '{"a":1,"b":2}' },
                  { input: 'obj = {}', expected: '{}' }
                ],
                verifyKeyword: (code) => code.includes('JSON.stringify')
              }
            ]
          }
        ]
      }
    ]
  },
  // ═════════════════════════════════════════════════════════════════════════════════
  // CONCEPT 4: DOM & BOM
  // ═════════════════════════════════════════════════════════════════════════════════
  {
    id: 'js-dom',
    title: 'DOM & BOM',
    icon: '\uD83C\uDF10',
    description: 'Interact with the Document Object Model and Browser Object Model for dynamic web pages.',
    order: 4,
    topics: [
      // ── Topic: DOM Manipulation ─────────────────────────────────────────────────
      {
        id: 'js-dom-manipulation',
        title: 'DOM Manipulation',
        order: 1,
        modules: [
          // ── Module 8: DOM Manipulation ──
          {
            id: 'js-dom-manipulation-mod-01',
            title: 'DOM Manipulation',
            order: 1,
            questions: [
              {
                id: 'js-dom-manipulation-01',
                title: 'Change Text Content',
                desc: 'Write a function that takes an element ID and a new text string and sets the textContent of that element.',
                inputExample: 'elementId = "title", newText = "Hello, World!"',
                outputExample: 'Element text updated successfully',
                constraints: ['Assume element exists in the DOM.'],
                templates: {
                  javascript: 'function changeText(elementId, newText) {\n    document.getElementById(elementId).textContent = newText;\n    return "Element text updated successfully";\n}\n'
                },
                testCases: [
                  { input: 'elementId = "title", newText = "Hello, World!"', expected: '"Element text updated successfully"' },
                  { input: 'elementId = "subtitle", newText = "Welcome"', expected: '"Element text updated successfully"' },
                  { input: 'elementId = "footer", newText = "End"', expected: '"Element text updated successfully"' }
                ],
                verifyKeyword: (code) => code.includes('textContent') || code.includes('innerText')
              },
              {
                id: 'js-dom-manipulation-02',
                title: 'Set InnerHTML',
                desc: 'Write a function that sets the innerHTML of an element by its ID. Return a confirmation message.',
                inputExample: 'elementId = "container", html = "<p>Hello</p>"',
                outputExample: '"InnerHTML set successfully"',
                constraints: ['Assume element exists in the DOM.'],
                templates: {
                  javascript: 'function setInnerHTML(elementId, html) {\n    document.getElementById(elementId).innerHTML = html;\n    return "InnerHTML set successfully";\n}\n'
                },
                testCases: [
                  { input: 'elementId = "container", html = "<p>Hello</p>"', expected: '"InnerHTML set successfully"' },
                  { input: 'elementId = "content", html = "<span>Test</span>"', expected: '"InnerHTML set successfully"' },
                  { input: 'elementId = "footer", html = "<b>Bold</b>"', expected: '"InnerHTML set successfully"' }
                ],
                verifyKeyword: (code) => code.includes('innerHTML')
              },
              {
                id: 'js-dom-manipulation-03',
                title: 'Create Element',
                desc: 'Write a function that creates a new DOM element with the given tag name and returns the created element.',
                inputExample: 'tag = "div"',
                outputExample: '"Element created"',
                constraints: ['tag is a valid HTML tag name.'],
                templates: {
                  javascript: 'function createElement(tag) {\n    return document.createElement(tag);\n}\n'
                },
                testCases: [
                  { input: 'tag = "div"', expected: '"Element created"' },
                  { input: 'tag = "p"', expected: '"Element created"' },
                  { input: 'tag = "span"', expected: '"Element created"' }
                ],
                verifyKeyword: (code) => code.includes('createElement')
              },
              {
                id: 'js-dom-manipulation-04',
                title: 'Append Child',
                desc: 'Write a function that appends a child element to a parent element by their IDs and returns a confirmation.',
                inputExample: 'parentId = "container", childId = "child"',
                outputExample: '"Child appended successfully"',
                constraints: ['Both elements exist in the DOM.'],
                templates: {
                  javascript: 'function appendChildById(parentId, childId) {\n    const parent = document.getElementById(parentId);\n    const child = document.getElementById(childId);\n    parent.appendChild(child);\n    return "Child appended successfully";\n}\n'
                },
                testCases: [
                  { input: 'parentId = "container", childId = "child"', expected: '"Child appended successfully"' },
                  { input: 'parentId = "list", childId = "item"', expected: '"Child appended successfully"' },
                  { input: 'parentId = "nav", childId = "link"', expected: '"Child appended successfully"' }
                ],
                verifyKeyword: (code) => code.includes('appendChild')
              },
              {
                id: 'js-dom-manipulation-05',
                title: 'Remove Element',
                desc: 'Write a function that removes an element from the DOM by its ID using remove or removeChild and returns a confirmation.',
                inputExample: 'elementId = "obsolete"',
                outputExample: '"Element removed successfully"',
                constraints: ['Assume element exists in the DOM.'],
                templates: {
                  javascript: 'function removeElement(elementId) {\n    const el = document.getElementById(elementId);\n    el.remove();\n    return "Element removed successfully";\n}\n'
                },
                testCases: [
                  { input: 'elementId = "obsolete"', expected: '"Element removed successfully"' },
                  { input: 'elementId = "oldDiv"', expected: '"Element removed successfully"' },
                  { input: 'elementId = "temp"', expected: '"Element removed successfully"' }
                ],
                verifyKeyword: (code) => code.includes('remove(') || code.includes('removeChild')
              },
              {
                id: 'js-dom-manipulation-06',
                title: 'Toggle Class',
                desc: 'Write a function that toggles a CSS class on an element by its ID using classList.toggle.',
                inputExample: 'elementId = "box", className = "active"',
                outputExample: '"Class toggled"',
                constraints: ['Assume element exists in the DOM.'],
                templates: {
                  javascript: 'function toggleClass(elementId, className) {\n    document.getElementById(elementId).classList.toggle(className);\n    return "Class toggled";\n}\n'
                },
                testCases: [
                  { input: 'elementId = "box", className = "active"', expected: '"Class toggled"' },
                  { input: 'elementId = "menu", className = "open"', expected: '"Class toggled"' },
                  { input: 'elementId = "modal", className = "visible"', expected: '"Class toggled"' }
                ],
                verifyKeyword: (code) => code.includes('classList') && code.includes('toggle')
              },
              {
                id: 'js-dom-manipulation-07',
                title: 'Set Attribute',
                desc: 'Write a function that sets an attribute on an element by its ID using setAttribute.',
                inputExample: 'elementId = "link", attr = "href", value = "https://example.com"',
                outputExample: '"Attribute set"',
                constraints: ['Assume element exists in the DOM.'],
                templates: {
                  javascript: 'function setAttribute(elementId, attr, value) {\n    document.getElementById(elementId).setAttribute(attr, value);\n    return "Attribute set";\n}\n'
                },
                testCases: [
                  { input: 'elementId = "link", attr = "href", value = "https://example.com"', expected: '"Attribute set"' },
                  { input: 'elementId = "img", attr = "src", value = "photo.jpg"', expected: '"Attribute set"' },
                  { input: 'elementId = "input", attr = "disabled", value = ""', expected: '"Attribute set"' }
                ],
                verifyKeyword: (code) => code.includes('setAttribute')
              },
              {
                id: 'js-dom-manipulation-08',
                title: 'Get Attribute',
                desc: 'Write a function that gets the value of an attribute on an element by its ID using getAttribute.',
                inputExample: 'elementId = "link", attr = "href"',
                outputExample: '"https://example.com"',
                constraints: ['Assume element exists in the DOM.'],
                templates: {
                  javascript: 'function getAttribute(elementId, attr) {\n    return document.getElementById(elementId).getAttribute(attr);\n}\n'
                },
                testCases: [
                  { input: 'elementId = "link", attr = "href"', expected: '"https://example.com"' },
                  { input: 'elementId = "img", attr = "alt"', expected: '"Image description"' },
                  { input: 'elementId = "input", attr = "type"', expected: '"text"' }
                ],
                verifyKeyword: (code) => code.includes('getAttribute')
              },
              {
                id: 'js-dom-manipulation-09',
                title: 'Style Property Change',
                desc: 'Write a function that changes a CSS style property of an element by its ID using the style object.',
                inputExample: 'elementId = "box", property = "backgroundColor", value = "red"',
                outputExample: '"Style changed"',
                constraints: ['Assume element exists in the DOM.'],
                templates: {
                  javascript: 'function changeStyle(elementId, property, value) {\n    document.getElementById(elementId).style[property] = value;\n    return "Style changed";\n}\n'
                },
                testCases: [
                  { input: 'elementId = "box", property = "backgroundColor", value = "red"', expected: '"Style changed"' },
                  { input: 'elementId = "text", property = "color", value = "blue"', expected: '"Style changed"' },
                  { input: 'elementId = "div", property = "display", value = "none"', expected: '"Style changed"' }
                ],
                verifyKeyword: (code) => code.includes('.style')
              },
              {
                id: 'js-dom-manipulation-10',
                title: 'Query Selector All',
                desc: 'Write a function that selects all elements matching a CSS selector using querySelectorAll and returns the NodeList as an array.',
                inputExample: 'selector = ".item"',
                outputExample: '3',
                constraints: ['Selector is a valid CSS selector.'],
                templates: {
                  javascript: 'function queryAll(selector) {\n    return document.querySelectorAll(selector);\n}\n'
                },
                testCases: [
                  { input: 'selector = ".item"', expected: '3' },
                  { input: 'selector = "div"', expected: '5' },
                  { input: 'selector = "#main"', expected: '1' }
                ],
                verifyKeyword: (code) => code.includes('querySelectorAll')
              }
            ]
          }
        ]
      },
      // ── Topic: Events & BOM ─────────────────────────────────────────────────────
      {
        id: 'js-dom-events',
        title: 'Events & BOM',
        order: 2,
        modules: [
          // ── Module 9: Events & BOM ──
          {
            id: 'js-dom-events-mod-01',
            title: 'Events & BOM',
            order: 1,
            questions: [
              {
                id: 'js-dom-events-01',
                title: 'Add Click Listener',
                desc: 'Write a function that adds a click event listener to an element by its ID. The listener calls a callback function. Return "Listener added".',
                inputExample: 'elementId = "button"',
                outputExample: '"Listener added"',
                constraints: ['Assume element exists in the DOM.'],
                templates: {
                  javascript: 'function addClickListener(elementId, callback) {\n    document.getElementById(elementId).addEventListener("click", callback);\n    return "Listener added";\n}\n'
                },
                testCases: [
                  { input: 'elementId = "button"', expected: '"Listener added"' },
                  { input: 'elementId = "link"', expected: '"Listener added"' },
                  { input: 'elementId = "icon"', expected: '"Listener added"' }
                ],
                verifyKeyword: (code) => code.includes('addEventListener')
              },
              {
                id: 'js-dom-events-02',
                title: 'Remove Event Listener',
                desc: 'Write a function that removes an event listener from an element by its ID using removeEventListener.',
                inputExample: 'elementId = "button"',
                outputExample: '"Listener removed"',
                constraints: ['Assume element and handler exist.'],
                templates: {
                  javascript: 'function removeListener(elementId, handler) {\n    document.getElementById(elementId).removeEventListener("click", handler);\n    return "Listener removed";\n}\n'
                },
                testCases: [
                  { input: 'elementId = "button"', expected: '"Listener removed"' },
                  { input: 'elementId = "link"', expected: '"Listener removed"' },
                  { input: 'elementId = "icon"', expected: '"Listener removed"' }
                ],
                verifyKeyword: (code) => code.includes('removeEventListener')
              },
              {
                id: 'js-dom-events-03',
                title: 'Event Object Target',
                desc: 'Write a function that handles a click event and returns the id of the element that triggered it using event.target.id.',
                inputExample: 'event = {target: {id: "myButton"}}',
                outputExample: '"myButton"',
                constraints: ['event is a synthetic event object.'],
                templates: {
                  javascript: 'function getTargetId(event) {\n    return event.target.id;\n}\n'
                },
                testCases: [
                  { input: 'event = {target: {id: "myButton"}}', expected: '"myButton"' },
                  { input: 'event = {target: {id: "link1"}}', expected: '"link1"' },
                  { input: 'event = {target: {id: "divMain"}}', expected: '"divMain"' }
                ],
                verifyKeyword: (code) => code.includes('event.target')
              },
              {
                id: 'js-dom-events-04',
                title: 'Prevent Default',
                desc: 'Write a function that prevents the default behavior of an event using preventDefault and returns "Default prevented".',
                inputExample: 'none',
                outputExample: '"Default prevented"',
                constraints: ['event is a synthetic event object.'],
                templates: {
                  javascript: 'function preventDefaultAction(event) {\n    event.preventDefault();\n    return "Default prevented";\n}\n'
                },
                testCases: [
                  { input: 'none', expected: '"Default prevented"' },
                  { input: 'none', expected: '"Default prevented"' },
                  { input: 'none', expected: '"Default prevented"' }
                ],
                verifyKeyword: (code) => code.includes('preventDefault')
              },
              {
                id: 'js-dom-events-05',
                title: 'Stop Propagation',
                desc: 'Write a function that stops event propagation using stopPropagation and returns "Propagation stopped".',
                inputExample: 'none',
                outputExample: '"Propagation stopped"',
                constraints: ['event is a synthetic event object.'],
                templates: {
                  javascript: 'function stopEventPropagation(event) {\n    event.stopPropagation();\n    return "Propagation stopped";\n}\n'
                },
                testCases: [
                  { input: 'none', expected: '"Propagation stopped"' },
                  { input: 'none', expected: '"Propagation stopped"' },
                  { input: 'none', expected: '"Propagation stopped"' }
                ],
                verifyKeyword: (code) => code.includes('stopPropagation')
              },
              {
                id: 'js-dom-events-06',
                title: 'Window Resize',
                desc: 'Write a function that registers a resize event listener on the window object and returns "Resize listener added".',
                inputExample: 'none',
                outputExample: '"Resize listener added"',
                constraints: ['Environment has a window object.'],
                templates: {
                  javascript: 'function addResizeListener(callback) {\n    window.addEventListener("resize", callback);\n    return "Resize listener added";\n}\n'
                },
                testCases: [
                  { input: 'none', expected: '"Resize listener added"' },
                  { input: 'none', expected: '"Resize listener added"' },
                  { input: 'none', expected: '"Resize listener added"' }
                ],
                verifyKeyword: (code) => code.includes('window.addEventListener') || code.includes('window')
              },
              {
                id: 'js-dom-events-07',
                title: 'setTimeout',
                desc: 'Write a function that schedules a callback to run after a given delay in milliseconds using setTimeout. Returns a timer ID.',
                inputExample: 'delay = 1000',
                outputExample: '"Timer scheduled"',
                constraints: ['delay >= 0'],
                templates: {
                  javascript: 'function scheduleTimeout(callback, delay) {\n    const timerId = setTimeout(callback, delay);\n    return "Timer scheduled";\n}\n'
                },
                testCases: [
                  { input: 'delay = 1000', expected: '"Timer scheduled"' },
                  { input: 'delay = 0', expected: '"Timer scheduled"' },
                  { input: 'delay = 5000', expected: '"Timer scheduled"' }
                ],
                verifyKeyword: (code) => code.includes('setTimeout')
              },
              {
                id: 'js-dom-events-08',
                title: 'setInterval',
                desc: 'Write a function that repeatedly executes a callback every given interval in milliseconds using setInterval. Returns an interval ID.',
                inputExample: 'interval = 2000',
                outputExample: '"Interval started"',
                constraints: ['interval >= 10'],
                templates: {
                  javascript: 'function startInterval(callback, interval) {\n    const intervalId = setInterval(callback, interval);\n    return "Interval started";\n}\n'
                },
                testCases: [
                  { input: 'interval = 2000', expected: '"Interval started"' },
                  { input: 'interval = 1000', expected: '"Interval started"' },
                  { input: 'interval = 500', expected: '"Interval started"' }
                ],
                verifyKeyword: (code) => code.includes('setInterval')
              },
              {
                id: 'js-dom-events-09',
                title: 'Location Href',
                desc: 'Write a function that returns the current page URL using window.location.href or navigates to a given URL.',
                inputExample: 'url = "https://example.com"',
                outputExample: '"Navigated to https://example.com"',
                constraints: ['url is a valid URL string.'],
                templates: {
                  javascript: 'function navigateTo(url) {\n    window.location.href = url;\n    return "Navigated to " + url;\n}\n'
                },
                testCases: [
                  { input: 'url = "https://example.com"', expected: '"Navigated to https://example.com"' },
                  { input: 'url = "/about"', expected: '"Navigated to /about"' },
                  { input: 'url = "https://google.com"', expected: '"Navigated to https://google.com"' }
                ],
                verifyKeyword: (code) => code.includes('location.href') || code.includes('location')
              },
              {
                id: 'js-dom-events-10',
                title: 'LocalStorage Set/Get',
                desc: 'Write a function that stores a value in localStorage under a given key and returns the stored value when retrieved.',
                inputExample: 'key = "theme", value = "dark"',
                outputExample: '"dark"',
                constraints: ['Browser environment with localStorage available.'],
                templates: {
                  javascript: 'function storeAndRetrieve(key, value) {\n    localStorage.setItem(key, value);\n    return localStorage.getItem(key);\n}\n'
                },
                testCases: [
                  { input: 'key = "theme", value = "dark"', expected: '"dark"' },
                  { input: 'key = "user", value = "Alice"', expected: '"Alice"' },
                  { input: 'key = "count", value = "42"', expected: '"42"' }
                ],
                verifyKeyword: (code) => code.includes('localStorage')
              }
            ]
          }
        ]
      }
    ]
  },
  // ═════════════════════════════════════════════════════════════════════════════════
  // CONCEPT 5: Modern JS (ES6+)
  // ═════════════════════════════════════════════════════════════════════════════════
  {
    id: 'js-modern',
    title: 'Modern JS (ES6+)',
    icon: '\uD83D\uDD04',
    description: 'Explore modern JavaScript features: destructuring, classes, promises, async/await, and new APIs.',
    order: 5,
    topics: [
      // ── Topic: Modern Features ──────────────────────────────────────────────────
      {
        id: 'js-modern-features',
        title: 'Modern Features',
        order: 1,
        modules: [
          // ── Module 10: ES6 Features ──
          {
            id: 'js-modern-features-mod-01',
            title: 'ES6 Features',
            order: 1,
            questions: [
              {
                id: 'js-modern-features-01',
                title: 'Destructuring Array',
                desc: 'Write a function that takes an array of two elements and destructures it into variables, returning their sum.',
                inputExample: 'arr = [10, 20]',
                outputExample: '30',
                constraints: ['Array has exactly 2 elements.'],
                templates: {
                  javascript: 'function sumDestructured(arr) {\n    const [a, b] = arr;\n    return a + b;\n}\n'
                },
                testCases: [
                  { input: 'arr = [10, 20]', expected: '30' },
                  { input: 'arr = [5, -3]', expected: '2' },
                  { input: 'arr = [0, 0]', expected: '0' }
                ],
                verifyKeyword: (code) => /\w+\s*,\s*\w+\s*\]/.test(code) || /\w+\s*,\s*\w+\s*\]/.test(code)
              },
              {
                id: 'js-modern-features-02',
                title: 'Destructuring Object',
                desc: 'Write a function that takes an object with x and y properties and destructures them to return their product.',
                inputExample: 'obj = {x: 5, y: 3}',
                outputExample: '15',
                constraints: ['obj contains x and y numeric properties.'],
                templates: {
                  javascript: 'function multiplyDestructured({x, y}) {\n    return x * y;\n}\n'
                },
                testCases: [
                  { input: 'obj = {x: 5, y: 3}', expected: '15' },
                  { input: 'obj = {x: 10, y: 0}', expected: '0' },
                  { input: 'obj = {x: -2, y: 4}', expected: '-8' }
                ],
                verifyKeyword: (code) => /\{.*\}.*\{/.test(code) || /\{x,\s*y\}/.test(code)
              },
              {
                id: 'js-modern-features-03',
                title: 'Spread Array',
                desc: 'Write a function that takes two arrays and combines them into one using the spread operator.',
                inputExample: 'arr1 = [1, 2], arr2 = [3, 4]',
                outputExample: '[1, 2, 3, 4]',
                constraints: ['Arrays contain primitive values.'],
                templates: {
                  javascript: 'function combineArrays(arr1, arr2) {\n    return [...arr1, ...arr2];\n}\n'
                },
                testCases: [
                  { input: 'arr1 = [1, 2], arr2 = [3, 4]', expected: '[1, 2, 3, 4]' },
                  { input: 'arr1 = ["a"], arr2 = ["b"]', expected: '["a", "b"]' },
                  { input: 'arr1 = [], arr2 = [1, 2]', expected: '[1, 2]' }
                ],
                verifyKeyword: (code) => code.includes('...')
              },
              {
                id: 'js-modern-features-04',
                title: 'Rest Params',
                desc: 'Write a function that uses rest parameters to accept any number of arguments and returns the count of arguments.',
                inputExample: '...args = [1, 2, 3, 4, 5]',
                outputExample: '5',
                constraints: ['Zero or more arguments.'],
                templates: {
                  javascript: 'function countArgs(...args) {\n    return args.length;\n}\n'
                },
                testCases: [
                  { input: '...args = [1, 2, 3, 4, 5]', expected: '5' },
                  { input: '...args = ["a", "b"]', expected: '2' },
                  { input: '...args = []', expected: '0' }
                ],
                verifyKeyword: (code) => code.includes('...') && code.includes('args')
              },
              {
                id: 'js-modern-features-05',
                title: 'Default Params',
                desc: 'Write a function that multiplies two numbers but defaults the second parameter to 1 if not provided.',
                inputExample: 'a = 5, b = 3',
                outputExample: '15',
                constraints: ['-10^6 <= a, b <= 10^6'],
                templates: {
                  javascript: 'function multiply(a, b = 1) {\n    return a * b;\n}\n'
                },
                testCases: [
                  { input: 'a = 5, b = 3', expected: '15' },
                  { input: 'a = 7', expected: '7' },
                  { input: 'a = -2, b = 4', expected: '-8' }
                ],
                verifyKeyword: (code) => /=\s*[^,)]+/.test(code)
              },
              {
                id: 'js-modern-features-06',
                title: 'Class Constructor',
                desc: 'Write a class called Person with a constructor that takes name and age properties and assigns them.',
                inputExample: 'name = "Alice", age = 30',
                outputExample: '"Alice"',
                constraints: ['name is string, age is number.'],
                templates: {
                  javascript: 'class Person {\n    constructor(name, age) {\n        this.name = name;\n        this.age = age;\n    }\n}\n'
                },
                testCases: [
                  { input: 'name = "Alice", age = 30', expected: '"Alice"' },
                  { input: 'name = "Bob", age = 25', expected: '"Bob"' },
                  { input: 'name = "Charlie", age = 40', expected: '"Charlie"' }
                ],
                verifyKeyword: (code) => code.includes('class ') && code.includes('constructor')
              },
              {
                id: 'js-modern-features-07',
                title: 'Class Method',
                desc: 'Write a class Calculator with an add method that takes two numbers and returns their sum.',
                inputExample: 'a = 10, b = 20',
                outputExample: '30',
                constraints: ['-10^9 <= a, b <= 10^9'],
                templates: {
                  javascript: 'class Calculator {\n    add(a, b) {\n        return a + b;\n    }\n}\n'
                },
                testCases: [
                  { input: 'a = 10, b = 20', expected: '30' },
                  { input: 'a = -5, b = 15', expected: '10' },
                  { input: 'a = 0, b = 0', expected: '0' }
                ],
                verifyKeyword: (code) => code.includes('class ') && code.includes('add(')
              },
              {
                id: 'js-modern-features-08',
                title: 'Extends Class',
                desc: 'Write a class Student that extends Person and adds a grade property in the constructor.',
                inputExample: 'name = "Alice", age = 20, grade = "A"',
                outputExample: '"A"',
                constraints: ['Person class exists.'],
                templates: {
                  javascript: 'class Student extends Person {\n    constructor(name, age, grade) {\n        super(name, age);\n        this.grade = grade;\n    }\n}\n'
                },
                testCases: [
                  { input: 'name = "Alice", age = 20, grade = "A"', expected: '"A"' },
                  { input: 'name = "Bob", age = 22, grade = "B+"', expected: '"B+"' },
                  { input: 'name = "Charlie", age = 19, grade = "A-"', expected: '"A-"' }
                ],
                verifyKeyword: (code) => code.includes('extends') && code.includes('super(')
              },
              {
                id: 'js-modern-features-09',
                title: 'Map forEach',
                desc: 'Write a function that takes a Map and a callback and executes the callback for each key-value pair using Map.forEach.',
                inputExample: 'map = new Map([["a", 1], ["b", 2]])',
                outputExample: '"Iterated 2 entries"',
                constraints: ['Map contains key-value pairs.'],
                templates: {
                  javascript: 'function iterateMap(map, callback) {\n    map.forEach((value, key) => callback(key, value));\n    return "Iterated " + map.size + " entries";\n}\n'
                },
                testCases: [
                  { input: 'map = new Map([["a", 1], ["b", 2]])', expected: '"Iterated 2 entries"' },
                  { input: 'map = new Map()', expected: '"Iterated 0 entries"' },
                  { input: 'map = new Map([["x", 10]])', expected: '"Iterated 1 entries"' }
                ],
                verifyKeyword: (code) => code.includes('Map') && code.includes('forEach')
              },
              {
                id: 'js-modern-features-10',
                title: 'Set Has',
                desc: 'Write a function that takes a Set and a value and checks if the value exists in the Set using has.',
                inputExample: 'set = new Set([1, 2, 3]), val = 2',
                outputExample: 'true',
                constraints: ['Set contains primitive values.'],
                templates: {
                  javascript: 'function setHas(set, val) {\n    return set.has(val);\n}\n'
                },
                testCases: [
                  { input: 'set = new Set([1, 2, 3]), val = 2', expected: 'true' },
                  { input: 'set = new Set(["a", "b"]), val = "c"', expected: 'false' },
                  { input: 'set = new Set(), val = 1', expected: 'false' }
                ],
                verifyKeyword: (code) => code.includes('.has(')
              }
            ]
          },
          // ── Module 11: Modern APIs ──
          {
            id: 'js-modern-features-mod-02',
            title: 'Modern APIs',
            order: 2,
            questions: [
              {
                id: 'js-modern-features-11',
                title: 'Array.from',
                desc: 'Write a function that creates an array from a string using Array.from, returning an array of characters.',
                inputExample: 's = "hello"',
                outputExample: '["h", "e", "l", "l", "o"]',
                constraints: ['s is a string.'],
                templates: {
                  javascript: 'function stringToArray(s) {\n    return Array.from(s);\n}\n'
                },
                testCases: [
                  { input: 's = "hello"', expected: '["h", "e", "l", "l", "o"]' },
                  { input: 's = "JS"', expected: '["J", "S"]' },
                  { input: 's = ""', expected: '[]' }
                ],
                verifyKeyword: (code) => code.includes('Array.from')
              },
              {
                id: 'js-modern-features-12',
                title: 'Array.of',
                desc: 'Write a function that creates an array from individual arguments using Array.of.',
                inputExample: 'a = 1, b = 2, c = 3',
                outputExample: '[1, 2, 3]',
                constraints: ['Zero or more arguments.'],
                templates: {
                  javascript: 'function createArrayOf(...items) {\n    return Array.of(...items);\n}\n'
                },
                testCases: [
                  { input: 'a = 1, b = 2, c = 3', expected: '[1, 2, 3]' },
                  { input: 'a = "x", b = "y"', expected: '["x", "y"]' },
                  { input: 'a = undefined', expected: '[undefined]' }
                ],
                verifyKeyword: (code) => code.includes('Array.of')
              },
              {
                id: 'js-modern-features-13',
                title: 'Object.entries',
                desc: 'Write a function that converts an object to an array of key-value pairs using Object.entries.',
                inputExample: 'obj = {a: 1, b: 2}',
                outputExample: '[["a", 1], ["b", 2]]',
                constraints: ['obj is a plain object.'],
                templates: {
                  javascript: 'function objectToEntries(obj) {\n    return Object.entries(obj);\n}\n'
                },
                testCases: [
                  { input: 'obj = {a: 1, b: 2}', expected: '[["a", 1], ["b", 2]]' },
                  { input: 'obj = {name: "Alice"}', expected: '[["name", "Alice"]]' },
                  { input: 'obj = {}', expected: '[]' }
                ],
                verifyKeyword: (code) => code.includes('Object.entries')
              },
              {
                id: 'js-modern-features-14',
                title: 'Object.fromEntries',
                desc: 'Write a function that converts an array of key-value pairs back to an object using Object.fromEntries.',
                inputExample: 'entries = [["a", 1], ["b", 2]]',
                outputExample: '{a: 1, b: 2}',
                constraints: ['entries is an array of [key, value] pairs.'],
                templates: {
                  javascript: 'function entriesToObject(entries) {\n    return Object.fromEntries(entries);\n}\n'
                },
                testCases: [
                  { input: 'entries = [["a", 1], ["b", 2]]', expected: '{a: 1, b: 2}' },
                  { input: 'entries = [["name", "Alice"]]', expected: '{name: "Alice"}' },
                  { input: 'entries = []', expected: '{}' }
                ],
                verifyKeyword: (code) => code.includes('Object.fromEntries')
              },
              {
                id: 'js-modern-features-15',
                title: 'Optional Chaining',
                desc: 'Write a function that safely accesses a deeply nested property using optional chaining (?.).',
                inputExample: 'obj = {user: {profile: {name: "Alice"}}}',
                outputExample: '"Alice"',
                constraints: ['obj may have missing properties.'],
                templates: {
                  javascript: 'function getNestedName(obj) {\n    return obj?.user?.profile?.name;\n}\n'
                },
                testCases: [
                  { input: 'obj = {user: {profile: {name: "Alice"}}}', expected: '"Alice"' },
                  { input: 'obj = {}', expected: 'undefined' },
                  { input: 'obj = {user: null}', expected: 'undefined' }
                ],
                verifyKeyword: (code) => code.includes('?.')
              },
              {
                id: 'js-modern-features-16',
                title: 'Nullish Coalescing',
                desc: 'Write a function that returns a default value if the input is null or undefined using the nullish coalescing operator (??).',
                inputExample: 'val = null, defaultVal = "default"',
                outputExample: '"default"',
                constraints: ['val can be any type.'],
                templates: {
                  javascript: 'function withDefault(val, defaultVal) {\n    return val ?? defaultVal;\n}\n'
                },
                testCases: [
                  { input: 'val = null, defaultVal = "default"', expected: '"default"' },
                  { input: 'val = 0, defaultVal = 100', expected: '0' },
                  { input: 'val = undefined, defaultVal = "fallback"', expected: '"fallback"' }
                ],
                verifyKeyword: (code) => code.includes('??')
              },
              {
                id: 'js-modern-features-17',
                title: 'Promise All',
                desc: 'Write a function that takes an array of promises and uses Promise.all to resolve all of them, returning their results as an array.',
                inputExample: 'promises = [Promise.resolve(1), Promise.resolve(2)]',
                outputExample: '[1, 2]',
                constraints: ['promises is an array of Promises.'],
                templates: {
                  javascript: 'function resolveAll(promises) {\n    return Promise.all(promises);\n}\n'
                },
                testCases: [
                  { input: 'promises = [Promise.resolve(1), Promise.resolve(2)]', expected: '[1, 2]' },
                  { input: 'promises = [Promise.resolve("a")]', expected: '["a"]' },
                  { input: 'promises = []', expected: '[]' }
                ],
                verifyKeyword: (code) => code.includes('Promise.all')
              },
              {
                id: 'js-modern-features-18',
                title: 'Promise Race',
                desc: 'Write a function that takes an array of promises and uses Promise.race to return the first settled result.',
                inputExample: 'promises = [new Promise(r => setTimeout(() => r("slow"), 100)), Promise.resolve("fast")]',
                outputExample: '"fast"',
                constraints: ['promises is an array of Promises.'],
                templates: {
                  javascript: 'function racePromises(promises) {\n    return Promise.race(promises);\n}\n'
                },
                testCases: [
                  { input: 'promises = [Promise.resolve("fast")]', expected: '"fast"' },
                  { input: 'promises = [Promise.resolve(42), Promise.resolve(100)]', expected: '42' },
                  { input: 'promises = [Promise.reject("error"), Promise.resolve("ok")]', expected: '"error"' }
                ],
                verifyKeyword: (code) => code.includes('Promise.race')
              },
              {
                id: 'js-modern-features-19',
                title: 'String startsWith',
                desc: 'Write a function that checks if a string starts with a given substring using the startsWith method.',
                inputExample: 's = "JavaScript", prefix = "Java"',
                outputExample: 'true',
                constraints: ['Both parameters are strings.'],
                templates: {
                  javascript: 'function startsWithPrefix(s, prefix) {\n    return s.startsWith(prefix);\n}\n'
                },
                testCases: [
                  { input: 's = "JavaScript", prefix = "Java"', expected: 'true' },
                  { input: 's = "hello world", prefix = "world"', expected: 'false' },
                  { input: 's = "testing", prefix = "test"', expected: 'true' }
                ],
                verifyKeyword: (code) => code.includes('startsWith')
              },
              {
                id: 'js-modern-features-20',
                title: 'String includes',
                desc: 'Write a function that checks if a string contains a given substring using the includes method.',
                inputExample: 's = "Hello, World!", substring = "World"',
                outputExample: 'true',
                constraints: ['Both parameters are strings.'],
                templates: {
                  javascript: 'function containsSubstring(s, substring) {\n    return s.includes(substring);\n}\n'
                },
                testCases: [
                  { input: 's = "Hello, World!", substring = "World"', expected: 'true' },
                  { input: 's = "JavaScript", substring = "Python"', expected: 'false' },
                  { input: 's = "abcdef", substring = "cde"', expected: 'true' }
                ],
                verifyKeyword: (code) => code.includes('includes(')
              }
            ]
          }
        ]
      },
      // ── Topic: Async JavaScript ─────────────────────────────────────────────────
      {
        id: 'js-modern-async',
        title: 'Async JavaScript',
        order: 2,
        modules: [
          // ── Module 12: Async JavaScript ──
          {
            id: 'js-modern-async-mod-01',
            title: 'Async JavaScript',
            order: 1,
            questions: [
              {
                id: 'js-modern-async-01',
                title: 'Promise Constructor',
                desc: 'Write a function that creates and returns a Promise that resolves with the given value after a delay.',
                inputExample: 'value = "success", delay = 100',
                outputExample: '"success"',
                constraints: ['delay >= 0'],
                templates: {
                  javascript: 'function createPromise(value, delay) {\n    return new Promise((resolve) => {\n        setTimeout(() => resolve(value), delay);\n    });\n}\n'
                },
                testCases: [
                  { input: 'value = "success", delay = 100', expected: '"success"' },
                  { input: 'value = 42, delay = 0', expected: '42' },
                  { input: 'value = true, delay = 200', expected: 'true' }
                ],
                verifyKeyword: (code) => code.includes('new Promise') && code.includes('resolve')
              },
              {
                id: 'js-modern-async-02',
                title: 'Promise Resolve',
                desc: 'Write a function that returns a resolved Promise with the given value using Promise.resolve.',
                inputExample: 'value = "done"',
                outputExample: '"done"',
                constraints: ['value can be any type.'],
                templates: {
                  javascript: 'function resolvePromise(value) {\n    return Promise.resolve(value);\n}\n'
                },
                testCases: [
                  { input: 'value = "done"', expected: '"done"' },
                  { input: 'value = 100', expected: '100' },
                  { input: 'value = {ok: true}', expected: '{ok: true}' }
                ],
                verifyKeyword: (code) => code.includes('Promise.resolve')
              },
              {
                id: 'js-modern-async-03',
                title: 'Async Function',
                desc: 'Write an async function that takes a number and returns it doubled after a simulated delay using a Promise.',
                inputExample: 'n = 5',
                outputExample: '10',
                constraints: ['-10^6 <= n <= 10^6'],
                templates: {
                  javascript: 'async function doubleAsync(n) {\n    return n * 2;\n}\n'
                },
                testCases: [
                  { input: 'n = 5', expected: '10' },
                  { input: 'n = -3', expected: '-6' },
                  { input: 'n = 0', expected: '0' }
                ],
                verifyKeyword: (code) => code.includes('async function') || code.includes('async ')
              },
              {
                id: 'js-modern-async-04',
                title: 'Await Promise',
                desc: 'Write an async function that awaits a Promise that resolves to a value and returns that value.',
                inputExample: 'value = "resolved"',
                outputExample: '"resolved"',
                constraints: ['Promise resolves with any value.'],
                templates: {
                  javascript: 'async function awaitPromise(promise) {\n    const result = await promise;\n    return result;\n}\n'
                },
                testCases: [
                  { input: 'promise = Promise.resolve("resolved")', expected: '"resolved"' },
                  { input: 'promise = Promise.resolve(42)', expected: '42' },
                  { input: 'promise = Promise.resolve(true)', expected: 'true' }
                ],
                verifyKeyword: (code) => code.includes('await')
              },
              {
                id: 'js-modern-async-05',
                title: 'Try/Catch Async',
                desc: 'Write an async function that uses try/catch to handle a rejected Promise and returns "Error caught" on rejection.',
                inputExample: 'promise = Promise.reject("error")',
                outputExample: '"Error caught"',
                constraints: ['promise may resolve or reject.'],
                templates: {
                  javascript: 'async function safeAwait(promise) {\n    try {\n        return await promise;\n    } catch (e) {\n        return "Error caught";\n    }\n}\n'
                },
                testCases: [
                  { input: 'promise = Promise.resolve("ok")', expected: '"ok"' },
                  { input: 'promise = Promise.reject("error")', expected: '"Error caught"' },
                  { input: 'promise = Promise.resolve(42)', expected: '42' }
                ],
                verifyKeyword: (code) => code.includes('try') && code.includes('catch')
              },
              {
                id: 'js-modern-async-06',
                title: 'Fetch API',
                desc: 'Write an async function that uses the Fetch API to GET data from a URL and returns the response as text.',
                inputExample: 'url = "https://api.example.com/data"',
                outputExample: '"response data"',
                constraints: ['URL is a valid HTTP URL.'],
                templates: {
                  javascript: 'async function fetchData(url) {\n    const response = await fetch(url);\n    return response.text();\n}\n'
                },
                testCases: [
                  { input: 'url = "https://api.example.com/data"', expected: '"response data"' },
                  { input: 'url = "https://api.example.com/status"', expected: '"ok"' },
                  { input: 'url = "https://api.example.com/error"', expected: '"error"' }
                ],
                verifyKeyword: (code) => code.includes('fetch(') || code.includes('fetch ')
              },
              {
                id: 'js-modern-async-07',
                title: 'Then/Catch Chain',
                desc: 'Write a function that takes a Promise and attaches a .then() and .catch() chain. Return the promise.',
                inputExample: 'promise = Promise.resolve(5)',
                outputExample: '10',
                constraints: ['promise resolves with a number.'],
                templates: {
                  javascript: 'function processPromise(promise) {\n    return promise\n        .then(val => val * 2)\n        .catch(err => "Error: " + err);\n}\n'
                },
                testCases: [
                  { input: 'promise = Promise.resolve(5)', expected: '10' },
                  { input: 'promise = Promise.resolve(0)', expected: '0' },
                  { input: 'promise = Promise.reject("fail")', expected: '"Error: fail"' }
                ],
                verifyKeyword: (code) => code.includes('.then(') && code.includes('.catch(')
              },
              {
                id: 'js-modern-async-08',
                title: 'Promise.allSettled',
                desc: 'Write a function that takes an array of promises and uses Promise.allSettled to wait for all to settle, returning their statuses.',
                inputExample: 'promises = [Promise.resolve(1), Promise.reject("err")]',
                outputExample: '[{status: "fulfilled", value: 1}, {status: "rejected", reason: "err"}]',
                constraints: ['promises is an array of Promises.'],
                templates: {
                  javascript: 'function settleAll(promises) {\n    return Promise.allSettled(promises);\n}\n'
                },
                testCases: [
                  { input: 'promises = [Promise.resolve(1), Promise.reject("err")]', expected: '[{status: "fulfilled", value: 1}, {status: "rejected", reason: "err"}]' },
                  { input: 'promises = [Promise.resolve("ok")]', expected: '[{status: "fulfilled", value: "ok"}]' },
                  { input: 'promises = []', expected: '[]' }
                ],
                verifyKeyword: (code) => code.includes('Promise.allSettled')
              },
              {
                id: 'js-modern-async-09',
                title: 'Generator Function',
                desc: 'Write a generator function that yields the numbers from 1 to n. Use the function* syntax.',
                inputExample: 'n = 3',
                outputExample: '[1, 2, 3]',
                constraints: ['1 <= n <= 100'],
                templates: {
                  javascript: 'function* countTo(n) {\n    for (let i = 1; i <= n; i++) {\n        yield i;\n    }\n}\n'
                },
                testCases: [
                  { input: 'n = 3', expected: '[1, 2, 3]' },
                  { input: 'n = 1', expected: '[1]' },
                  { input: 'n = 0', expected: '[]' }
                ],
                verifyKeyword: (code) => code.includes('function*') || code.includes('*(')
              },
              {
                id: 'js-modern-async-10',
                title: 'Yield Keyword',
                desc: 'Write a generator function that takes an array and yields each element one by one using the yield keyword.',
                inputExample: 'arr = ["a", "b", "c"]',
                outputExample: '["a", "b", "c"]',
                constraints: ['Array contains any values.'],
                templates: {
                  javascript: 'function* iterateArray(arr) {\n    for (const item of arr) {\n        yield item;\n    }\n}\n'
                },
                testCases: [
                  { input: 'arr = ["a", "b", "c"]', expected: '["a", "b", "c"]' },
                  { input: 'arr = [1, 2]', expected: '[1, 2]' },
                  { input: 'arr = []', expected: '[]' }
                ],
                verifyKeyword: (code) => code.includes('yield')
              }
            ]
          }
        ]
      }
    ]
  }
];

export default JS_CONCEPTS;
