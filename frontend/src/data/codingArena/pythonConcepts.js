const PYTHON_CONCEPTS = [
  {
    id: 'python-basics-concepts',
    title: 'Python Basics',
    icon: '🐍',
    description: 'Learn the fundamentals of Python programming',
    order: 1,
    topics: [
      {
        id: 'python-basics-topic',
        title: 'Python Basics',
        order: 1,
        modules: [
          {
            id: 'variables',
            title: 'Variables & Data Types',
            order: 1,
            questions: [
              {
                id: 'py-var-01',
                title: 'Variable Assignment',
                desc: 'Assign values to variables',
                difficulty: 'Beginner',
                inputExample: 'x = 5, y = 10',
                outputExample: '15',
                templates: {
                  python: 'def calculate(x, y):\n    return x + y\n'
                },
                testCases: [
                  { input: 'x = 5, y = 10', expected: '15' },
                  { input: 'x = 20, y = 30', expected: '50' }
                ]
              },
              {
                id: 'py-var-02',
                title: 'String Concatenation',
                desc: 'Combine strings together',
                difficulty: 'Beginner',
                inputExample: 's1 = "Hello", s2 = "World"',
                outputExample: '"HelloWorld"',
                templates: {
                  python: 'def concat(s1, s2):\n    return s1 + s2\n'
                },
                testCases: [
                  { input: 's1 = "Hello", s2 = "World"', expected: '"HelloWorld"' }
                ]
              }
            ]
          },
          {
            id: 'loops',
            title: 'Loops',
            order: 2,
            questions: [
              {
                id: 'py-loop-01',
                title: 'For Loop Basics',
                desc: 'Iterate using for loops',
                difficulty: 'Beginner',
                inputExample: 'range(5)',
                outputExample: '[0, 1, 2, 3, 4]',
                templates: {
                  python: 'def loop_range(n):\n    return list(range(n))\n'
                },
                testCases: [
                  { input: '5', expected: '[0, 1, 2, 3, 4]' }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];

export default PYTHON_CONCEPTS;
