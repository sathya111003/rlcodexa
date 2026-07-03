const JS_CONCEPTS = [
  {
    id: 'js-variables',
    title: 'Variables and Data Types',
    icon: '📦',
    description: 'Master JavaScript variables using let, const, var, and understand type coercion.',
    order: 1,
    topics: [
      {
        id: 'js-var-basics',
        title: 'let, const & var',
        order: 1,
        modules: [
          {
            id: 'js-mod-js-var-basics',
            title: 'Module 1',
            order: 1,
            questions: [
              {
                id: 'js-var-1',
                title: 'Swap Two Numbers',
                desc: 'Write a function that swaps two numbers using destructuring assignment.',
                inputExample: 'a = 5, b = 10',
                outputExample: '[10, 5]',
                constraints: ['-10^9 <= a, b <= 10^9'],
                templates: {
                  javascript: `function swap(a, b) {\n    return [b, a];\n}\n`
                },
                verifyKeyword: (code) => code.includes('return')
              },
              {
                id: 'js-var-2',
                title: 'Typeof Check',
                desc: 'Write a function that returns the type of the given value as a string.',
                inputExample: 'val = 42',
                outputExample: '"number"',
                constraints: ['Input can be any JavaScript type.'],
                templates: {
                  javascript: `function getType(val) {\n    return typeof val;\n}\n`
                },
                verifyKeyword: (code) => code.includes('typeof')
              }
            ]
          }
        ]
      },
      {
        id: 'js-coercion',
        title: 'Type Coercion',
        order: 2,
        modules: [
          {
            id: 'js-mod-js-coercion',
            title: 'Module 1',
            order: 1,
            questions: [
              {
                id: 'js-coerce-1',
                title: 'String to Number',
                desc: 'Write a function that converts a string to a number. Return NaN for invalid input.',
                inputExample: 's = "42"',
                outputExample: '42',
                constraints: ['Input is a string.'],
                templates: {
                  javascript: `function toNumber(s) {\n    return Number(s);\n}\n`
                },
                verifyKeyword: (code) => code.includes('Number') || code.includes('parseInt') || code.includes('parseFloat')
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'js-functions',
    title: 'Functions & Arrow Functions',
    icon: '⚡',
    description: 'Learn function declarations, arrow functions, and callback patterns in JavaScript.',
    order: 2,
    topics: [
      {
        id: 'js-func-basics',
        title: 'Function Basics',
        order: 1,
        modules: [
          {
            id: 'js-mod-js-func-basics',
            title: 'Module 1',
            order: 1,
            questions: [
              {
                id: 'js-func-1',
                title: 'Even or Odd',
                desc: 'Write an arrow function that returns "Even" or "Odd".',
                inputExample: 'n = 7',
                outputExample: '"Odd"',
                constraints: ['-10^9 <= n <= 10^9'],
                templates: {
                  javascript: `const evenOrOdd = (n) => n % 2 === 0 ? 'Even' : 'Odd';\n`
                },
                verifyKeyword: (code) => code.includes('=>') || code.includes('%')
              }
            ]
          }
        ]
      },
      {
        id: 'js-callback',
        title: 'Callbacks & Array Methods',
        order: 2,
        modules: [
          {
            id: 'js-mod-js-callback',
            title: 'Module 1',
            order: 1,
            questions: [
              {
                id: 'js-cb-1',
                title: 'Filter Even Numbers',
                desc: 'Write a function that takes an array and returns only the even numbers using the filter method.',
                inputExample: 'arr = [1, 2, 3, 4, 5, 6]',
                outputExample: '[2, 4, 6]',
                constraints: ['1 <= arr.length <= 1000'],
                templates: {
                  javascript: `function filterEven(nums) {\n    return nums.filter(n => n % 2 === 0);\n}\n`
                },
                verifyKeyword: (code) => code.includes('filter')
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'js-arrays-objects',
    title: 'Arrays & Objects',
    icon: '🗂️',
    description: 'Work with arrays and objects — methods, spread operator, destructuring, and manipulation.',
    order: 3,
    topics: [
      {
        id: 'js-array',
        title: 'Array Methods',
        order: 1,
        modules: [
          {
            id: 'js-mod-js-array',
            title: 'Module 1',
            order: 1,
            questions: [
              {
                id: 'js-arr-1',
                title: 'Find Max',
                desc: 'Write a function that finds the maximum value in an array using the spread operator.',
                inputExample: 'arr = [3, 7, 2, 9, 1]',
                outputExample: '9',
                constraints: ['1 <= arr.length <= 1000'],
                templates: {
                  javascript: `function findMax(nums) {\n    return Math.max(...nums);\n}\n`
                },
                verifyKeyword: (code) => code.includes('Math.max') || code.includes('max')
              }
            ]
          }
        ]
      },
      {
        id: 'js-object',
        title: 'Object Manipulation',
        order: 2,
        modules: [
          {
            id: 'js-mod-js-object',
            title: 'Module 1',
            order: 1,
            questions: [
              {
                id: 'js-obj-1',
                title: 'Merge Objects',
                desc: 'Write a function that merges two objects using the spread operator.',
                inputExample: 'obj1 = {a: 1}, obj2 = {b: 2}',
                outputExample: '{a: 1, b: 2}',
                constraints: ['Objects contain primitive values.'],
                templates: {
                  javascript: `function mergeObjects(obj1, obj2) {\n    return {...obj1, ...obj2};\n}\n`
                },
                verifyKeyword: (code) => code.includes('...') || code.includes('spread')
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'js-dom',
    title: 'DOM & BOM',
    icon: '🌐',
    description: 'Interact with the Document Object Model and Browser Object Model.',
    order: 4,
    topics: [
      {
        id: 'js-dom-basics',
        title: 'DOM Manipulation',
        order: 1,
        modules: [
          {
            id: 'js-mod-js-dom-basics',
            title: 'Module 1',
            order: 1,
            questions: [
              {
                id: 'js-dom-1',
                title: 'Change Text Content',
                desc: 'Write a function that changes the text content of an element by its ID.',
                inputExample: 'elementId = "title", newText = "Hello"',
                outputExample: 'Element text updated',
                constraints: ['Assume DOM environment.'],
                templates: {
                  javascript: `function changeText(elementId, newText) {\n    document.getElementById(elementId).textContent = newText;\n}\n`
                },
                verifyKeyword: (code) => code.includes('getElementById') || code.includes('textContent')
              }
            ]
          }
        ]
      }
    ]
  }
];

export default JS_CONCEPTS;
