export const progLanguagesModule = {
  id: 'prog-languages',
  title: 'Programming Languages',
  icon: '⌨️',
  subModules: [
    {
      id: 'proglang-java',
      title: 'Java',
      groups: [
        {
          id: 'proglang-java-g1',
          title: 'Module 1',
          questions: [
            { q: 'Java is:', options: ['Platform-independent via JVM', 'Platform-dependent', 'Assembly language', 'Scripting language'], answer: 0 },
            { q: 'JVM stands for:', options: ['Java Virtual Machine', 'Java Variable Manager', 'Java Version Manager', 'Java Visual Machine'], answer: 0 },
            { q: 'JDK includes:', options: ['JRE + development tools', 'Only JRE', 'Only compiler', 'Only debugger'], answer: 0 },
            { q: 'public static void main is:', options: ['Entry point of Java program', 'Method declaration', 'Class definition', 'Package statement'], answer: 0 },
            { q: 'byte data type size:', options: ['8 bits', '16 bits', '32 bits', '64 bits'], answer: 0 },
            { q: 'int data type size:', options: ['32 bits', '8 bits', '16 bits', '64 bits'], answer: 0 },
            { q: 'float vs double — double has:', options: ['More precision (64 bits)', 'Less precision', 'Same precision', 'No decimal'], answer: 0 },
            { q: 'char in Java is:', options: ['16-bit Unicode', '8-bit ASCII', '32-bit', 'Variable size'], answer: 0 },
            { q: 'boolean in Java can be:', options: ['true or false only', '0 or 1', 'yes or no', 'any value'], answer: 0 },
            { q: 'String in Java is:', options: ['Immutable object', 'Mutable object', 'Primitive type', 'Array of chars'], answer: 0 }
          ]
        },
        {
          id: 'proglang-java-g2',
          title: 'Module 2',
          questions: [
            { q: 'ArrayList vs LinkedList — ArrayList is:', options: ['Array-based, fast random access', 'Node-based, fast insert/delete', 'Synchronized', 'Thread-safe'], answer: 0 },
            { q: 'HashMap allows:', options: ['One null key, multiple null values', 'Multiple null keys', 'No null values', 'Only null keys'], answer: 0 },
            { q: 'HashSet is backed by:', options: ['HashMap', 'ArrayList', 'TreeMap', 'LinkedList'], answer: 0 },
            { q: 'TreeMap maintains:', options: ['Sorted key order', 'Insertion order', 'No order', 'Random order'], answer: 0 },
            { q: 'Checked exception must be:', options: ['Handled or declared', 'Ignored', 'Logged only', 'Thrown only'], answer: 0 },
            { q: 'try-catch-finally — finally always:', options: ['Executes even if exception occurs', 'Executes only on exception', 'Skips on exception', 'Executes before catch'], answer: 0 },
            { q: 'throw vs throws — throw:', options: ['Explicitly throws exception', 'Declares exception', 'Catches exception', 'Logs exception'], answer: 0 },
            { q: 'Custom exception extends:', options: ['Exception or RuntimeException', 'Object class', 'Throwable only', 'Error class'], answer: 0 },
            { q: 'Generics provide:', options: ['Type safety at compile time', 'Runtime type checking', 'Dynamic typing', 'No type checking'], answer: 0 },
            { q: 'Wildcard <? extends T> means:', options: ['Any subtype of T', 'Any supertype of T', 'Any type', 'Only T'], answer: 0 }
          ]
        },
        {
          id: 'proglang-java-g3',
          title: 'Module 3',
          questions: [
            { q: 'Lambda expression provides:', options: ['Concise functional interface implementation', 'Class definition', 'Loop iteration', 'Variable declaration'], answer: 0 },
            { q: 'Stream API is used for:', options: ['Functional operations on collections', 'I/O operations', 'Database queries', 'File handling'], answer: 0 },
            { q: 'Optional<T> avoids:', options: ['NullPointerException', 'ClassCastException', 'ArrayIndexOutOfBounds', 'IOException'], answer: 0 },
            { q: 'Method reference :: is:', options: ['Shorthand for lambda', 'New operator', 'Assignment', 'Comparison'], answer: 0 },
            { q: 'Thread creation extends:', options: ['Thread class or implements Runnable', 'Only Thread class', 'Only Runnable', 'Process class'], answer: 0 },
            { q: 'synchronized keyword ensures:', options: ['Thread-safe access to method/block', 'Faster execution', 'Asynchronous calls', 'Parallel processing'], answer: 0 },
            { q: 'volatile keyword ensures:', options: ['Visibility of changes across threads', 'Atomicity', 'Thread creation', 'Synchronization'], answer: 0 },
            { q: 'Deadlock in Java occurs when:', options: ['Two threads wait for each others locks', 'Thread terminates', 'Memory is full', 'CPU is busy'], answer: 0 },
            { q: 'ExecutorService manages:', options: ['Thread pool for async tasks', 'Memory allocation', 'File I/O', 'Network connections'], answer: 0 },
            { q: 'CompletableFuture enables:', options: ['Non-blocking async programming', 'Thread creation', 'Synchronous calls', 'Loop iteration'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'proglang-python',
      title: 'Python',
      groups: [
        {
          id: 'proglang-python-g1',
          title: 'Module 1',
          questions: [
            { q: 'Python is:', options: ['Dynamically typed', 'Statically typed', 'Compiled', 'Assembly language'], answer: 0 },
            { q: 'PEP 8 is:', options: ['Style guide for Python', 'Python interpreter', 'Package manager', 'Testing tool'], answer: 0 },
            { q: 'List vs Tuple — tuple is:', options: ['Immutable', 'Mutable', 'Hashable', 'Dynamic'], answer: 0 },
            { q: 'Dictionary is:', options: ['Key-value pair collection', 'Ordered list', 'Set of values', 'Array of tuples'], answer: 0 },
            { q: 'Set contains:', options: ['Unique elements only', 'Duplicate elements', 'Key-value pairs', 'Ordered elements'], answer: 0 },
            { q: 'List comprehension syntax:', options: ['[expr for item in iterable]', '(expr for item)', '{expr for item}', '<expr for item>'], answer: 0 },
            { q: 'Decorator modifies:', options: ['Function behavior without changing code', 'Function signature', 'Variable value', 'Class definition'], answer: 0 },
            { q: 'Generator uses:', options: ['yield keyword', 'return keyword', 'break keyword', 'continue keyword'], answer: 0 },
            { q: 'with statement manages:', options: ['Resources via context manager', 'Error handling', 'Loop iteration', 'Variable scope'], answer: 0 },
            { q: 'Lambda in Python is:', options: ['Anonymous function', 'Named function', 'Class method', 'Module function'], answer: 0 }
          ]
        },
        {
          id: 'proglang-python-g2',
          title: 'Module 2',
          questions: [
            { q: '__init__ method is:', options: ['Constructor in Python', 'Destructor', 'String representation', 'Length method'], answer: 0 },
            { q: 'self parameter refers to:', options: ['Current instance', 'Class itself', 'Parent class', 'Module'], answer: 0 },
            { q: '@staticmethod vs @classmethod — classmethod receives:', options: ['cls as first param', 'self as first param', 'No params', 'Instance only'], answer: 0 },
            { q: 'Property decorator @property:', options: ['Defines getter for attribute', 'Defines setter only', 'Creates new attribute', 'Deletes attribute'], answer: 0 },
            { q: 'Multiple inheritance in Python uses:', options: ['MRO (Method Resolution Order)', 'Diamond inheritance', 'Single inheritance', 'Interface only'], answer: 0 },
            { q: 'super() function:', options: ['Calls parent class methods', 'Creates super object', 'Deletes child', 'Accesses module'], answer: 0 },
            { q: 'Duck typing means:', options: ['If it walks like a duck, treat it like a duck', 'Strict type checking', 'Type casting', 'Static typing'], answer: 0 },
            { q: 'Abstract base class (ABC) is:', options: ['Base class that cannot be instantiated', 'Regular class', 'Interface', 'Final class'], answer: 0 },
            { q: '__str__ vs __repr__ — __str__ is for:', options: ['User-friendly string representation', 'Debug representation', 'Hash computation', 'Comparison'], answer: 0 },
            { q: 'Exception handling uses:', options: ['try-except-finally', 'try-catch-finally', 'try-catch', 'if-error'], answer: 0 }
          ]
        },
        {
          id: 'proglang-python-g3',
          title: 'Module 3',
          questions: [
            { q: 'Global Interpreter Lock (GIL) limits:', options: ['Thread concurrency', 'Memory usage', 'Disk I/O', 'Network speed'], answer: 0 },
            { q: 'Multiprocessing bypasses:', options: ['GIL by using separate processes', 'Thread limitation', 'Memory limit', 'CPU limit'], answer: 0 },
            { q: 'asyncio uses:', options: ['Event loop for async I/O', 'Threads for concurrency', 'Processes for parallelism', 'Callbacks only'], answer: 0 },
            { q: '__slots__ in Python:', options: ['Reduces memory by preventing __dict__', 'Increases speed', 'Adds methods', 'Defines attributes'], answer: 0 },
            { q: 'Metaclass is:', options: ['Class of a class', 'Base class', 'Abstract class', 'Interface'], answer: 0 },
            { q: 'Context manager protocol uses:', options: ['__enter__ and __exit__', '__init__ and __del__', '__str__ and __repr__', '__get__ and __set__'], answer: 0 },
            { q: 'f-strings are:', options: ['Formatted string literals', 'File strings', 'Function strings', 'Fast strings'], answer: 0 },
            { q: 'Type hints in Python:', options: ['Optional annotations for static analysis', 'Enforced at runtime', 'Compile-time checks', 'Variable declarations'], answer: 0 },
            { q: 'Pydantic validates:', options: ['Data models with type checking', 'String formatting', 'File I/O', 'Network requests'], answer: 0 },
            { q: 'Celery is used for:', options: ['Distributed task queues', 'Web scraping', 'Data analysis', 'GUI development'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
