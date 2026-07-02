export const softwareConceptsModule = {
  id: 'software-concepts',
  title: 'Software Concepts',
  icon: '📦',
  subModules: [
    {
      id: 'sw-types',
      title: 'System & Application Software',
      groups: [
        {
          id: 'sw-types-g1',
          title: 'Module 1',
          questions: [
            { q: 'System software includes:', options: ['OS, drivers, utilities', 'Word processors, browsers', 'Games', 'Spreadsheets'], answer: 0 },
            { q: 'Compiler translates:', options: ['Source code to machine code', 'Machine code to source', 'Assembly to binary', 'Binary to source'], answer: 0 },
            { q: 'Interpreter translates:', options: ['Line by line', 'Entire program at once', 'Only errors', 'Only comments'], answer: 0 },
            { q: 'Assembler converts:', options: ['Assembly to machine code', 'High-level to assembly', 'Binary to assembly', 'C to Java'], answer: 0 },
            { q: 'Utility software example:', options: ['Antivirus', 'Word processor', 'Web browser', 'Game'], answer: 0 },
            { q: 'Operating system is:', options: ['System software', 'Application software', 'Utility software', 'Development tool'], answer: 0 },
            { q: 'Word processor is:', options: ['Application software', 'System software', 'Utility software', 'Firmware'], answer: 0 },
            { q: 'Device driver is:', options: ['System software', 'Application software', 'Game software', 'Office software'], answer: 0 },
            { q: 'Firmware is stored in:', options: ['ROM', 'RAM', 'Hard drive', 'Cache'], answer: 0 },
            { q: 'Linker combines:', options: ['Object files into executable', 'Source files into objects', 'Libraries into source', 'Data into files'], answer: 0 }
          ]
        },
        {
          id: 'sw-types-g2',
          title: 'Module 2',
          questions: [
            { q: 'Loader loads:', options: ['Program into memory for execution', 'Data into hard drive', 'Files onto network', 'Objects into library'], answer: 0 },
            { q: 'Cross-compiler produces code for:', options: ['Different platform than host', 'Same platform', 'Any platform', 'Only embedded'], answer: 0 },
            { q: 'Debugger helps in:', options: ['Finding and fixing bugs', 'Writing code', 'Compiling code', 'Deploying code'], answer: 0 },
            { q: 'Profiler measures:', options: ['Code performance', 'Code size', 'Memory usage', 'Network speed'], answer: 0 },
            { q: 'Version control system example:', options: ['Git', 'Word', 'Excel', 'Chrome'], answer: 0 },
            { q: 'Open source software means:', options: ['Source code freely available', 'Software is free', 'No license needed', 'No copyright'], answer: 0 },
            { q: 'Proprietary software:', options: ['Owned by a company/organization', 'Free for all', 'Open source', 'No license needed'], answer: 0 },
            { q: 'Freeware is:', options: ['Software free to use', 'Open source software', 'Paid software', 'Shareware trial'], answer: 0 },
            { q: 'Shareware model is:', options: ['Try before you buy', 'Completely free', 'Always paid', 'Source available'], answer: 0 },
            { q: 'GPL is a type of:', options: ['Software license', 'Operating system', 'Programming language', 'File format'], answer: 0 }
          ]
        },
        {
          id: 'sw-types-g3',
          title: 'Module 3',
          questions: [
            { q: 'Database management system is:', options: ['Application software', 'System software', 'Firmware', 'Utility'], answer: 0 },
            { q: 'Spreadsheet software example:', options: ['Microsoft Excel', 'Microsoft Word', 'Google Chrome', 'Adobe Photoshop'], answer: 0 },
            { q: 'Graphics software example:', options: ['Adobe Photoshop', 'Microsoft Word', 'Notepad', 'Calculator'], answer: 0 },
            { q: 'Web browser is:', options: ['Application software', 'System software', 'Utility software', 'Operating system'], answer: 0 },
            { q: 'ERP software manages:', options: ['Enterprise resources', 'Operating system', 'Network', 'Hardware'], answer: 0 },
            { q: 'CRM software manages:', options: ['Customer relationships', 'Code repositories', 'Network devices', 'File systems'], answer: 0 },
            { q: 'Middleware connects:', options: ['Different software applications', 'Hardware and software', 'Network devices', 'Storage devices'], answer: 0 },
            { q: 'Embedded software runs on:', options: ['Dedicated hardware devices', 'Desktop computers', 'Servers', 'Mainframes'], answer: 0 },
            { q: 'Driver software allows:', options: ['OS to communicate with hardware', 'User to browse web', 'Developer to write code', 'Admin to manage users'], answer: 0 },
            { q: 'BIOS is a type of:', options: ['Firmware', 'Application software', 'Utility software', 'Operating system'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'sw-dev',
      title: 'Software Development',
      groups: [
        {
          id: 'sw-dev-g1',
          title: 'Module 1',
          questions: [
            { q: 'SDLC stands for:', options: ['Software Development Life Cycle', 'System Design Life Cycle', 'Software Design Life Cycle', 'System Development Life Cycle'], answer: 0 },
            { q: 'First phase of SDLC is:', options: ['Requirement analysis', 'Coding', 'Testing', 'Deployment'], answer: 0 },
            { q: 'Agile methodology emphasizes:', options: ['Iterative development', 'Sequential phases', 'Heavy documentation', 'Fixed requirements'], answer: 0 },
            { q: 'Waterfall model is:', options: ['Sequential linear model', 'Iterative model', 'Spiral model', 'Prototype model'], answer: 0 },
            { q: 'Debugging is:', options: ['Finding and fixing errors', 'Writing code', 'Testing features', 'Deploying software'], answer: 0 },
            { q: 'Requirements phase gathers:', options: ['What the system should do', 'How to code the system', 'Test cases', 'Deployment plan'], answer: 0 },
            { q: 'Design phase creates:', options: ['System architecture and design', 'Source code', 'Test reports', 'User manual'], answer: 0 },
            { q: 'Implementation phase involves:', options: ['Writing actual code', 'Gathering requirements', 'System design', 'User training'], answer: 0 },
            { q: 'Testing phase verifies:', options: ['Software meets requirements', 'Code is written', 'Design is done', 'Deployment is ready'], answer: 0 },
            { q: 'Maintenance phase involves:', options: ['Updating software after release', 'Initial development', 'Requirement gathering', 'System design'], answer: 0 }
          ]
        },
        {
          id: 'sw-dev-g2',
          title: 'Module 2',
          questions: [
            { q: 'Scrum is a framework for:', options: ['Agile development', 'Waterfall development', 'Testing', 'Deployment'], answer: 0 },
            { q: 'Sprint in Scrum lasts:', options: ['2-4 weeks typically', '6 months', '1 year', '1 day'], answer: 0 },
            { q: 'Daily standup meeting lasts:', options: ['15 minutes', '1 hour', '2 hours', '30 minutes'], answer: 0 },
            { q: 'Product backlog contains:', options: ['List of features to develop', 'Completed code', 'Test cases', 'Bug reports'], answer: 0 },
            { q: 'Scrum master role is:', options: ['Facilitates Scrum process', 'Manages the team', 'Writes all code', 'Tests all features'], answer: 0 },
            { q: 'Product owner represents:', options: ['Stakeholder interests', 'Development team', 'Scrum master', 'End users'], answer: 0 },
            { q: 'Sprint review shows:', options: ['Completed work to stakeholders', 'Daily progress', 'Bug reports', 'Code quality'], answer: 0 },
            { q: 'Retrospective improves:', options: ['Team process for next sprint', 'Product features', 'Code quality', 'User interface'], answer: 0 },
            { q: 'Kanban visualizes:', options: ['Workflow with boards', 'Code architecture', 'Database design', 'Network topology'], answer: 0 },
            { q: 'DevOps combines:', options: ['Development and operations', 'Design and testing', 'Coding and debugging', 'Planning and design'], answer: 0 }
          ]
        },
        {
          id: 'sw-dev-g3',
          title: 'Module 3',
          questions: [
            { q: 'CI/CD stands for:', options: ['Continuous Integration/Continuous Deployment', 'Code Integration/Code Deployment', 'Continuous Iteration/Continuous Delivery', 'Compile Integrate/Compile Deploy'], answer: 0 },
            { q: 'Unit testing tests:', options: ['Individual components', 'Whole system', 'User interface', 'Performance'], answer: 0 },
            { q: 'Integration testing tests:', options: ['Interaction between modules', 'Single module', 'User interface', 'System performance'], answer: 0 },
            { q: 'System testing tests:', options: ['Complete integrated system', 'Individual units', 'Code syntax', 'Database schema'], answer: 0 },
            { q: 'UAT stands for:', options: ['User Acceptance Testing', 'Unit Acceptance Testing', 'Universal Acceptance Test', 'User Automated Testing'], answer: 0 },
            { q: 'Black box testing uses:', options: ['No knowledge of internal code', 'Full code knowledge', 'Only white box', 'Only unit tests'], answer: 0 },
            { q: 'White box testing uses:', options: ['Knowledge of internal code', 'No code knowledge', 'Only UI testing', 'Only API testing'], answer: 0 },
            { q: 'TDD stands for:', options: ['Test-Driven Development', 'Technical Design Document', 'Test Data Definition', 'Total Development Duration'], answer: 0 },
            { q: 'Code review is:', options: ['Peer review of code quality', 'Automated testing', 'Debugging code', 'Deploying code'], answer: 0 },
            { q: 'Refactoring improves:', options: ['Code structure without changing behavior', 'Software features', 'User interface', 'Database design'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
