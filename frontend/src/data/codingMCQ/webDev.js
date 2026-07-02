export const webDevModule = {
  id: 'web-dev',
  title: 'Web Development',
  icon: '🕸️',
  subModules: [
    {
      id: 'webdev-html',
      title: 'HTML & CSS',
      groups: [
        {
          id: 'webdev-html-g1',
          title: 'Module 1',
          questions: [
            { q: 'Which tag creates a hyperlink?', options: ['<a>', '<link>', '<href>', '<url>'], answer: 0 },
            { q: 'CSS box model includes:', options: ['Content, padding, border, margin', 'Content only', 'Padding only', 'Margin only'], answer: 0 },
            { q: 'Flexbox direction property:', options: ['flex-direction', 'direction', 'orientation', 'flow'], answer: 0 },
            { q: 'What is semantic HTML?', options: ['Meaningful elements like <article>', 'Styled HTML', 'Scripted HTML', 'Simple HTML'], answer: 0 },
            { q: 'CSS specificity calculates:', options: ['Selector priority weight', 'Element count', 'Style count', 'Page rank'], answer: 0 },
            { q: 'DOCTYPE declaration is for:', options: ['HTML version', 'Document title', 'Page language', 'Character set'], answer: 0 },
            { q: 'Head element contains:', options: ['Metadata, title, links', 'Page content', 'Footer', 'Navigation'], answer: 0 },
            { q: 'Div vs span — div is:', options: ['Block-level element', 'Inline element', 'Both', 'Neither'], answer: 0 },
            { q: 'CSS Grid provides:', options: ['Two-dimensional layout', 'One-dimensional layout', 'Only rows', 'Only columns'], answer: 0 },
            { q: 'Responsive design uses:', options: ['Media queries', 'Fixed widths', 'Tables', 'Absolute positioning'], answer: 0 }
          ]
        },
        {
          id: 'webdev-html-g2',
          title: 'Module 2',
          questions: [
            { q: 'Position: relative moves element:', options: ['Relative to its normal position', 'Relative to viewport', 'Relative to parent', 'Absolute position'], answer: 0 },
            { q: 'Position: absolute positions relative to:', options: ['Nearest positioned ancestor', 'Viewport', 'Document body', 'Parent element'], answer: 0 },
            { q: 'Position: fixed positions relative to:', options: ['Viewport', 'Document', 'Parent', 'Ancestor'], answer: 0 },
            { q: 'Z-index controls:', options: ['Stacking order of elements', 'Zoom level', 'Font size', 'Opacity'], answer: 0 },
            { q: 'Display: none vs visibility: hidden — display:none:', options: ['Removes from layout flow', 'Hides but occupies space', 'Is faster', 'Has no effect'], answer: 0 },
            { q: 'CSS transition enables:', options: ['Smooth property changes', 'Animations', 'Transformations', 'Layout changes'], answer: 0 },
            { q: '@keyframes defines:', options: ['CSS animation steps', 'Transition timing', 'Transform origin', 'Breakpoints'], answer: 0 },
            { q: 'Transform: translate moves:', options: ['Element position', 'Element size', 'Element color', 'Element opacity'], answer: 0 },
            { q: 'Pseudo-class :hover applies:', options: ['When mouse is over element', 'After element is clicked', 'Before element loads', 'On element focus'], answer: 0 },
            { q: 'Pseudo-element ::before inserts:', options: ['Content before element', 'Content after element', 'Element before', 'Parent before'], answer: 0 }
          ]
        },
        {
          id: 'webdev-html-g3',
          title: 'Module 3',
          questions: [
            { q: '<form> tag method attribute GET:', options: ['Appends data to URL', 'Hides data in body', 'Encrypts data', 'Caches data'], answer: 0 },
            { q: 'Input type="email" validates:', options: ['Email format automatically', 'Nothing', 'Required field', 'Max length'], answer: 0 },
            { q: 'Canvas element is for:', options: ['Drawing graphics via JavaScript', 'Displaying images', 'Playing video', 'Styling text'], answer: 0 },
            { q: 'SVG vs Canvas — SVG is:', options: ['Vector-based and scalable', 'Raster-based', 'Faster', 'Easier to use'], answer: 0 },
            { q: '<audio> and <video> are:', options: ['HTML5 multimedia elements', 'Flash-based', 'JavaScript libraries', 'CSS features'], answer: 0 },
            { q: 'Local Storage vs Session Storage — local:', options: ['Persists across tabs and sessions', 'Clears on tab close', 'Smaller storage', 'Is faster'], answer: 0 },
            { q: 'Web Workers enable:', options: ['Background script execution', 'UI thread blocking', 'DOM access', 'CSS styling'], answer: 0 },
            { q: 'Service Worker acts as:', options: ['Proxy between browser and network', 'DOM manipulator', 'Style engine', 'JavaScript parser'], answer: 0 },
            { q: 'Progressive Web App features:', options: ['Offline support, push, installable', 'Native code only', 'Server-side only', 'Desktop only'], answer: 0 },
            { q: 'IndexedDB is for:', options: ['Client-side structured data storage', 'Session data', 'Caching only', 'File storage'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'webdev-js',
      title: 'JavaScript & DOM',
      groups: [
        {
          id: 'webdev-js-g1',
          title: 'Module 1',
          questions: [
            { q: 'let vs const — const:', options: ['Cannot be reassigned', 'Is block-scoped', 'Is function-scoped', 'Can be redeclared'], answer: 0 },
            { q: 'Arrow function does NOT have:', options: ['Its own this binding', 'Parameters', 'Return value', 'Function body'], answer: 0 },
            { q: 'DOM stands for:', options: ['Document Object Model', 'Data Object Model', 'Document Oriented Model', 'Dynamic Object Model'], answer: 0 },
            { q: 'querySelector returns:', options: ['First matching element', 'All matching elements', 'NodeList', 'HTMLCollection'], answer: 0 },
            { q: 'Event.preventDefault() prevents:', options: ['Default browser action', 'Event propagation', 'Event triggering', 'DOM update'], answer: 0 },
            { q: '== vs === — === checks:', options: ['Value and type equality', 'Value equality only', 'Type equality only', 'Reference equality'], answer: 0 },
            { q: 'Promise represents:', options: ['Future value of async operation', 'Synchronous value', 'Error state', 'Function result'], answer: 0 },
            { q: 'async/await is:', options: ['Syntactic sugar over Promises', 'New concurrency model', 'Callback replacement', 'Thread management'], answer: 0 },
            { q: 'Closure gives access to:', options: ['Outer function variables after outer returns', 'Global variables only', 'Local variables only', 'Parameter values'], answer: 0 },
            { q: 'Prototype chain is used for:', options: ['Inheritance in JavaScript', 'Module loading', 'Error handling', 'Event handling'], answer: 0 }
          ]
        },
        {
          id: 'webdev-js-g2',
          title: 'Module 2',
          questions: [
            { q: 'addEventListener attaches:', options: ['Event handler to element', 'Style to element', 'Attribute to element', 'Content to element'], answer: 0 },
            { q: 'Event delegation uses:', options: ['Parent to handle child events via bubbling', 'Direct handler per child', 'Global handler', 'Inline handler'], answer: 0 },
            { q: 'Event bubbling goes:', options: ['Child to parent', 'Parent to child', 'Window to document', 'No propagation'], answer: 0 },
            { q: 'Event capturing goes:', options: ['Parent to child before bubbling', 'Child to parent', 'Window only', 'No propagation'], answer: 0 },
            { q: 'stopPropagation prevents:', options: ['Event further propagation', 'Default action', 'All events', 'DOM update'], answer: 0 },
            { q: 'JSON.stringify converts:', options: ['JavaScript object to JSON string', 'JSON to object', 'String to number', 'Object to array'], answer: 0 },
            { q: 'typeof operator returns:', options: ['Data type as string', 'Value of variable', 'Type of function', 'Class name'], answer: 0 },
            { q: 'Array.map returns:', options: ['New array with transformed elements', 'Original array modified', 'Single value', 'Null'], answer: 0 },
            { q: 'Array.filter returns:', options: ['New array with matching elements', 'Single match', 'Boolean value', 'Original array'], answer: 0 },
            { q: 'Array.reduce accumulates:', options: ['Single value from array', 'New array', 'Multiple values', 'Object array'], answer: 0 }
          ]
        },
        {
          id: 'webdev-js-g3',
          title: 'Module 3',
          questions: [
            { q: 'HTTP GET vs POST — GET is:', options: ['Idempotent and cached', 'Not idempotent', 'Secure', 'Slow'], answer: 0 },
            { q: 'Fetch API returns:', options: ['Promise that resolves to Response', 'XMLHttpRequest', 'DOM element', 'String data'], answer: 0 },
            { q: 'CORS restricts:', options: ['Cross-origin HTTP requests', 'Local requests', 'HTTPS only', 'Same-origin requests'], answer: 0 },
            { q: 'REST API uses HTTP methods for:', options: ['CRUD operations', 'Only read operations', 'File transfer', 'Database queries'], answer: 0 },
            { q: 'AJAX stands for:', options: ['Asynchronous JavaScript and XML', 'Advanced JavaScript and XML', 'Active JavaScript and XML', 'Automated JavaScript and XML'], answer: 0 },
            { q: 'WebSocket provides:', options: ['Full-duplex persistent connection', 'One-way communication', 'HTTP polling', 'Short-lived connection'], answer: 0 },
            { q: 'GraphQL allows:', options: ['Client-specified data queries', 'Fixed endpoints', 'Only POST requests', 'REST endpoints'], answer: 0 },
            { q: 'SSE (Server-Sent Events) is:', options: ['One-way server to client streaming', 'Two-way communication', 'Client to server only', 'WebSocket alternative'], answer: 0 },
            { q: 'JWT is used for:', options: ['Stateless authentication', 'Session management', 'Data encryption', 'File transfer'], answer: 0 },
            { q: 'OAuth 2.0 provides:', options: ['Authorization framework', 'Authentication only', 'Encryption', 'Database access'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
