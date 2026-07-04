export const oopModule = {
  id: 'oop',
  title: 'Object-Oriented Programming',
  icon: '🧩',
  subModules: [
    {
      id: 'oop-basics',
      title: 'OOP Basics',
      groups: [
        {
          id: 'oop-basics-g1',
          title: 'Module 1',
          questions: [
            { q: 'Which is NOT a pillar of OOP?', options: ['Compilation', 'Encapsulation', 'Inheritance', 'Polymorphism'], answer: 0 },
            { q: 'Binding data and methods together is called:', options: ['Encapsulation', 'Abstraction', 'Inheritance', 'Polymorphism'], answer: 0 },
            { q: 'A class is a:', options: ['Blueprint', 'Object', 'Function', 'Variable'], answer: 0 },
            { q: 'Which keyword is used for inheritance in Java?', options: ['extends', 'implements', 'inherits', 'super'], answer: 0 },
            { q: 'What is method overloading?', options: ['Same name, different params', 'Same name, same params', 'Different name, different class', 'Same return type only'], answer: 0 },
            { q: 'Object is an:', options: ['Instance of a class', 'Blueprint of a class', 'Function in a class', 'Variable in a class'], answer: 0 },
            { q: 'Constructor is called when:', options: ['Object is created', 'Object is destroyed', 'Method is called', 'Class is loaded'], answer: 0 },
            { q: 'Default constructor has:', options: ['No parameters', 'One parameter', 'Multiple parameters', 'Return type'], answer: 0 },
            { q: 'Destructor is used to:', options: ['Clean up resources', 'Create objects', 'Call methods', 'Define class'], answer: 0 },
            { q: 'this keyword refers to:', options: ['Current object', 'Parent class', 'Child class', 'Static context'], answer: 0 }
          ]
        },
        {
          id: 'oop-basics-g2',
          title: 'Module 2',
          questions: [
            { q: 'Encapsulation hides:', options: ['Internal implementation details', 'Class name', 'Method signatures', 'Return types'], answer: 0 },
            { q: 'Access modifier that allows access within same class only:', options: ['private', 'public', 'protected', 'default'], answer: 0 },
            { q: 'Getter and setter methods are used for:', options: ['Controlled access to private fields', 'Direct access to fields', 'Method overloading', 'Constructor chaining'], answer: 0 },
            { q: 'Abstraction shows:', options: ['Essential features, hides details', 'All details', 'Only private methods', 'Only public fields'], answer: 0 },
            { q: 'Abstract class vs interface — abstract class can have:', options: ['Concrete methods', 'Only abstract methods', 'No methods', 'Static methods only'], answer: 0 },
            { q: 'Data hiding is achieved by:', options: ['Private members', 'Public methods', 'Protected inheritance', 'Virtual functions'], answer: 0 },
            { q: 'Which modifier allows access within package?', options: ['default', 'private', 'public', 'protected'], answer: 0 },
            { q: 'Information hiding principle:', options: ['Hide complexity from user', 'Show all details', 'Make everything public', 'No inheritance'], answer: 0 },
            { q: 'Friend function in C++ can access:', options: ['Private members of a class', 'Only public members', 'Only protected members', 'Static members only'], answer: 0 },
            { q: 'Property in Python is used for:', options: ['Controlled attribute access', 'Method definition', 'Class creation', 'Inheritance'], answer: 0 }
          ]
        },
        {
          id: 'oop-basics-g3',
          title: 'Module 3',
          questions: [
            { q: 'Inheritance promotes:', options: ['Code reuse', 'Data hiding', 'Encapsulation', 'Abstraction'], answer: 0 },
            { q: 'Single inheritance has:', options: ['One parent, one child', 'Multiple parents', 'Multiple children', 'No parent'], answer: 0 },
            { q: 'Multiple inheritance (diamond problem) arises in:', options: ['C++', 'Java', 'Python', 'C#'], answer: 0 },
            { q: 'Java avoids diamond problem by:', options: ['No multiple class inheritance', 'Using interfaces', 'Virtual inheritance', 'Abstract classes'], answer: 0 },
            { q: 'Multilevel inheritance: A→B→C — C inherits from:', options: ['B (indirectly from A)', 'A directly', 'Both A and B', 'Neither'], answer: 0 },
            { q: 'Hierarchical inheritance has:', options: ['One parent, many children', 'Many parents, one child', 'One parent, one child', 'No parent'], answer: 0 },
            { q: 'super keyword accesses:', options: ['Parent class members', 'Child class members', 'Private members', 'Static members'], answer: 0 },
            { q: 'Is-A relationship is represented by:', options: ['Inheritance', 'Composition', 'Aggregation', 'Association'], answer: 0 },
            { q: 'Has-A relationship is represented by:', options: ['Composition/Aggregation', 'Inheritance', 'Polymorphism', 'Encapsulation'], answer: 0 },
            { q: 'Virtual base class solves:', options: ['Diamond problem in C++', 'Constructor issue', 'Destructor issue', 'Access issue'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'oop-advanced',
      title: 'Advanced OOP',
      groups: [
        {
          id: 'oop-advanced-g1',
          title: 'Module 1',
          questions: [
            { q: 'Method overriding uses:', options: ['Runtime polymorphism', 'Compile-time polymorphism', 'Static binding', 'Early binding'], answer: 0 },
            { q: 'Abstract class can contain:', options: ['Both abstract and concrete methods', 'Only abstract methods', 'Only concrete methods', 'Neither'], answer: 0 },
            { q: 'Which access modifier is most restrictive?', options: ['private', 'public', 'protected', 'default'], answer: 0 },
            { q: 'Interface in Java 8+ can have:', options: ['Default and static methods', 'Only abstract methods', 'Only concrete methods', 'No methods'], answer: 0 },
            { q: 'Multiple inheritance in Java is achieved via:', options: ['Interfaces', 'Abstract classes', 'Concrete classes', 'Packages'], answer: 0 },
            { q: 'Polymorphism means:', options: ['Many forms', 'One form', 'No forms', 'Fixed form'], answer: 0 },
            { q: 'Compile-time polymorphism is:', options: ['Method overloading', 'Method overriding', 'Dynamic binding', 'Late binding'], answer: 0 },
            { q: 'Runtime polymorphism is:', options: ['Method overriding', 'Method overloading', 'Operator overloading', 'Constructor overloading'], answer: 0 },
            { q: 'Virtual function enables:', options: ['Runtime polymorphism', 'Compile-time polymorphism', 'Data hiding', 'Encapsulation'], answer: 0 },
            { q: 'Pure virtual function makes class:', options: ['Abstract', 'Concrete', 'Final', 'Static'], answer: 0 }
          ]
        },
        {
          id: 'oop-advanced-g2',
          title: 'Module 2',
          questions: [
            { q: 'Interface contains:', options: ['Abstract method declarations', 'Method implementations', 'Instance variables', 'Constructors'], answer: 0 },
            { q: 'Class implementing interface must:', options: ['Implement all abstract methods', 'Implement some methods', 'Not implement any', 'Extend another class'], answer: 0 },
            { q: 'Marker interface has:', options: ['No methods', 'One method', 'Two methods', 'Abstract methods'], answer: 0 },
            { q: 'Functional interface has:', options: ['Exactly one abstract method', 'Multiple methods', 'No methods', 'Only default methods'], answer: 0 },
            { q: '@Override annotation ensures:', options: ['Method is overriding parent', 'Method is overloaded', 'Method is private', 'Method is static'], answer: 0 },
            { q: 'Sealed class in Java 17:', options: ['Restricts which classes can extend it', 'Cannot be extended', 'Is final', 'Is abstract'], answer: 0 },
            { q: 'Record in Java 14+ is used for:', options: ['Immutable data carriers', 'Mutable objects', 'Database records', 'File records'], answer: 0 },
            { q: 'Protocol in Swift is similar to:', options: ['Interface in Java', 'Abstract class in Java', 'Final class', 'Static class'], answer: 0 },
            { q: 'Trait in PHP is used for:', options: ['Code reuse in single inheritance', 'Multiple inheritance', 'Interface implementation', 'Abstract classes'], answer: 0 },
            { q: 'Mixin in Python provides:', options: ['Reusable functionality via multiple inheritance', 'Single inheritance', 'Interface implementation', 'Abstract base class'], answer: 0 }
          ]
        },
        {
          id: 'oop-advanced-g3',
          title: 'Module 3',
          questions: [
            { q: 'Singleton pattern ensures:', options: ['Only one instance of a class', 'Multiple instances', 'Thread safety', 'Fast access'], answer: 0 },
            { q: 'Factory pattern creates:', options: ['Objects without specifying exact class', 'Only one object', 'Factory objects', 'Abstract classes'], answer: 0 },
            { q: 'Observer pattern defines:', options: ['One-to-many dependency', 'One-to-one mapping', 'Many-to-many', 'No dependency'], answer: 0 },
            { q: 'Strategy pattern allows:', options: ['Interchangeable algorithms at runtime', 'Fixed algorithm', 'Data hiding', 'Object creation'], answer: 0 },
            { q: 'Decorator pattern adds:', options: ['Responsibilities dynamically', 'Static methods', 'Data fields', 'Constructor parameters'], answer: 0 },
            { q: 'Adapter pattern converts:', options: ['One interface to another', 'Data types', 'Object to string', 'Class to interface'], answer: 0 },
            { q: 'MVC pattern separates:', options: ['Model, View, Controller', 'Data, Logic, UI', 'Input, Output, Process', 'Client, Server, Database'], answer: 0 },
            { q: 'SOLID — S stands for:', options: ['Single Responsibility', 'Simple Design', 'Static Binding', 'Strong Typing'], answer: 0 },
            { q: 'Dependency Inversion depends on:', options: ['Abstractions, not concretions', 'Concrete classes', 'Implementation details', 'Low-level modules'], answer: 0 },
            { q: 'Liskov Substitution states:', options: ['Subtypes replace base types', 'Base types replace subtypes', 'No inheritance', 'Only interfaces'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
