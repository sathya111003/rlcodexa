import { loopsModule } from '../pythonLoops';

const pythonConceptsArena = {
  id: 'python-arena',
  title: 'Python Concepts Arena',
  description: 'Master Python fundamentals through interactive coding challenges',
  modules: [
    {
      id: 'python-basics',
      title: 'Python Basics',
      description: 'Learn the fundamentals of Python programming',
      topics: [
        {
          id: 'variables',
          title: 'Variables & Data Types',
          description: 'Understanding variables and basic data types in Python',
          difficulty: 'Beginner',
          questions: [
            {
              id: 'py-var-01',
              title: 'Variable Assignment',
              description: 'Assign values to variables',
              difficulty: 'Beginner',
              inputExample: 'x = 5, y = 10',
              outputExample: '15',
              testCases: [
                { input: 'x = 5, y = 10', expected: '15' },
                { input: 'x = 20, y = 30', expected: '50' }
              ]
            },
            {
              id: 'py-var-02',
              title: 'String Concatenation',
              description: 'Combine strings together',
              difficulty: 'Beginner',
              inputExample: 's1 = "Hello", s2 = "World"',
              outputExample: '"HelloWorld"',
              testCases: [
                { input: 's1 = "Hello", s2 = "World"', expected: '"HelloWorld"' }
              ]
            }
          ]
        },
        {
          id: 'loops',
          title: 'Loops',
          description: 'Mastering loop structures',
          difficulty: 'Intermediate',
          questions: [
            {
              id: 'py-loop-01',
              title: 'For Loop Basics',
              description: 'Iterate using for loops',
              difficulty: 'Beginner',
              inputExample: 'range(5)',
              outputExample: '[0, 1, 2, 3, 4]',
              testCases: [
                { input: 'range(5)', expected: '[0, 1, 2, 3, 4]' }
              ]
            }
          ]
        }
      ]
    }
  ]
};

export default pythonConceptsArena;
