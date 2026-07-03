const SCHEMA = {
  concept: {
    id: 'string — kebab-case, lang-prefixed (e.g., py-basics)',
    title: 'string — display name',
    icon: 'string — emoji or icon identifier',
    description: 'string — brief overview',
    order: 'number — sort order (1-based)',
    topics: 'array of Topic objects',
  },
  topic: {
    id: 'string — kebab-case, lang+concept-prefixed (e.g., py-basics-variables)',
    title: 'string — display name',
    order: 'number — sort order',
    modules: 'array of Module objects',
  },
  module: {
    id: 'string — kebab-case with mod suffix (e.g., py-basics-variables-mod-01)',
    title: 'string — descriptive name (not "Module 1")',
    order: 'number — sort order',
    questions: 'array of Question objects (exactly 10)',
  },
  question: {
    id: 'string — kebab-case ending with 2-digit zero-padded number (e.g., py-basics-variables-01)',
    title: 'string — short problem title',
    desc: 'string — problem description',
    inputExample: 'string — example input as text',
    outputExample: 'string — expected output as text',
    constraints: 'array of strings — constraints or edge cases',
    templates: 'object — language key to code string (e.g., { python: "def solve():\\n    pass\\n" })',
    testCases: 'array of { input: string, expected: string } objects (≥3 entries)',
    verifyKeyword: 'function — (code: string) => boolean, checks for required patterns',
  },
};

export default SCHEMA;
