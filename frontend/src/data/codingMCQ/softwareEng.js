export const softwareEngModule = {
  id: 'software-eng',
  title: 'Software Engineering',
  icon: '📐',
  subModules: [
    {
      id: 'se-process',
      title: 'SDLC & Process Models',
      groups: [
        {
          id: 'se-process-g1',
          title: 'Module 1',
          questions: [
            { q: 'SDLC stands for:', options: ['Software Development Life Cycle', 'System Design Life Cycle', 'Software Design Life Cycle', 'System Development Life Cycle'], answer: 0 },
            { q: 'The first phase of SDLC is:', options: ['Requirement gathering', 'Design', 'Implementation', 'Testing'], answer: 0 },
            { q: 'Waterfall model is:', options: ['Sequential and linear', 'Iterative', 'Incremental', 'Spiral'], answer: 0 },
            { q: 'Agile methodology emphasizes:', options: ['Iterative development and customer collaboration', 'Fixed requirements', 'Heavy documentation', 'Sequential phases'], answer: 0 },
            { q: 'Scrum master role is:', options: ['Facilitates Scrum process', 'Manages team', 'Writes code', 'Tests product'], answer: 0 },
            { q: 'Sprint in Scrum lasts:', options: ['1-4 weeks', '6 months', '1 year', '1 day'], answer: 0 },
            { q: 'Product backlog is:', options: ['Prioritized list of features', 'Completed tasks', 'Bug list', 'Test cases'], answer: 0 },
            { q: 'Daily stand-up is:', options: ['Short daily team sync meeting', 'Weekly review', 'Monthly planning', 'Yearly assessment'], answer: 0 },
            { q: 'Kanban focuses on:', options: ['Visualizing workflow and limiting WIP', 'Fixed iterations', 'Role definitions', 'Timeboxing'], answer: 0 },
            { q: 'Extreme Programming (XP) practices include:', options: ['Pair programming and TDD', 'Heavy documentation', 'Long planning phases', 'Waterfall phases'], answer: 0 }
          ]
        },
        {
          id: 'se-process-g2',
          title: 'Module 2',
          questions: [
            { q: 'V-model is:', options: ['Verification and Validation model', 'Velocity model', 'Vertical model', 'Virtual model'], answer: 0 },
            { q: 'Spiral model combines:', options: ['Iterative development with risk analysis', 'Waterfall with testing', 'Agile with documentation', 'Prototyping with design'], answer: 0 },
            { q: 'Prototyping model:', options: ['Creates working model early', 'Delays development', 'No design phase', 'Skipping testing'], answer: 0 },
            { q: 'RAD model stands for:', options: ['Rapid Application Development', 'Reliable Application Design', 'Random Access Development', 'Real Application Delivery'], answer: 0 },
            { q: 'Incremental model delivers:', options: ['Product in increments', 'Complete product at once', 'Prototype only', 'Documentation only'], answer: 0 },
            { q: 'Iterative model repeats:', options: ['Development cycles with refinement', 'Testing only once', 'Design only', 'Deployment only'], answer: 0 },
            { q: 'Process maturity model CMMI has:', options: ['5 maturity levels', '3 levels', '7 levels', '4 levels'], answer: 0 },
            { q: 'Capability Maturity Model level 1 is:', options: ['Initial (ad hoc)', 'Managed', 'Defined', 'Optimizing'], answer: 0 },
            { q: 'Lean software development eliminates:', options: ['Waste and optimizes value', 'Documentation', 'Testing', 'Planning'], answer: 0 },
            { q: 'DevOps bridges:', options: ['Development and operations', 'Design and testing', 'Frontend and backend', 'Client and server'], answer: 0 }
          ]
        },
        {
          id: 'se-process-g3',
          title: 'Module 3',
          questions: [
            { q: 'Requirements can be:', options: ['Functional and non-functional', 'Only functional', 'Only technical', 'Only business'], answer: 0 },
            { q: 'Use case diagram shows:', options: ['Interactions between actors and system', 'Database schema', 'Code structure', 'Deployment plan'], answer: 0 },
            { q: 'DFD stands for:', options: ['Data Flow Diagram', 'Design Flow Diagram', 'Data Function Diagram', 'Digital Flow Diagram'], answer: 0 },
            { q: 'ER diagram is used for:', options: ['Database design', 'Code structure', 'User interface', 'Network design'], answer: 0 },
            { q: 'UML has:', options: ['14 diagram types', '7 diagram types', '5 diagram types', '20 diagram types'], answer: 0 },
            { q: 'Class diagram shows:', options: ['Classes, attributes, and relationships', 'Object interactions', 'Use cases', 'Deployment nodes'], answer: 0 },
            { q: 'Sequence diagram shows:', options: ['Interaction order over time', 'Class hierarchy', 'Data flow', 'State changes'], answer: 0 },
            { q: 'State machine diagram shows:', options: ['Object state transitions', 'Class relationships', 'Data flow', 'User actions'], answer: 0 },
            { q: 'Activity diagram resembles:', options: ['Flowchart for processes', 'Class diagram', 'Sequence diagram', 'Deployment diagram'], answer: 0 },
            { q: 'Component diagram shows:', options: ['System component dependencies', 'User interactions', 'Data storage', 'Network topology'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'se-testing',
      title: 'Testing & Quality',
      groups: [
        {
          id: 'se-testing-g1',
          title: 'Module 1',
          questions: [
            { q: 'Unit testing tests:', options: ['Individual components in isolation', 'Entire system', 'Integration between modules', 'User interface'], answer: 0 },
            { q: 'Integration testing tests:', options: ['Interaction between modules', 'Individual functions', 'End-to-end flow', 'Performance'], answer: 0 },
            { q: 'System testing tests:', options: ['Complete integrated system', 'Single component', 'Code coverage', 'Syntax errors'], answer: 0 },
            { q: 'Acceptance testing is done by:', options: ['Customer or end user', 'Developer only', 'QA team only', 'Manager'], answer: 0 },
            { q: 'White box testing uses:', options: ['Internal code knowledge', 'No code knowledge', 'Only UI testing', 'Black box approach'], answer: 0 },
            { q: 'Black box testing focuses on:', options: ['Input/output without code knowledge', 'Internal code paths', 'Database queries', 'Algorithm efficiency'], answer: 0 },
            { q: 'Regression testing ensures:', options: ['New changes dont break existing features', 'New features work', 'Code compiles', 'Tests pass'], answer: 0 },
            { q: 'TDD stands for:', options: ['Test-Driven Development', 'Test Design Document', 'Technical Design Document', 'Test-Driven Design'], answer: 0 },
            { q: 'In TDD, you write test:', options: ['Before code', 'After code', 'During deployment', 'At the end'], answer: 0 },
            { q: 'BDD focuses on:', options: ['Behavior of system from user perspective', 'Internal code structure', 'Database schema', 'Network protocol'], answer: 0 }
          ]
        },
        {
          id: 'se-testing-g2',
          title: 'Module 2',
          questions: [
            { q: 'Code coverage measures:', options: ['Percentage of code executed by tests', 'Code quality', 'Code performance', 'Code complexity'], answer: 0 },
            { q: 'Branch coverage ensures:', options: ['All if-else branches are tested', 'All lines are executed', 'All functions are called', 'All parameters tested'], answer: 0 },
            { q: 'Mutation testing:', options: ['Introduces code changes to test detection', 'Changes database', 'Mutates classes', 'Changes UI'], answer: 0 },
            { q: 'Static analysis finds bugs:', options: ['Without executing code', 'During runtime', 'During deployment', 'In production'], answer: 0 },
            { q: 'Dynamic analysis finds bugs:', options: ['During program execution', 'Without running code', 'In source code', 'At compile time'], answer: 0 },
            { q: 'Bug severity vs priority — severity:', options: ['How critical the bug is', 'How urgent to fix', 'Bug category', 'Bug type'], answer: 0 },
            { q: 'Priority in bug tracking:', options: ['Urgency of fixing the bug', 'Impact of the bug', 'Location of the bug', 'Type of bug'], answer: 0 },
            { q: 'Smoke testing:', options: ['Quick check of critical features', 'Deep testing of all features', 'Performance testing', 'Security testing'], answer: 0 },
            { q: 'Sanity testing:', options: ['Narrow check after minor changes', 'Full regression suite', 'Complete system test', 'User acceptance test'], answer: 0 },
            { q: 'Exploratory testing:', options: ['Unscripted testing based on tester expertise', 'Scripted test execution', 'Automated testing', 'Performance testing'], answer: 0 }
          ]
        },
        {
          id: 'se-testing-g3',
          title: 'Module 3',
          questions: [
            { q: 'Load testing measures:', options: ['System behavior under expected load', 'Maximum breaking point', 'User experience', 'Code quality'], answer: 0 },
            { q: 'Stress testing finds:', options: ['Breaking point of system', 'Normal performance', 'Bugs in code', 'UI issues'], answer: 0 },
            { q: 'Performance testing checks:', options: ['Speed, responsiveness, stability', 'Code correctness', 'Feature completeness', 'Security'], answer: 0 },
            { q: 'Security testing identifies:', options: ['Vulnerabilities and threats', 'Performance issues', 'User experience problems', 'Code style issues'], answer: 0 },
            { q: 'Penetration testing:', options: ['Simulates attacks on system', 'Tests performance', 'Tests usability', 'Tests reliability'], answer: 0 },
            { q: 'Usability testing evaluates:', options: ['User-friendliness and ease of use', 'Code efficiency', 'Database performance', 'Network speed'], answer: 0 },
            { q: 'A/B testing compares:', options: ['Two versions of a feature', 'Bug severity', 'Test results', 'Code versions'], answer: 0 },
            { q: 'Alpha testing is done by:', options: ['Internal team before release', 'External customers', 'Automated tools', 'Third party'], answer: 0 },
            { q: 'Beta testing is done by:', options: ['Real users in production-like environment', 'Developers', 'QA team', 'Managers'], answer: 0 },
            { q: 'Continuous Integration ensures:', options: ['Code changes are integrated and tested frequently', 'Deployment is automated', 'Design is finalized', 'Requirements are gathered'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
