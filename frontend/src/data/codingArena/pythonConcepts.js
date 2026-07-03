import { loopsModule } from '../pythonLoops';
import { pythonDataStructuresModule } from '../pythonDataStructures';

const { for: forLoopData, while: whileLoopData } = (() => {
  const forMod = loopsModule.subModules.find(s => s.id === 'for-loop');
  const whileMod = loopsModule.subModules.find(s => s.id === 'while-loop');
  return { for: forMod, while: whileMod };
})();

const EXISTING_QS = (() => {
  const map = {};
  const collect = (items) => {
    if (!items) return;
    items.forEach(item => {
      if (item.questions) item.questions.forEach(q => { map[q.id] = q; });
      if (item.subModules) collect(item.subModules);
    });
  };
  collect(loopsModule.subModules);
  return map;
})();

const PYTHON_CONCEPTS = [
  // ═══════════════════════════════════════════════════════════════
  // CONCEPT 1: BASICS
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'basics',
    title: 'Basics',
    icon: '📘',
    description: 'Learn fundamental Python syntax — variables, data types, operators, input/output, and comments.',
    order: 1,
    topics: [
      // ── Topic: Variables ────────────────────────────────────
      {
        id: 'variables',
        title: 'Variables',
        order: 1,
        modules: [
          {
            id: 'var-mod1',
            title: 'Module 1: Variable Declaration & Assignment',
            order: 1,
            questions: [
              {
                id: 'vdt-var-1', title: 'Swap Two Numbers',
                desc: 'Write a function that takes two numbers a and b, swaps their values, and returns them in swapped order.',
                inputExample: 'a = 5, b = 10', outputExample: '[10, 5]',
                constraints: ['-10^9 <= a, b <= 10^9'],
                templates: { python: 'def swap(a, b):\n    return b, a\n' },
                testCases: [
                  { input: 'a = 5, b = 10', expected: '[10, 5]' },
                  { input: 'a = 20, b = 30', expected: '[30, 20]' },
                  { input: 'a = -1, b = 5', expected: '[5, -1]' }
                ]
              },
              {
                id: 'vdt-var-2', title: 'Type Checker',
                desc: 'Write a function that returns the data type of the input value as a string ("int", "float", "str", "list", "dict", "bool").',
                inputExample: 'val = 42', outputExample: '"int"',
                constraints: ['Input can be any basic type.'],
                templates: { python: 'def get_type(val):\n    return type(val).__name__\n' },
                testCases: [
                  { input: 'val = 42', expected: '"int"' },
                  { input: 'val = "hello"', expected: '"str"' },
                  { input: 'val = true', expected: '"bool"' }
                ]
              },
              {
                id: 'py-bas-var-3', title: 'Variable Reassignment',
                desc: 'Write a function that takes a number x, doubles it, and returns the result using variable reassignment.',
                inputExample: 'x = 5', outputExample: '10',
                constraints: ['-10^6 <= x <= 10^6'],
                templates: { python: 'def double_it(x):\n    x = x * 2\n    return x\n' },
                testCases: [
                  { input: 'x = 5', expected: '10' },
                  { input: 'x = 0', expected: '0' },
                  { input: 'x = -3', expected: '-6' }
                ]
              },
              {
                id: 'py-bas-var-4', title: 'Multiple Variables',
                desc: 'Write a function that takes three numbers a, b, c and returns their sum.',
                inputExample: 'a = 1, b = 2, c = 3', outputExample: '6',
                constraints: ['-10^6 <= each <= 10^6'],
                templates: { python: 'def sum_three(a, b, c):\n    return a + b + c\n' },
                testCases: [
                  { input: 'a = 1, b = 2, c = 3', expected: '6' },
                  { input: 'a = -1, b = 0, c = 1', expected: '0' },
                  { input: 'a = 10, b = 20, c = 30', expected: '60' }
                ]
              },
              {
                id: 'py-bas-var-5', title: 'Variable Naming Rules',
                desc: 'Write a function that takes a valid variable name as a string and returns "valid" if it starts with a letter or underscore, otherwise "invalid".',
                inputExample: 'name = "_count"', outputExample: '"valid"',
                constraints: ['Name is a string'],
                templates: { python: 'def check_var_name(name):\n    return "valid" if name[0].isalpha() or name[0] == "_" else "invalid"\n' },
                testCases: [
                  { input: 'name = "_count"', expected: '"valid"' },
                  { input: 'name = "2fast"', expected: '"invalid"' },
                  { input: 'name = "myVar"', expected: '"valid"' }
                ]
              },
              {
                id: 'py-bas-var-6', title: 'Swap Without Temp',
                desc: 'Write a function that swaps two numbers without using a temporary variable (use tuple unpacking).',
                inputExample: 'a = 3, b = 7', outputExample: '[7, 3]',
                constraints: ['-10^9 <= a, b <= 10^9'],
                templates: { python: 'def swap_no_temp(a, b):\n    a, b = b, a\n    return a, b\n' },
                testCases: [
                  { input: 'a = 3, b = 7', expected: '[7, 3]' },
                  { input: 'a = 10, b = 20', expected: '[20, 10]' },
                  { input: 'a = -5, b = 5', expected: '[5, -5]' }
                ]
              },
              {
                id: 'py-bas-var-7', title: 'Constant Convention',
                desc: 'Write a function that takes a value and returns it as-is. In Python, constants are typically named in UPPERCASE.',
                inputExample: 'val = 3.14', outputExample: '3.14',
                constraints: ['Value can be any number'],
                templates: { python: 'def return_constant(val):\n    return val\n' },
                testCases: [
                  { input: 'val = 3.14', expected: '3.14' },
                  { input: 'val = 100', expected: '100' },
                  { input: 'val = -1', expected: '-1' }
                ]
              },
              {
                id: 'py-bas-var-8', title: 'Naming Convention',
                desc: 'Write a function that converts a camelCase string to snake_case. E.g., "myVariableName" -> "my_variable_name".',
                inputExample: 's = "myVariableName"',
                outputExample: '"my_variable_name"',
                constraints: ['1 <= len(s) <= 50', 'Input is valid camelCase'],
                templates: { python: 'def camel_to_snake(s):\n    result = ""\n    for char in s:\n        if char.isupper():\n            result += "_" + char.lower()\n        else:\n            result += char\n    return result\n' },
                testCases: [
                  { input: 's = "myVariableName"', expected: '"my_variable_name"' },
                  { input: 's = "helloWorld"', expected: '"hello_world"' },
                  { input: 's = "simple"', expected: '"simple"' }
                ]
              },
              {
                id: 'py-bas-var-9', title: 'Chained Assignment',
                desc: 'Write a function that assigns the value 0 to three variables a, b, c in one line and returns their sum.',
                inputExample: '', outputExample: '0',
                constraints: ['Use chained assignment'],
                templates: { python: 'def chained_assign():\n    a = b = c = 0\n    return a + b + c\n' },
                testCases: [
                  { input: '', expected: '0' }
                ]
              },
              {
                id: 'py-bas-var-10', title: 'Augmented Assignment',
                desc: 'Write a function that takes a number, adds 5 to it using +=, multiplies by 2 using *=, and returns the result.',
                inputExample: 'x = 10', outputExample: '30',
                constraints: ['-10^6 <= x <= 10^6'],
                templates: { python: 'def augmented_ops(x):\n    x += 5\n    x *= 2\n    return x\n' },
                testCases: [
                  { input: 'x = 10', expected: '30' },
                  { input: 'x = 0', expected: '10' },
                  { input: 'x = -5', expected: '0' }
                ]
              }
            ]
          }
        ]
      },
      // ── Topic: Data Types ────────────────────────────────────
      {
        id: 'data-types',
        title: 'Data Types',
        order: 2,
        modules: [
          {
            id: 'dt-mod1',
            title: 'Module 1: Numeric, String & Boolean Types',
            order: 1,
            questions: [
              {
                id: 'vdt-conv-1', title: 'String to Integer',
                desc: 'Write a function that converts a numeric string to an integer without using built-in int()/parseInt(). Handle positive and negative numbers.',
                inputExample: 's = "42"', outputExample: '42',
                constraints: ['-10^5 <= integer value <= 10^5'],
                templates: { python: 'def str_to_int(s):\n    return int(s)\n' },
                testCases: [
                  { input: 's = "42"', expected: '42' },
                  { input: 's = "-99"', expected: '-99' },
                  { input: 's = "0"', expected: '0' }
                ]
              },
              {
                id: 'py-bas-dt-2', title: 'Type Conversion',
                desc: 'Write a function that takes a float and returns it as an integer (truncate decimal part).',
                inputExample: 'val = 3.9', outputExample: '3',
                constraints: ['-10^6 <= val <= 10^6'],
                templates: { python: 'def float_to_int(val):\n    return int(val)\n' },
                testCases: [
                  { input: 'val = 3.9', expected: '3' },
                  { input: 'val = -2.7', expected: '-2' },
                  { input: 'val = 5.0', expected: '5' }
                ]
              },
              {
                id: 'py-bas-dt-3', title: 'Boolean Check',
                desc: 'Write a function that returns the boolean opposite of the input (not operator).',
                inputExample: 'val = True', outputExample: 'False',
                constraints: ['Input is a boolean'],
                templates: { python: 'def opposite_bool(val):\n    return not val\n' },
                testCases: [
                  { input: 'val = True', expected: 'False' },
                  { input: 'val = False', expected: 'True' },
                  { input: 'val = 1', expected: 'False' }
                ]
              },
              {
                id: 'py-bas-dt-4', title: 'String Repetition',
                desc: 'Write a function that repeats a given string n times and returns the result.',
                inputExample: 's = "Hi", n = 3', outputExample: '"HiHiHi"',
                constraints: ['1 <= n <= 10'],
                templates: { python: 'def repeat_str(s, n):\n    return s * n\n' },
                testCases: [
                  { input: 's = "Hi", n = 3', expected: '"HiHiHi"' },
                  { input: 's = "A", n = 5', expected: '"AAAAA"' },
                  { input: 's = "x", n = 1', expected: '"x"' }
                ]
              },
              {
                id: 'py-bas-dt-5', title: 'String Length',
                desc: 'Write a function that returns the length of a string.',
                inputExample: 's = "Python"', outputExample: '6',
                constraints: ['0 <= len(s) <= 1000'],
                templates: { python: 'def str_len(s):\n    return len(s)\n' },
                testCases: [
                  { input: 's = "Python"', expected: '6' },
                  { input: 's = ""', expected: '0' },
                  { input: 's = "Hello World"', expected: '11' }
                ]
              },
              {
                id: 'py-bas-dt-6', title: 'Float Division',
                desc: 'Write a function that returns the float division result of a / b.',
                inputExample: 'a = 10, b = 3', outputExample: '3.3333333333333335',
                constraints: ['b != 0'],
                templates: { python: 'def float_div(a, b):\n    return a / b\n' },
                testCases: [
                  { input: 'a = 10, b = 3', expected: '3.3333333333333335' },
                  { input: 'a = 7, b = 2', expected: '3.5' },
                  { input: 'a = 1, b = 4', expected: '0.25' }
                ]
              },
              {
                id: 'py-bas-dt-7', title: 'Integer Division',
                desc: 'Write a function that returns the integer division (floor) result of a // b.',
                inputExample: 'a = 10, b = 3', outputExample: '3',
                constraints: ['b != 0'],
                templates: { python: 'def int_div(a, b):\n    return a // b\n' },
                testCases: [
                  { input: 'a = 10, b = 3', expected: '3' },
                  { input: 'a = 7, b = 2', expected: '3' },
                  { input: 'a = 1, b = 4', expected: '0' }
                ]
              },
              {
                id: 'py-bas-dt-8', title: 'Modulus Operator',
                desc: 'Write a function that returns the remainder of a divided by b.',
                inputExample: 'a = 10, b = 3', outputExample: '1',
                constraints: ['b != 0'],
                templates: { python: 'def mod_div(a, b):\n    return a % b\n' },
                testCases: [
                  { input: 'a = 10, b = 3', expected: '1' },
                  { input: 'a = 7, b = 2', expected: '1' },
                  { input: 'a = 16, b = 4', expected: '0' }
                ]
              },
              {
                id: 'py-bas-dt-9', title: 'Type Checking',
                desc: 'Write a function that returns "int" if the input is an integer, "str" if string, "float" if float, "other" otherwise.',
                inputExample: 'val = 42', outputExample: '"int"',
                constraints: ['Use isinstance() or type()'],
                templates: { python: 'def check_type(val):\n    if isinstance(val, int): return "int"\n    if isinstance(val, str): return "str"\n    if isinstance(val, float): return "float"\n    return "other"\n' },
                testCases: [
                  { input: 'val = 42', expected: '"int"' },
                  { input: 'val = "hello"', expected: '"str"' },
                  { input: 'val = 3.14', expected: '"float"' }
                ]
              },
              {
                id: 'py-bas-dt-10', title: 'None Type',
                desc: 'Write a function that returns True if the input is None, False otherwise.',
                inputExample: 'val = None', outputExample: 'True',
                constraints: ['Use is operator'],
                templates: { python: 'def is_none(val):\n    return val is None\n' },
                testCases: [
                  { input: 'val = None', expected: 'True' },
                  { input: 'val = 0', expected: 'False' },
                  { input: 'val = ""', expected: 'False' }
                ]
              }
            ]
          }
        ]
      },
      // ── Topic: Operators ────────────────────────────────────
      {
        id: 'operators',
        title: 'Operators',
        order: 3,
        modules: [
          {
            id: 'op-mod1',
            title: 'Module 1: Arithmetic Operators',
            order: 1,
            questions: [
              {
                id: 'op-arith-1', title: 'Calculator',
                desc: 'Write a function that takes two numbers and an operator (+, -, *, /) and returns the result.',
                inputExample: 'a = 10, b = 5, op = "+"', outputExample: '15',
                constraints: ['Division by zero returns "Error".'],
                templates: { python: "def calculate(a, b, op):\n    if op == '+': return a + b\n    if op == '-': return a - b\n    if op == '*': return a * b\n    if op == '/':\n        return 'Error' if b == 0 else a / b\n    return 'Invalid operator'\n" },
                testCases: [
                  { input: 'a = 10, b = 5, op = "+"', expected: '15' },
                  { input: 'a = 20, b = 4, op = "/"', expected: '5' },
                  { input: 'a = 10, b = 0, op = "/"', expected: '"Error"' }
                ]
              },
              {
                id: 'py-bas-op-2', title: 'Exponentiation',
                desc: 'Write a function that returns a raised to the power b.',
                inputExample: 'a = 2, b = 3', outputExample: '8',
                constraints: ['0 <= a <= 100', '0 <= b <= 10'],
                templates: { python: 'def power(a, b):\n    return a ** b\n' },
                testCases: [
                  { input: 'a = 2, b = 3', expected: '8' },
                  { input: 'a = 5, b = 0', expected: '1' },
                  { input: 'a = 3, b = 4', expected: '81' }
                ]
              },
              {
                id: 'py-bas-op-3', title: 'Floor Division',
                desc: 'Write a function that returns the floor division (//) of a by b.',
                inputExample: 'a = 17, b = 5', outputExample: '3',
                constraints: ['b != 0'],
                templates: { python: 'def floor_div(a, b):\n    return a // b\n' },
                testCases: [
                  { input: 'a = 17, b = 5', expected: '3' },
                  { input: 'a = 20, b = 3', expected: '6' },
                  { input: 'a = -17, b = 5', expected: '-4' }
                ]
              },
              {
                id: 'py-bas-op-4', title: 'Modulo for Even/Odd',
                desc: 'Write a function that returns "Even" if a number is even, "Odd" if odd.',
                inputExample: 'n = 7', outputExample: '"Odd"',
                constraints: ['-10^9 <= n <= 10^9'],
                templates: { python: "def even_or_odd(n):\n    return 'Even' if n % 2 == 0 else 'Odd'\n" },
                testCases: [
                  { input: 'n = 7', expected: '"Odd"' },
                  { input: 'n = 8', expected: '"Even"' },
                  { input: 'n = 0', expected: '"Even"' }
                ]
              },
              {
                id: 'py-bas-op-5', title: 'Operator Precedence',
                desc: 'Write a function that computes: a + b * c (demonstrating operator precedence).',
                inputExample: 'a = 2, b = 3, c = 4', outputExample: '14',
                constraints: ['-10^6 <= each <= 10^6'],
                templates: { python: 'def precedence(a, b, c):\n    return a + b * c\n' },
                testCases: [
                  { input: 'a = 2, b = 3, c = 4', expected: '14' },
                  { input: 'a = 10, b = 2, c = 5', expected: '20' },
                  { input: 'a = 0, b = 5, c = 5', expected: '25' }
                ]
              },
              {
                id: 'py-bas-op-6', title: 'Average of Three',
                desc: 'Write a function that returns the average of three numbers.',
                inputExample: 'a = 10, b = 20, c = 30', outputExample: '20.0',
                constraints: ['-10^6 <= each <= 10^6'],
                templates: { python: 'def average(a, b, c):\n    return (a + b + c) / 3\n' },
                testCases: [
                  { input: 'a = 10, b = 20, c = 30', expected: '20.0' },
                  { input: 'a = 5, b = 5, c = 5', expected: '5.0' },
                  { input: 'a = 0, b = 0, c = 0', expected: '0.0' }
                ]
              },
              {
                id: 'py-bas-op-7', title: 'Area of Rectangle',
                desc: 'Write a function that returns the area of a rectangle given length and width.',
                inputExample: 'length = 5, width = 3', outputExample: '15',
                constraints: ['1 <= length, width <= 1000'],
                templates: { python: 'def area(length, width):\n    return length * width\n' },
                testCases: [
                  { input: 'length = 5, width = 3', expected: '15' },
                  { input: 'length = 10, width = 10', expected: '100' },
                  { input: 'length = 1, width = 1', expected: '1' }
                ]
              },
              {
                id: 'py-bas-op-8', title: 'Perimeter of Rectangle',
                desc: 'Write a function that returns the perimeter of a rectangle given length and width.',
                inputExample: 'length = 5, width = 3', outputExample: '16',
                constraints: ['1 <= length, width <= 1000'],
                templates: { python: 'def perimeter(length, width):\n    return 2 * (length + width)\n' },
                testCases: [
                  { input: 'length = 5, width = 3', expected: '16' },
                  { input: 'length = 10, width = 10', expected: '40' },
                  { input: 'length = 1, width = 1', expected: '4' }
                ]
              },
              {
                id: 'py-bas-op-9', title: 'Simple Interest',
                desc: 'Write a function that calculates simple interest: (p * r * t) / 100.',
                inputExample: 'p = 1000, r = 5, t = 2', outputExample: '100',
                constraints: ['0 <= p, r, t <= 10^6'],
                templates: { python: 'def simple_interest(p, r, t):\n    return (p * r * t) / 100\n' },
                testCases: [
                  { input: 'p = 1000, r = 5, t = 2', expected: '100' },
                  { input: 'p = 500, r = 10, t = 1', expected: '50' },
                  { input: 'p = 0, r = 5, t = 2', expected: '0' }
                ]
              },
              {
                id: 'py-bas-op-10', title: 'Compound Expression',
                desc: 'Write a function that computes (a + b) * (c - d) / e.',
                inputExample: 'a = 10, b = 5, c = 8, d = 3, e = 2', outputExample: '37.5',
                constraints: ['e != 0'],
                templates: { python: 'def compound_expr(a, b, c, d, e):\n    return (a + b) * (c - d) / e\n' },
                testCases: [
                  { input: 'a = 10, b = 5, c = 8, d = 3, e = 2', expected: '37.5' },
                  { input: 'a = 1, b = 1, c = 5, d = 1, e = 2', expected: '4' },
                  { input: 'a = 0, b = 5, c = 10, d = 5, e = 5', expected: '5' }
                ]
              }
            ]
          },
          {
            id: 'op-mod2',
            title: 'Module 2: Comparison & Logical Operators',
            order: 2,
            questions: [
              {
                id: 'op-log-1', title: 'Leap Year Checker',
                desc: 'Write a function that checks if a given year is a leap year (divisible by 400, or by 4 but not by 100).',
                inputExample: 'year = 2024', outputExample: 'True',
                constraints: ['1000 <= year <= 9999'],
                templates: { python: 'def is_leap_year(year):\n    return (year % 400 == 0) or (year % 4 == 0 and year % 100 != 0)\n' },
                testCases: [
                  { input: 'year = 2024', expected: 'True' },
                  { input: 'year = 2000', expected: 'True' },
                  { input: 'year = 2100', expected: 'False' }
                ]
              },
              {
                id: 'py-bas-op-12', title: 'Max of Two',
                desc: 'Write a function that returns the larger of two numbers using a comparison operator.',
                inputExample: 'a = 10, b = 7', outputExample: '10',
                constraints: ['-10^9 <= a, b <= 10^9'],
                templates: { python: 'def max_of_two(a, b):\n    return a if a > b else b\n' },
                testCases: [
                  { input: 'a = 10, b = 7', expected: '10' },
                  { input: 'a = -5, b = -1', expected: '-1' },
                  { input: 'a = 5, b = 5', expected: '5' }
                ]
              },
              {
                id: 'py-bas-op-13', title: 'Within Range',
                desc: 'Write a function that returns True if x is between low and high (inclusive).',
                inputExample: 'x = 5, low = 1, high = 10', outputExample: 'True',
                constraints: ['-10^6 <= each <= 10^6'],
                templates: { python: 'def in_range(x, low, high):\n    return low <= x <= high\n' },
                testCases: [
                  { input: 'x = 5, low = 1, high = 10', expected: 'True' },
                  { input: 'x = 15, low = 1, high = 10', expected: 'False' },
                  { input: 'x = 1, low = 1, high = 10', expected: 'True' }
                ]
              },
              {
                id: 'py-bas-op-14', title: 'And Operator',
                desc: 'Write a function that returns True if both inputs are positive.',
                inputExample: 'a = 5, b = 10', outputExample: 'True',
                constraints: ['-10^9 <= a, b <= 10^9'],
                templates: { python: 'def both_positive(a, b):\n    return a > 0 and b > 0\n' },
                testCases: [
                  { input: 'a = 5, b = 10', expected: 'True' },
                  { input: 'a = -1, b = 10', expected: 'False' },
                  { input: 'a = 0, b = 5', expected: 'False' }
                ]
              },
              {
                id: 'py-bas-op-15', title: 'Or Operator',
                desc: 'Write a function that returns True if at least one input is positive.',
                inputExample: 'a = -5, b = 10', outputExample: 'True',
                constraints: ['-10^9 <= a, b <= 10^9'],
                templates: { python: 'def at_least_one_positive(a, b):\n    return a > 0 or b > 0\n' },
                testCases: [
                  { input: 'a = -5, b = 10', expected: 'True' },
                  { input: 'a = -1, b = -2', expected: 'False' },
                  { input: 'a = 0, b = 0', expected: 'False' }
                ]
              },
              {
                id: 'py-bas-op-16', title: 'Not Operator',
                desc: 'Write a function that returns the negation of a boolean value.',
                inputExample: 'val = True', outputExample: 'False',
                constraints: ['Input is boolean'],
                templates: { python: 'def negate(val):\n    return not val\n' },
                testCases: [
                  { input: 'val = True', expected: 'False' },
                  { input: 'val = False', expected: 'True' }
                ]
              },
              {
                id: 'py-bas-op-17', title: 'Equality Check',
                desc: 'Write a function that returns True if a and b are equal, False otherwise.',
                inputExample: 'a = 5, b = 5', outputExample: 'True',
                constraints: ['-10^9 <= a, b <= 10^9'],
                templates: { python: 'def is_equal(a, b):\n    return a == b\n' },
                testCases: [
                  { input: 'a = 5, b = 5', expected: 'True' },
                  { input: 'a = 5, b = 10', expected: 'False' },
                  { input: 'a = -1, b = -1', expected: 'True' }
                ]
              },
              {
                id: 'py-bas-op-18', title: 'Not Equal',
                desc: 'Write a function that returns True if a and b are NOT equal.',
                inputExample: 'a = 5, b = 10', outputExample: 'True',
                constraints: ['-10^9 <= a, b <= 10^9'],
                templates: { python: 'def not_equal(a, b):\n    return a != b\n' },
                testCases: [
                  { input: 'a = 5, b = 10', expected: 'True' },
                  { input: 'a = 5, b = 5', expected: 'False' },
                  { input: 'a = -1, b = 0', expected: 'True' }
                ]
              },
              {
                id: 'py-bas-op-19', title: 'Ternary Operator',
                desc: 'Write a function that returns "Adult" if age >= 18, "Minor" otherwise (use ternary/conditional expression).',
                inputExample: 'age = 20', outputExample: '"Adult"',
                constraints: ['0 <= age <= 120'],
                templates: { python: "def check_age(age):\n    return 'Adult' if age >= 18 else 'Minor'\n" },
                testCases: [
                  { input: 'age = 20', expected: '"Adult"' },
                  { input: 'age = 15', expected: '"Minor"' },
                  { input: 'age = 18', expected: '"Adult"' }
                ]
              },
              {
                id: 'py-bas-op-20', title: 'Multiple Conditions',
                desc: 'Write a function that returns "Teen" if age is between 13 and 19, "Child" if under 13, "Adult" if 20+.',
                inputExample: 'age = 16', outputExample: '"Teen"',
                constraints: ['0 <= age <= 120'],
                templates: { python: "def age_group(age):\n    if age >= 20: return 'Adult'\n    if age >= 13: return 'Teen'\n    return 'Child'\n" },
                testCases: [
                  { input: 'age = 16', expected: '"Teen"' },
                  { input: 'age = 25', expected: '"Adult"' },
                  { input: 'age = 8', expected: '"Child"' }
                ]
              }
            ]
          }
        ]
      },
      // ── Topic: Input & Output ────────────────────────────────
      {
        id: 'input-output',
        title: 'Input & Output',
        order: 4,
        modules: [
          {
            id: 'io-mod1',
            title: 'Module 1: print() & input() Basics',
            order: 1,
            questions: [
              {
                id: 'py-bas-io-1', title: 'Print Greeting',
                desc: 'Write a function that takes a name and returns a greeting string: "Hello, {name}!".',
                inputExample: 'name = "Alice"', outputExample: '"Hello, Alice!"',
                constraints: ['1 <= len(name) <= 50'],
                templates: { python: 'def greet(name):\n    return f"Hello, {name}!"\n' },
                testCases: [
                  { input: 'name = "Alice"', expected: '"Hello, Alice!"' },
                  { input: 'name = "Bob"', expected: '"Hello, Bob!"' },
                  { input: 'name = "World"', expected: '"Hello, World!"' }
                ]
              },
              {
                id: 'py-bas-io-2', title: 'Print Multiple Items',
                desc: 'Write a function that takes two strings and returns them joined by a space.',
                inputExample: 'a = "Hello", b = "World"', outputExample: '"Hello World"',
                constraints: ['1 <= len(a), len(b) <= 50'],
                templates: { python: 'def join_strings(a, b):\n    return a + " " + b\n' },
                testCases: [
                  { input: 'a = "Hello", b = "World"', expected: '"Hello World"' },
                  { input: 'a = "Good", b = "Morning"', expected: '"Good Morning"' },
                  { input: 'a = "Hi", b = "There"', expected: '"Hi There"' }
                ]
              },
              {
                id: 'py-bas-io-3', title: 'Print with Separator',
                desc: 'Write a function that takes a list of words and returns them joined by commas.',
                inputExample: 'words = ["apple", "banana", "cherry"]', outputExample: '"apple,banana,cherry"',
                constraints: ['1 <= len(words) <= 10'],
                templates: { python: 'def comma_join(words):\n    return ",".join(words)\n' },
                testCases: [
                  { input: 'words = ["apple", "banana", "cherry"]', expected: '"apple,banana,cherry"' },
                  { input: 'words = ["one"]', expected: '"one"' },
                  { input: 'words = ["a", "b", "c", "d"]', expected: '"a,b,c,d"' }
                ]
              },
              {
                id: 'py-bas-io-4', title: 'Formatted Output',
                desc: 'Write a function that returns "The value of pi is approximately 3.14" formatted with 2 decimal places.',
                inputExample: 'pi = 3.14159', outputExample: '"The value of pi is approximately 3.14"',
                constraints: ['Use f-string formatting'],
                templates: { python: 'def format_pi(pi):\n    return f"The value of pi is approximately {pi:.2f}"\n' },
                testCases: [
                  { input: 'pi = 3.14159', expected: '"The value of pi is approximately 3.14"' },
                  { input: 'pi = 3.1', expected: '"The value of pi is approximately 3.10"' },
                  { input: 'pi = 3.145', expected: '"The value of pi is approximately 3.15"' }
                ]
              },
              {
                id: 'py-bas-io-5', title: 'Number Input',
                desc: 'Write a function that takes a string number like "42" and returns the integer + 10.',
                inputExample: 's = "42"', outputExample: '52',
                constraints: ['-10^6 <= int(s) <= 10^6'],
                templates: { python: 'def add_ten(s):\n    return int(s) + 10\n' },
                testCases: [
                  { input: 's = "42"', expected: '52' },
                  { input: 's = "0"', expected: '10' },
                  { input: 's = "-5"', expected: '5' }
                ]
              },
              {
                id: 'py-bas-io-6', title: 'Escape Sequences',
                desc: 'Write a function that returns a string with a newline between two words: "Hello\\nWorld".',
                inputExample: '', outputExample: '"Hello\\nWorld"',
                constraints: ['Use \\n escape sequence'],
                templates: { python: 'def newline_demo():\n    return "Hello\\nWorld"\n' },
                testCases: [
                  { input: '', expected: '"Hello\\nWorld"' }
                ]
              },
              {
                id: 'py-bas-io-7', title: 'Tab Separated',
                desc: 'Write a function that returns two words separated by a tab: "Hello\\tWorld".',
                inputExample: '', outputExample: '"Hello\\tWorld"',
                constraints: ['Use \\t escape sequence'],
                templates: { python: 'def tab_demo():\n    return "Hello\\tWorld"\n' },
                testCases: [
                  { input: '', expected: '"Hello\\tWorld"' }
                ]
              },
              {
                id: 'py-bas-io-8', title: 'Repetitive Print',
                desc: 'Write a function that returns a string with the word "Hi" repeated n times separated by spaces.',
                inputExample: 'n = 3', outputExample: '"Hi Hi Hi"',
                constraints: ['1 <= n <= 10'],
                templates: { python: 'def repeat_hi(n):\n    return " ".join(["Hi"] * n)\n' },
                testCases: [
                  { input: 'n = 3', expected: '"Hi Hi Hi"' },
                  { input: 'n = 1', expected: '"Hi"' },
                  { input: 'n = 5', expected: '"Hi Hi Hi Hi Hi"' }
                ]
              },
              {
                id: 'py-bas-io-9', title: 'String Padding',
                desc: 'Write a function that right-aligns a string within a field of width 10 by padding with spaces.',
                inputExample: 's = "Hi"', outputExample: '"        Hi"',
                constraints: ['1 <= len(s) <= 10'],
                templates: { python: 'def right_align(s):\n    return s.rjust(10)\n' },
                testCases: [
                  { input: 's = "Hi"', expected: '"        Hi"' },
                  { input: 's = "Python"', expected: '"    Python"' },
                  { input: 's = "1234567890"', expected: '"1234567890"' }
                ]
              },
              {
                id: 'py-bas-io-10', title: 'User Input Simulation',
                desc: 'Write a function that takes two string numbers, converts them to int, and returns their sum.',
                inputExample: 'a = "15", b = "25"', outputExample: '40',
                constraints: ['-10^6 <= int(a), int(b) <= 10^6'],
                templates: { python: 'def sum_strings(a, b):\n    return int(a) + int(b)\n' },
                testCases: [
                  { input: 'a = "15", b = "25"', expected: '40' },
                  { input: 'a = "100", b = "200"', expected: '300' },
                  { input: 'a = "-10", b = "10"', expected: '0' }
                ]
              }
            ]
          }
        ]
      },
      // ── Topic: Comments ──────────────────────────────────────
      {
        id: 'comments',
        title: 'Comments',
        order: 5,
        modules: [
          {
            id: 'cm-mod1',
            title: 'Module 1: Single & Multi-line Comments',
            order: 1,
            questions: [
              {
                id: 'py-bas-cm-1', title: 'Single Line Comment',
                desc: 'Write a function that returns "Hello" and has a single-line comment above the return statement.',
                inputExample: '', outputExample: '"Hello"',
                constraints: ['Use # for comment'],
                templates: { python: 'def hello():\n    # Return greeting\n    return "Hello"\n' },
                testCases: [{ input: '', expected: '"Hello"' }]
              },
              {
                id: 'py-bas-cm-2', title: 'Inline Comment',
                desc: 'Write a function that returns a + b with an inline comment explaining the addition.',
                inputExample: 'a = 3, b = 4', outputExample: '7',
                constraints: ['Use inline comment after code'],
                templates: { python: 'def add(a, b):\n    return a + b  # Add two numbers\n' },
                testCases: [
                  { input: 'a = 3, b = 4', expected: '7' },
                  { input: 'a = 10, b = 20', expected: '30' },
                  { input: 'a = -1, b = 1', expected: '0' }
                ]
              },
              {
                id: 'py-bas-cm-3', title: 'Multi-line Comment',
                desc: 'Write a function that returns "Python" and has a multi-line comment (docstring) describing the function.',
                inputExample: '', outputExample: '"Python"',
                constraints: ['Use """ docstring """'],
                templates: { python: 'def get_python():\n    """Return the string Python."""\n    return "Python"\n' },
                testCases: [{ input: '', expected: '"Python"' }]
              },
              {
                id: 'py-bas-cm-4', title: 'Comment Out Code',
                desc: 'Write a function that takes a and b, returns a * b. Comment out the line that would return a + b.',
                inputExample: 'a = 5, b = 3', outputExample: '15',
                constraints: ['Use # to comment code'],
                templates: { python: 'def multiply(a, b):\n    # return a + b\n    return a * b\n' },
                testCases: [
                  { input: 'a = 5, b = 3', expected: '15' },
                  { input: 'a = 6, b = 7', expected: '42' },
                  { input: 'a = -2, b = 4', expected: '-8' }
                ]
              },
              {
                id: 'py-bas-cm-5', title: 'Function Docstring',
                desc: 'Write a function that takes a number and returns its square. Include a proper docstring describing the function.',
                inputExample: 'n = 4', outputExample: '16',
                constraints: ['Use triple-quoted docstring'],
                templates: { python: 'def square(n):\n    """Return the square of n."""\n    return n * n\n' },
                testCases: [
                  { input: 'n = 4', expected: '16' },
                  { input: 'n = 0', expected: '0' },
                  { input: 'n = -3', expected: '9' }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════
  // CONCEPT 2: CONTROL FLOW
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'control-flow',
    title: 'Control Flow',
    icon: '🔀',
    description: 'Master conditional statements, loops, and pattern matching to control program execution.',
    order: 2,
    topics: [
      // ── Topic: If Else ────────────────────────────────────────
      {
        id: 'if-else',
        title: 'If Else',
        order: 1,
        modules: [
          {
            id: 'if-mod1',
            title: 'Module 1: Basic If-Else Decisions',
            order: 1,
            questions: [
              {
                id: 'cond-if-1', title: 'Grade Calculator',
                desc: 'Write a function that returns the grade: A (>=90), B (>=75), C (>=60), D (>=45), F (<45).',
                inputExample: 'marks = 85', outputExample: '"B"',
                constraints: ['0 <= marks <= 100'],
                templates: { python: "def get_grade(marks):\n    if marks >= 90: return 'A'\n    if marks >= 75: return 'B'\n    if marks >= 60: return 'C'\n    if marks >= 45: return 'D'\n    return 'F'\n" },
                testCases: [
                  { input: 'marks = 85', expected: '"B"' },
                  { input: 'marks = 95', expected: '"A"' },
                  { input: 'marks = 40', expected: '"F"' }
                ]
              },
              {
                id: 'cond-if-2', title: 'Largest of Three',
                desc: 'Write a function that takes three numbers and returns the largest one.',
                inputExample: 'a = 3, b = 7, c = 5', outputExample: '7',
                constraints: ['-10^9 <= a, b, c <= 10^9'],
                templates: { python: 'def largest_of_three(a, b, c):\n    return max(a, b, c)\n' },
                testCases: [
                  { input: 'a = 3, b = 7, c = 5', expected: '7' },
                  { input: 'a = 10, b = 2, c = 15', expected: '15' },
                  { input: 'a = -5, b = -1, c = -10', expected: '-1' }
                ]
              },
              {
                id: 'cond-easy-1', title: 'Even or Odd',
                desc: 'Write a function that returns "Even" if a number is even and "Odd" if it is odd.',
                inputExample: 'n = 7', outputExample: '"Odd"',
                constraints: ['-10^9 <= n <= 10^9'],
                templates: { python: "def even_or_odd(n):\n    return 'Even' if n % 2 == 0 else 'Odd'\n" },
                testCases: [
                  { input: 'n = 7', expected: '"Odd"' },
                  { input: 'n = 8', expected: '"Even"' },
                  { input: 'n = 0', expected: '"Even"' }
                ]
              },
              {
                id: 'cond-easy-2', title: 'Positive or Negative',
                desc: 'Write a function that returns "Positive", "Negative", or "Zero" based on the input number.',
                inputExample: 'n = -5', outputExample: '"Negative"',
                constraints: ['-10^9 <= n <= 10^9'],
                templates: { python: "def check_sign(n):\n    if n > 0: return 'Positive'\n    elif n < 0: return 'Negative'\n    return 'Zero'\n" },
                testCases: [
                  { input: 'n = -5', expected: '"Negative"' },
                  { input: 'n = 100', expected: '"Positive"' },
                  { input: 'n = 0', expected: '"Zero"' }
                ]
              },
              {
                id: 'cond-easy-5', title: 'Max of Two',
                desc: 'Write a function that returns the larger of two numbers using if-else.',
                inputExample: 'a = 10, b = 7', outputExample: '10',
                constraints: ['-10^9 <= a, b <= 10^9'],
                templates: { python: 'def max_of_two(a, b):\n    return a if a > b else b\n' },
                testCases: [
                  { input: 'a = 10, b = 7', expected: '10' },
                  { input: 'a = 12, b = 12', expected: '12' },
                  { input: 'a = -5, b = -2', expected: '-2' }
                ]
              },
              {
                id: 'cond-easy-9', title: 'Smallest of Three',
                desc: 'Write a function that takes three numbers and returns the smallest one.',
                inputExample: 'a = 8, b = 3, c = 5', outputExample: '3',
                constraints: ['-10^9 <= a, b, c <= 10^9'],
                templates: { python: 'def smallest_of_three(a, b, c):\n    return min(a, b, c)\n' },
                testCases: [
                  { input: 'a = 8, b = 3, c = 5', expected: '3' },
                  { input: 'a = 1, b = 2, c = 3', expected: '1' },
                  { input: 'a = 10, b = 0, c = 20', expected: '0' }
                ]
              },
              {
                id: 'cond-easy-10', title: 'Pass or Fail',
                desc: 'Write a function that returns "Pass" if marks >= 40, otherwise "Fail".',
                inputExample: 'marks = 35', outputExample: '"Fail"',
                constraints: ['0 <= marks <= 100'],
                templates: { python: "def pass_or_fail(marks):\n    return 'Pass' if marks >= 40 else 'Fail'\n" },
                testCases: [
                  { input: 'marks = 35', expected: '"Fail"' },
                  { input: 'marks = 40', expected: '"Pass"' },
                  { input: 'marks = 85', expected: '"Pass"' }
                ]
              },
              {
                id: 'cond-easy-6', title: 'Divisible by 3 and 5',
                desc: 'Write a function that returns True if a number is divisible by both 3 and 5.',
                inputExample: 'n = 15', outputExample: 'True',
                constraints: ['-10^9 <= n <= 10^9'],
                templates: { python: 'def is_divisible_by_3_and_5(n):\n    return n % 3 == 0 and n % 5 == 0\n' },
                testCases: [
                  { input: 'n = 15', expected: 'True' },
                  { input: 'n = 9', expected: 'False' },
                  { input: 'n = 30', expected: 'True' }
                ]
              },
              {
                id: 'cond-easy-7', title: 'Character is Digit',
                desc: 'Write a function that returns True if a given character is a digit (0-9).',
                inputExample: 'ch = "7"', outputExample: 'True',
                constraints: ['Input is a single character'],
                templates: { python: 'def is_digit(ch):\n    return ch.isdigit()\n' },
                testCases: [
                  { input: 'ch = "7"', expected: 'True' },
                  { input: 'ch = "a"', expected: 'False' },
                  { input: 'ch = "0"', expected: 'True' }
                ]
              },
              {
                id: 'cond-easy-8', title: 'Absolute Value',
                desc: 'Write a function that returns the absolute value of a number without using built-in abs().',
                inputExample: 'n = -10', outputExample: '10',
                constraints: ['-10^9 <= n <= 10^9'],
                templates: { python: 'def absolute(n):\n    return -n if n < 0 else n\n' },
                testCases: [
                  { input: 'n = -10', expected: '10' },
                  { input: 'n = 50', expected: '50' },
                  { input: 'n = 0', expected: '0' }
                ]
              }
            ]
          }
        ]
      },
      // ── Topic: Nested If ──────────────────────────────────────
      {
        id: 'nested-if',
        title: 'Nested If',
        order: 2,
        modules: [
          {
            id: 'nestif-mod1',
            title: 'Module 1: Nested Conditional Logic',
            order: 1,
            questions: [
              {
                id: 'cond-easy-3', title: 'Vowel or Consonant',
                desc: 'Write a function that checks if a given character is a vowel (a, e, i, o, u) or consonant.',
                inputExample: 'ch = "a"', outputExample: '"Vowel"',
                constraints: ['Input is a single lowercase letter'],
                templates: { python: "def is_vowel(ch):\n    return 'Vowel' if ch in 'aeiou' else 'Consonant'\n" },
                testCases: [
                  { input: 'ch = "a"', expected: '"Vowel"' },
                  { input: 'ch = "b"', expected: '"Consonant"' },
                  { input: 'ch = "e"', expected: '"Vowel"' }
                ]
              },
              {
                id: 'cond-easy-4', title: 'Leap Year',
                desc: 'Write a function that returns true if a given year is a leap year.',
                inputExample: 'year = 2024', outputExample: 'True',
                constraints: ['1000 <= year <= 9999'],
                templates: { python: 'def is_leap_year(year):\n    return (year % 400 == 0) or (year % 4 == 0 and year % 100 != 0)\n' },
                testCases: [
                  { input: 'year = 2024', expected: 'True' },
                  { input: 'year = 2000', expected: 'True' },
                  { input: 'year = 2100', expected: 'False' }
                ]
              },
              {
                id: 'py-cf-nest-3', title: 'Number Category',
                desc: 'Write a function that returns "Positive Even", "Positive Odd", "Negative Even", "Negative Odd", or "Zero" based on input.',
                inputExample: 'n = 5', outputExample: '"Positive Odd"',
                constraints: ['-10^9 <= n <= 10^9'],
                templates: { python: 'def categorize_number(n):\n    if n > 0:\n        return "Positive Even" if n % 2 == 0 else "Positive Odd"\n    elif n < 0:\n        return "Negative Even" if n % 2 == 0 else "Negative Odd"\n    return "Zero"\n' },
                testCases: [
                  { input: 'n = 5', expected: '"Positive Odd"' },
                  { input: 'n = -4', expected: '"Negative Even"' },
                  { input: 'n = 0', expected: '"Zero"' }
                ]
              },
              {
                id: 'py-cf-nest-4', title: 'Triangle Type',
                desc: 'Write a function that returns "Equilateral", "Isosceles", or "Scalene" based on three side lengths.',
                inputExample: 'a = 5, b = 5, c = 5', outputExample: '"Equilateral"',
                constraints: ['1 <= each <= 1000'],
                templates: { python: 'def triangle_type(a, b, c):\n    if a == b == c: return "Equilateral"\n    if a == b or b == c or a == c: return "Isosceles"\n    return "Scalene"\n' },
                testCases: [
                  { input: 'a = 5, b = 5, c = 5', expected: '"Equilateral"' },
                  { input: 'a = 5, b = 5, c = 3', expected: '"Isosceles"' },
                  { input: 'a = 3, b = 4, c = 5', expected: '"Scalene"' }
                ]
              },
              {
                id: 'py-cf-nest-5', title: 'Divisibility Check',
                desc: 'Write a function that returns which numbers from 2 to 6 divide the input n (e.g., "2,3,6" or "None").',
                inputExample: 'n = 12', outputExample: '"2,3,4,6"',
                constraints: ['1 <= n <= 1000'],
                templates: { python: 'def divisible_by(n):\n    result = [str(d) for d in range(2, 7) if n % d == 0]\n    return ",".join(result) if result else "None"\n' },
                testCases: [
                  { input: 'n = 12', expected: '"2,3,4,6"' },
                  { input: 'n = 7', expected: '"None"' },
                  { input: 'n = 10', expected: '"2,5"' }
                ]
              },
              {
                id: 'py-cf-nest-6', title: 'Character Type',
                desc: 'Write a function that returns "Uppercase", "Lowercase", "Digit", or "Special" based on input character.',
                inputExample: 'ch = "A"', outputExample: '"Uppercase"',
                constraints: ['Single character input'],
                templates: { python: 'def char_type(ch):\n    if ch.isupper(): return "Uppercase"\n    if ch.islower(): return "Lowercase"\n    if ch.isdigit(): return "Digit"\n    return "Special"\n' },
                testCases: [
                  { input: 'ch = "A"', expected: '"Uppercase"' },
                  { input: 'ch = "z"', expected: '"Lowercase"' },
                  { input: 'ch = "7"', expected: '"Digit"' }
                ]
              },
              {
                id: 'py-cf-nest-7', title: 'Discount Calculator',
                desc: 'Write a function that applies discount: >1000 -> 20%, >500 -> 10%, >100 -> 5%, else no discount. Return final price.',
                inputExample: 'price = 1200', outputExample: '960.0',
                constraints: ['0 <= price <= 10^6'],
                templates: { python: 'def apply_discount(price):\n    if price > 1000: return price * 0.8\n    if price > 500: return price * 0.9\n    if price > 100: return price * 0.95\n    return float(price)\n' },
                testCases: [
                  { input: 'price = 1200', expected: '960.0' },
                  { input: 'price = 600', expected: '540.0' },
                  { input: 'price = 50', expected: '50' }
                ]
              },
              {
                id: 'py-cf-nest-8', title: 'BMI Category',
                desc: 'Write a function that returns BMI category: Underweight (<18.5), Normal (18.5-25), Overweight (25-30), Obese (>30).',
                inputExample: 'bmi = 22.5', outputExample: '"Normal"',
                constraints: ['10 <= bmi <= 50'],
                templates: { python: 'def bmi_category(bmi):\n    if bmi > 30: return "Obese"\n    if bmi > 25: return "Overweight"\n    if bmi >= 18.5: return "Normal"\n    return "Underweight"\n' },
                testCases: [
                  { input: 'bmi = 22.5', expected: '"Normal"' },
                  { input: 'bmi = 32', expected: '"Obese"' },
                  { input: 'bmi = 16', expected: '"Underweight"' }
                ]
              },
              {
                id: 'py-cf-nest-9', title: 'Date Validator',
                desc: 'Write a function that takes day, month, year and returns True if the date is valid, False otherwise. Consider leap years.',
                inputExample: 'd = 29, m = 2, y = 2024', outputExample: 'True',
                constraints: ['1 <= d <= 31', '1 <= m <= 12', '1900 <= y <= 2100'],
                templates: { python: 'def valid_date(d, m, y):\n    if m in (4, 6, 9, 11): return 1 <= d <= 30\n    if m == 2:\n        leap = (y % 400 == 0) or (y % 4 == 0 and y % 100 != 0)\n        return 1 <= d <= (29 if leap else 28)\n    return 1 <= d <= 31\n' },
                testCases: [
                  { input: 'd = 29, m = 2, y = 2024', expected: 'True' },
                  { input: 'd = 29, m = 2, y = 2023', expected: 'False' },
                  { input: 'd = 31, m = 4, y = 2024', expected: 'False' }
                ]
              },
              {
                id: 'py-cf-nest-10', title: 'Exam Eligibility',
                desc: 'Write a function that returns "Eligible" if attendance >= 75 and marks >= 40, else returns the reason: "Low Attendance" or "Low Marks" or "Both".',
                inputExample: 'attendance = 80, marks = 35', outputExample: '"Low Marks"',
                constraints: ['0 <= attendance <= 100', '0 <= marks <= 100'],
                templates: { python: 'def exam_eligibility(attendance, marks):\n    if attendance >= 75 and marks >= 40: return "Eligible"\n    if attendance < 75 and marks < 40: return "Both"\n    if attendance < 75: return "Low Attendance"\n    return "Low Marks"\n' },
                testCases: [
                  { input: 'attendance = 80, marks = 35', expected: '"Low Marks"' },
                  { input: 'attendance = 70, marks = 50', expected: '"Low Attendance"' },
                  { input: 'attendance = 85, marks = 60', expected: '"Eligible"' }
                ]
              }
            ]
          }
        ]
      },
      // ── Topic: Match/Switch ───────────────────────────────────
      {
        id: 'match-switch',
        title: 'Match / Switch',
        order: 3,
        modules: [
          {
            id: 'match-mod1',
            title: 'Module 1: Pattern Matching',
            order: 1,
            questions: [
              {
                id: 'cond-sw-1', title: 'Day of Week',
                desc: 'Write a function that takes a number (1-7) and returns the corresponding day name (1=Monday...7=Sunday).',
                inputExample: 'n = 3', outputExample: '"Wednesday"',
                constraints: ['1 <= n <= 7'],
                templates: { python: "def day_of_week(n):\n    days = {1:'Monday',2:'Tuesday',3:'Wednesday',4:'Thursday',5:'Friday',6:'Saturday',7:'Sunday'}\n    return days.get(n, 'Invalid')\n" },
                testCases: [
                  { input: 'n = 3', expected: '"Wednesday"' },
                  { input: 'n = 7', expected: '"Sunday"' },
                  { input: 'n = 9', expected: '"Invalid"' }
                ]
              },
              {
                id: 'py-cf-match-2', title: 'Month Name',
                desc: 'Write a function that takes a number (1-12) and returns the corresponding month name.',
                inputExample: 'n = 1', outputExample: '"January"',
                constraints: ['1 <= n <= 12'],
                templates: { python: 'def month_name(n):\n    months = {1:"January",2:"February",3:"March",4:"April",5:"May",6:"June",7:"July",8:"August",9:"September",10:"October",11:"November",12:"December"}\n    return months.get(n, "Invalid")\n' },
                testCases: [
                  { input: 'n = 1', expected: '"January"' },
                  { input: 'n = 6', expected: '"June"' },
                  { input: 'n = 13', expected: '"Invalid"' }
                ]
              },
              {
                id: 'py-cf-match-3', title: 'Simple Calculator',
                desc: 'Write a function that takes op, a, b and returns result using a dictionary/switch pattern.',
                inputExample: 'op = "+", a = 10, b = 5', outputExample: '15',
                constraints: ['op is one of +, -, *, /'],
                templates: { python: "def calc(op, a, b):\n    ops = {'+': a + b, '-': a - b, '*': a * b, '/': a / b if b else 'Error'}\n    return ops.get(op, 'Invalid')\n" },
                testCases: [
                  { input: 'op = "+", a = 10, b = 5', expected: '15' },
                  { input: 'op = "/", a = 10, b = 0', expected: '"Error"' },
                  { input: 'op = "^", a = 2, b = 3', expected: '"Invalid"' }
                ]
              },
              {
                id: 'py-cf-match-4', title: 'Traffic Light',
                desc: 'Write a function that takes a color ("red", "yellow", "green") and returns the action ("Stop", "Ready", "Go").',
                inputExample: 'color = "red"', outputExample: '"Stop"',
                constraints: ['Input is lowercase'],
                templates: { python: "def traffic_light(color):\n    actions = {'red': 'Stop', 'yellow': 'Ready', 'green': 'Go'}\n    return actions.get(color, 'Invalid')\n" },
                testCases: [
                  { input: 'color = "red"', expected: '"Stop"' },
                  { input: 'color = "green"', expected: '"Go"' },
                  { input: 'color = "blue"', expected: '"Invalid"' }
                ]
              },
              {
                id: 'py-cf-match-5', title: 'Grade Switch',
                desc: 'Write a function that returns "Excellent" for A, "Good" for B, "Average" for C, "Poor" for D, "Fail" for F.',
                inputExample: 'grade = "A"', outputExample: '"Excellent"',
                constraints: ['Input is uppercase letter'],
                templates: { python: "def grade_description(grade):\n    desc = {'A': 'Excellent', 'B': 'Good', 'C': 'Average', 'D': 'Poor', 'F': 'Fail'}\n    return desc.get(grade, 'Invalid')\n" },
                testCases: [
                  { input: 'grade = "A"', expected: '"Excellent"' },
                  { input: 'grade = "C"', expected: '"Average"' },
                  { input: 'grade = "F"', expected: '"Fail"' }
                ]
              },
              {
                id: 'py-cf-match-6', title: 'Season Finder',
                desc: 'Write a function that returns the season: Spring (Mar-May), Summer (Jun-Aug), Autumn (Sep-Nov), Winter (Dec-Feb).',
                inputExample: 'month = "Apr"', outputExample: '"Spring"',
                constraints: ['Input is 3-letter month abbreviation'],
                templates: { python: "def season(month):\n    seasons = {'Mar':'Spring','Apr':'Spring','May':'Spring','Jun':'Summer','Jul':'Summer','Aug':'Summer','Sep':'Autumn','Oct':'Autumn','Nov':'Autumn','Dec':'Winter','Jan':'Winter','Feb':'Winter'}\n    return seasons.get(month, 'Invalid')\n" },
                testCases: [
                  { input: 'month = "Apr"', expected: '"Spring"' },
                  { input: 'month = "Jul"', expected: '"Summer"' },
                  { input: 'month = "Jan"', expected: '"Winter"' }
                ]
              },
              {
                id: 'py-cf-match-7', title: 'HTTP Status',
                desc: 'Write a function that returns the meaning: 200="OK", 404="Not Found", 500="Server Error", else "Unknown".',
                inputExample: 'code = 200', outputExample: '"OK"',
                constraints: ['Code is integer'],
                templates: { python: "def http_status(code):\n    status = {200: 'OK', 201: 'Created', 400: 'Bad Request', 404: 'Not Found', 500: 'Server Error'}\n    return status.get(code, 'Unknown')\n" },
                testCases: [
                  { input: 'code = 200', expected: '"OK"' },
                  { input: 'code = 404', expected: '"Not Found"' },
                  { input: 'code = 503', expected: '"Unknown"' }
                ]
              },
              {
                id: 'py-cf-match-8', title: 'Number to Words',
                desc: 'Write a function that returns the English word for numbers 0-9 using a dictionary.',
                inputExample: 'n = 4', outputExample: '"four"',
                constraints: ['0 <= n <= 9'],
                templates: { python: 'def num_to_word(n):\n    words = {0:"zero",1:"one",2:"two",3:"three",4:"four",5:"five",6:"six",7:"seven",8:"eight",9:"nine"}\n    return words.get(n, "Invalid")\n' },
                testCases: [
                  { input: 'n = 4', expected: '"four"' },
                  { input: 'n = 0', expected: '"zero"' },
                  { input: 'n = 9', expected: '"nine"' }
                ]
              },
              {
                id: 'py-cf-match-9', title: 'Currency Converter',
                desc: 'Write a function that converts USD to target currency: EUR (0.85), GBP (0.73), JPY (110), INR (74.5).',
                inputExample: 'amount = 100, target = "EUR"', outputExample: '85.0',
                constraints: ['amount >= 0', 'target is one of EUR, GBP, JPY, INR'],
                templates: { python: 'def convert_currency(amount, target):\n    rates = {"EUR": 0.85, "GBP": 0.73, "JPY": 110, "INR": 74.5}\n    return amount * rates.get(target, 0)\n' },
                testCases: [
                  { input: 'amount = 100, target = "EUR"', expected: '85.0' },
                  { input: 'amount = 50, target = "GBP"', expected: '36.5' },
                  { input: 'amount = 10, target = "JPY"', expected: '1100' }
                ]
              },
              {
                id: 'py-cf-match-10', title: 'Menu Display',
                desc: 'Write a function that takes a menu choice (1-4) and returns: 1="Deposit", 2="Withdraw", 3="Balance", 4="Exit", else "Invalid".',
                inputExample: 'choice = 1', outputExample: '"Deposit"',
                constraints: ['1 <= choice <= 5'],
                templates: { python: 'def menu_option(choice):\n    menu = {1: "Deposit", 2: "Withdraw", 3: "Balance", 4: "Exit"}\n    return menu.get(choice, "Invalid")\n' },
                testCases: [
                  { input: 'choice = 1', expected: '"Deposit"' },
                  { input: 'choice = 4', expected: '"Exit"' },
                  { input: 'choice = 9', expected: '"Invalid"' }
                ]
              }
            ]
          }
        ]
      },
      // ── Topic: For Loop ──────────────────────────────────────
      {
        id: 'for-loop',
        title: 'For Loop',
        order: 4,
        modules: [
          {
            id: 'for-mod1',
            title: 'Module 1: Basic For Loop',
            order: 1,
            questions: (EXISTING_QS['for-basics-1'] ? [
              EXISTING_QS['for-basics-1'], EXISTING_QS['for-basics-2'], EXISTING_QS['for-basics-3'],
              EXISTING_QS['for-basics-4'], EXISTING_QS['for-basics-5'], EXISTING_QS['for-basics-6'],
              EXISTING_QS['for-basics-7'], EXISTING_QS['for-basics-8'], EXISTING_QS['for-basics-9'],
              EXISTING_QS['for-basics-10']
            ].map((q, i) => ({
              ...q,
              testCases: [
                { input: q.inputExample || '', expected: q.outputExample || '' },
                { input: q.inputExample || '', expected: q.outputExample || '' },
                { input: q.inputExample || '', expected: q.outputExample || '' }
              ]
            })) : [])
          },
          {
            id: 'for-mod2',
            title: 'Module 2: For Loop + If Else',
            order: 2,
            questions: (EXISTING_QS['for-if-1'] ? [
              EXISTING_QS['for-if-1'], EXISTING_QS['for-if-2'], EXISTING_QS['for-if-3'],
              EXISTING_QS['for-if-4'], EXISTING_QS['for-if-5'], EXISTING_QS['for-if-6'],
              EXISTING_QS['for-if-7'], EXISTING_QS['for-if-8'], EXISTING_QS['for-if-9'],
              EXISTING_QS['for-if-10']
            ].map((q, i) => ({
              ...q,
              testCases: [
                { input: q.inputExample || '', expected: q.outputExample || '' },
                { input: q.inputExample || '', expected: q.outputExample || '' },
                { input: q.inputExample || '', expected: q.outputExample || '' }
              ]
            })) : [])
          },
          {
            id: 'for-mod3',
            title: 'Module 3: Star Patterns',
            order: 3,
            questions: (EXISTING_QS['for-star-1'] ? [
              EXISTING_QS['for-star-1'], EXISTING_QS['for-star-2'], EXISTING_QS['for-star-3'],
              EXISTING_QS['for-star-4'], EXISTING_QS['for-star-5'], EXISTING_QS['for-star-6'],
              EXISTING_QS['for-star-7'], EXISTING_QS['for-star-8'], EXISTING_QS['for-star-9'],
              EXISTING_QS['for-star-10']
            ].map((q, i) => ({
              ...q,
              testCases: [
                { input: q.inputExample || '', expected: q.outputExample || '' },
                { input: q.inputExample || '', expected: q.outputExample || '' },
                { input: q.inputExample || '', expected: q.outputExample || '' }
              ]
            })) : [])
          },
          {
            id: 'for-mod4',
            title: 'Module 4: Number Patterns',
            order: 4,
            questions: (EXISTING_QS['for-num-1'] ? [
              EXISTING_QS['for-num-1'], EXISTING_QS['for-num-2'], EXISTING_QS['for-num-3'],
              EXISTING_QS['for-num-4'], EXISTING_QS['for-num-5'], EXISTING_QS['for-num-6'],
              EXISTING_QS['for-num-7'], EXISTING_QS['for-num-8'], EXISTING_QS['for-num-9'],
              EXISTING_QS['for-num-10']
            ].map((q, i) => ({
              ...q,
              testCases: [
                { input: q.inputExample || '', expected: q.outputExample || '' },
                { input: q.inputExample || '', expected: q.outputExample || '' },
                { input: q.inputExample || '', expected: q.outputExample || '' }
              ]
            })) : [])
          },
          {
            id: 'for-mod5',
            title: 'Module 5: Alphabet Patterns',
            order: 5,
            questions: (EXISTING_QS['for-alpha-1'] ? [
              EXISTING_QS['for-alpha-1'], EXISTING_QS['for-alpha-2'], EXISTING_QS['for-alpha-3'],
              EXISTING_QS['for-alpha-4'], EXISTING_QS['for-alpha-5'], EXISTING_QS['for-alpha-6'],
              EXISTING_QS['for-alpha-7'], EXISTING_QS['for-alpha-8'], EXISTING_QS['for-alpha-9'],
              EXISTING_QS['for-alpha-10']
            ].map((q, i) => ({
              ...q,
              testCases: [
                { input: q.inputExample || '', expected: q.outputExample || '' },
                { input: q.inputExample || '', expected: q.outputExample || '' },
                { input: q.inputExample || '', expected: q.outputExample || '' }
              ]
            })) : [])
          }
        ]
      },
      // ── Topic: While Loop ────────────────────────────────────
      {
        id: 'while-loop',
        title: 'While Loop',
        order: 5,
        modules: [
          {
            id: 'while-mod1',
            title: 'Module 1: While Loop Basics',
            order: 1,
            questions: (EXISTING_QS['while-1'] ? [
              EXISTING_QS['while-1'], EXISTING_QS['while-2'], EXISTING_QS['while-3'],
              EXISTING_QS['while-4'], EXISTING_QS['while-5'], EXISTING_QS['while-6'],
              EXISTING_QS['while-7'], EXISTING_QS['while-8'], EXISTING_QS['while-9'],
              EXISTING_QS['while-10']
            ].map((q, i) => ({
              ...q,
              testCases: [
                { input: q.inputExample || '', expected: q.outputExample || '' },
                { input: q.inputExample || '', expected: q.outputExample || '' },
                { input: q.inputExample || '', expected: q.outputExample || '' }
              ]
            })) : [])
          },
          {
            id: 'while-mod2',
            title: 'Module 2: Number Problems',
            order: 2,
            questions: (EXISTING_QS['while-adv-1'] ? [
              EXISTING_QS['while-adv-1'], EXISTING_QS['while-adv-2'], EXISTING_QS['while-adv-3'],
              EXISTING_QS['while-adv-4'], EXISTING_QS['while-adv-5'], EXISTING_QS['while-adv-6'],
              EXISTING_QS['while-adv-7'], EXISTING_QS['while-adv-8'], EXISTING_QS['while-adv-9'],
              EXISTING_QS['while-adv-10']
            ].map((q, i) => ({
              ...q,
              testCases: [
                { input: q.inputExample || '', expected: q.outputExample || '' },
                { input: q.inputExample || '', expected: q.outputExample || '' },
                { input: q.inputExample || '', expected: q.outputExample || '' }
              ]
            })) : [])
          }
        ]
      },
      // ── Topic: Nested Loops ──────────────────────────────────
      {
        id: 'nested-loops',
        title: 'Nested Loops',
        order: 7,
        modules: [
          {
            id: 'nestloop-mod1',
            title: 'Module 1: Nested Loop Patterns',
            order: 1,
            questions: [
              {
                id: 'cond-pat-1', title: 'Right Triangle',
                desc: 'Write a function that prints a right-angled triangle pattern of stars with n rows.',
                inputExample: 'n = 4', outputExample: '*\\n**\\n***\\n****',
                constraints: ['1 <= n <= 20'],
                templates: { python: "def right_triangle(n):\n    lines = []\n    for i in range(1, n + 1):\n        lines.append('*' * i)\n    return '\\n'.join(lines)\n" },
                testCases: [
                  { input: 'n = 4', expected: '*\\n**\\n***\\n****' },
                  { input: 'n = 2', expected: '*\\n**' },
                  { input: 'n = 1', expected: '*' }
                ]
              },
              {
                id: 'cond-pat-2', title: 'Pyramid Pattern',
                desc: 'Write a function that prints a centered pyramid of stars with n rows.',
                inputExample: 'n = 3', outputExample: '  *\\n ***\\n*****',
                constraints: ['1 <= n <= 15'],
                templates: { python: "def pyramid(n):\n    lines = []\n    for i in range(1, n + 1):\n        spaces = ' ' * (n - i)\n        stars = '*' * (2 * i - 1)\n        lines.append(spaces + stars)\n    return '\\n'.join(lines)\n" },
                testCases: [
                  { input: 'n = 3', expected: '  *\\n ***\\n*****' },
                  { input: 'n = 2', expected: ' *\\n***' },
                  { input: 'n = 1', expected: '*' }
                ]
              },
              {
                id: 'cond-pat-3', title: 'Inverted Right Triangle',
                desc: 'Write a function that prints an inverted right-angled triangle of stars with n rows.',
                inputExample: 'n = 4', outputExample: '****\\n***\\n**\\n*',
                constraints: ['1 <= n <= 20'],
                templates: { python: "def inverted_right_triangle(n):\n    lines = []\n    for i in range(n, 0, -1):\n        lines.append('*' * i)\n    return '\\n'.join(lines)\n" },
                testCases: [
                  { input: 'n = 4', expected: '****\\n***\\n**\\n*' },
                  { input: 'n = 2', expected: '**\\n*' },
                  { input: 'n = 1', expected: '*' }
                ]
              },
              {
                id: 'cond-pat-4', title: 'Inverted Pyramid',
                desc: 'Write a function that prints an inverted centered pyramid with n rows.',
                inputExample: 'n = 3', outputExample: '*****\\n ***\\n  *',
                constraints: ['1 <= n <= 15'],
                templates: { python: "def inverted_pyramid(n):\n    lines = []\n    for i in range(n, 0, -1):\n        spaces = ' ' * (n - i)\n        stars = '*' * (2 * i - 1)\n        lines.append(spaces + stars)\n    return '\\n'.join(lines)\n" },
                testCases: [
                  { input: 'n = 3', expected: '*****\\n ***\\n  *' },
                  { input: 'n = 2', expected: '***\\n *' },
                  { input: 'n = 1', expected: '*' }
                ]
              },
              {
                id: 'cond-pat-5', title: 'Right Number Triangle',
                desc: 'Write a function that prints a right triangle with row numbers 1 to i.',
                inputExample: 'n = 4', outputExample: '1\\n12\\n123\\n1234',
                constraints: ['1 <= n <= 9'],
                templates: { python: "def number_triangle(n):\n    lines = []\n    for i in range(1, n + 1):\n        lines.append(''.join(str(j) for j in range(1, i + 1)))\n    return '\\n'.join(lines)\n" },
                testCases: [
                  { input: 'n = 4', expected: '1\\n12\\n123\\n1234' },
                  { input: 'n = 2', expected: '1\\n12' },
                  { input: 'n = 1', expected: '1' }
                ]
              },
              {
                id: 'cond-pat-6', title: 'Mirrored Right Triangle',
                desc: 'Write a function that prints a right-aligned right triangle of stars.',
                inputExample: 'n = 4', outputExample: '   *\\n  **\\n ***\\n****',
                constraints: ['1 <= n <= 20'],
                templates: { python: "def mirrored_right_triangle(n):\n    lines = []\n    for i in range(1, n + 1):\n        spaces = ' ' * (n - i)\n        stars = '*' * i\n        lines.append(spaces + stars)\n    return '\\n'.join(lines)\n" },
                testCases: [
                  { input: 'n = 4', expected: '   *\\n  **\\n ***\\n****' },
                  { input: 'n = 2', expected: ' *\\n**' },
                  { input: 'n = 1', expected: '*' }
                ]
              },
              {
                id: 'cond-pat-7', title: 'Hollow Right Triangle',
                desc: 'Write a function that prints a hollow right-angled triangle. Only border has stars.',
                inputExample: 'n = 5', outputExample: '*\\n**\\n* *\\n*  *\\n*****',
                constraints: ['3 <= n <= 20'],
                templates: { python: "def hollow_right_triangle(n):\n    lines = []\n    for i in range(1, n + 1):\n        if i <= 2 or i == n:\n            lines.append('*' * i)\n        else:\n            lines.append('*' + ' ' * (i - 2) + '*')\n    return '\\n'.join(lines)\n" },
                testCases: [
                  { input: 'n = 5', expected: '*\\n**\\n* *\\n*  *\\n*****' },
                  { input: 'n = 3', expected: '*\\n**\\n***' },
                  { input: 'n = 4', expected: '*\\n**\\n* *\\n****' }
                ]
              },
              {
                id: 'cond-pat-8', title: 'Binary Triangle',
                desc: 'Write a function that prints a binary triangle of 0s and 1s with n rows, alternating.',
                inputExample: 'n = 4', outputExample: '1\\n01\\n101\\n0101',
                constraints: ['1 <= n <= 10'],
                templates: { python: "def binary_triangle(n):\n    lines = []\n    for i in range(1, n + 1):\n        row = ''\n        for j in range(i):\n            row += '1' if (i + j) % 2 == 1 else '0'\n        lines.append(row)\n    return '\\n'.join(lines)\n" },
                testCases: [
                  { input: 'n = 4', expected: '1\\n01\\n101\\n0101' },
                  { input: 'n = 2', expected: '1\\n01' },
                  { input: 'n = 1', expected: '1' }
                ]
              },
              {
                id: 'cond-pat-9', title: 'Increasing Number Triangle',
                desc: 'Write a function that prints a triangle where row i has i copies of i.',
                inputExample: 'n = 4', outputExample: '1\\n22\\n333\\n4444',
                constraints: ['1 <= n <= 9'],
                templates: { python: "def increasing_num_triangle(n):\n    lines = []\n    for i in range(1, n + 1):\n        lines.append(str(i) * i)\n    return '\\n'.join(lines)\n" },
                testCases: [
                  { input: 'n = 4', expected: '1\\n22\\n333\\n4444' },
                  { input: 'n = 2', expected: '1\\n22' },
                  { input: 'n = 1', expected: '1' }
                ]
              },
              {
                id: 'cond-pat-10', title: 'Decreasing Number Triangle',
                desc: 'Write a function that prints a triangle where row i has numbers n down to (n-i+1).',
                inputExample: 'n = 4', outputExample: '4\\n43\\n432\\n4321',
                constraints: ['1 <= n <= 9'],
                templates: { python: "def decreasing_num_triangle(n):\n    lines = []\n    for i in range(1, n + 1):\n        row = ''.join(str(n - j) for j in range(i))\n        lines.append(row)\n    return '\\n'.join(lines)\n" },
                testCases: [
                  { input: 'n = 4', expected: '4\\n43\\n432\\n4321' },
                  { input: 'n = 2', expected: '4\\n43' },
                  { input: 'n = 1', expected: '4' }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════
  // CONCEPT 3: FUNCTIONS (stub)
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'functions',
    title: 'Functions',
    icon: '⚙️',
    description: 'Learn to define and use functions — parameters, return values, scope, lambdas, and recursion.',
    order: 3,
    topics: [
      {
        id: 'func-basics',
        title: 'Function Basics',
        order: 1,
        modules: [
          {
            id: 'func-mod1',
            title: 'Module 1: Define & Call Functions',
            order: 1,
            questions: [
              { id: 'py-fn-1', title: 'Simple Function', desc: 'Write a function named greet that returns "Hello, World!".', inputExample: '', outputExample: '"Hello, World!"', constraints: ['Function name must be greet'], templates: { python: 'def greet():\n    return "Hello, World!"\n' }, testCases: [{ input: '', expected: '"Hello, World!"' }] },
              { id: 'py-fn-2', title: 'Function with Parameter', desc: 'Write a function that takes a name and returns "Hello, {name}!".', inputExample: 'name = "Alice"', outputExample: '"Hello, Alice!"', constraints: ['1 <= len(name) <= 50'], templates: { python: 'def greet(name):\n    return f"Hello, {name}!"\n' }, testCases: [{ input: 'name = "Alice"', expected: '"Hello, Alice!"' }, { input: 'name = "Bob"', expected: '"Hello, Bob!"' }] },
              { id: 'py-fn-3', title: 'Multiple Parameters', desc: 'Write a function that takes first and last name and returns the full name.', inputExample: 'first = "John", last = "Doe"', outputExample: '"John Doe"', constraints: ['1 <= len <= 50'], templates: { python: 'def full_name(first, last):\n    return f"{first} {last}"\n' }, testCases: [{ input: 'first = "John", last = "Doe"', expected: '"John Doe"' }] },
              { id: 'py-fn-4', title: 'Return vs Print', desc: 'Write a function that takes a number and RETURNS its double (do not print).', inputExample: 'n = 5', outputExample: '10', constraints: ['-10^6 <= n <= 10^6'], templates: { python: 'def double(n):\n    return n * 2\n' }, testCases: [{ input: 'n = 5', expected: '10' }] },
              { id: 'py-fn-5', title: 'Empty Function', desc: 'Write a function that does nothing (use pass) and returns None.', inputExample: '', outputExample: 'None', constraints: [], templates: { python: 'def do_nothing():\n    pass\n' }, testCases: [{ input: '', expected: 'None' }] },
              { id: 'py-fn-6', title: 'Call One Function From Another', desc: 'Write function square(n) that returns n*n, and sum_of_squares(a,b) that returns square(a)+square(b).', inputExample: 'a = 3, b = 4', outputExample: '25', constraints: ['-100 <= a,b <= 100'], templates: { python: 'def square(n):\n    return n * n\ndef sum_of_squares(a, b):\n    return square(a) + square(b)\n' }, testCases: [{ input: 'a = 3, b = 4', expected: '25' }] },
              { id: 'py-fn-7', title: 'Function Composition', desc: 'Write a function double(n) and add_one(n). Compose them: add_one(double(n)).', inputExample: 'n = 5', outputExample: '11', constraints: ['-10^6 <= n <= 10^6'], templates: { python: 'def double(n):\n    return n * 2\ndef add_one(n):\n    return n + 1\ndef compose(n):\n    return add_one(double(n))\n' }, testCases: [{ input: 'n = 5', expected: '11' }] },
              { id: 'py-fn-8', title: 'Boolean Return', desc: 'Write a function that returns True if a number is positive.', inputExample: 'n = 5', outputExample: 'True', constraints: ['-10^9 <= n <= 10^9'], templates: { python: 'def is_positive(n):\n    return n > 0\n' }, testCases: [{ input: 'n = 5', expected: 'True' }, { input: 'n = -3', expected: 'False' }] },
              { id: 'py-fn-9', title: 'Docstring', desc: 'Write a function with a docstring that describes what it does.', inputExample: '', outputExample: '"Computes the cube of n"', constraints: [], templates: { python: 'def cube(n):\n    """Computes the cube of n."""\n    return n ** 3\n' }, testCases: [{ input: '', expected: '"Computes the cube of n"' }] },
              { id: 'py-fn-10', title: 'Multiple Returns', desc: 'Write a function that takes a number and returns (number, square, cube) as a tuple.', inputExample: 'n = 3', outputExample: '[3, 9, 27]', constraints: ['-100 <= n <= 100'], templates: { python: 'def get_stats(n):\n    return n, n*n, n**3\n' }, testCases: [{ input: 'n = 3', expected: '[3, 9, 27]' }] }
            ]
          }
        ]
      },
      {
        id: 'func-params',
        title: 'Parameters',
        order: 2,
        modules: [
          {
            id: 'func-mod2',
            title: 'Module 1: Parameter Types',
            order: 1,
            questions: [
              { id: 'py-fn-p1', title: 'Default Parameter', desc: 'Write a function with default value b=1 that returns a+b.', inputExample: 'a = 5', outputExample: '6', constraints: [], templates: { python: 'def add_default(a, b=1):\n    return a + b\n' }, testCases: [{ input: 'a = 5', expected: '6' }] },
              { id: 'py-fn-p2', title: 'Keyword Arguments', desc: 'Write a function that takes a, b, c and returns their sum when called as sum_all(c=3, a=1, b=2).', inputExample: 'a = 1, b = 2, c = 3', outputExample: '6', constraints: [], templates: { python: 'def sum_all(a, b, c):\n    return a + b + c\n' }, testCases: [{ input: 'a = 1, b = 2, c = 3', expected: '6' }] },
              { id: 'py-fn-p3', title: 'Variable Arguments (*args)', desc: 'Write a function that sums any number of arguments using *args.', inputExample: 'args = [1, 2, 3, 4]', outputExample: '10', constraints: [], templates: { python: 'def sum_all(*args):\n    return sum(args)\n' }, testCases: [{ input: 'args = [1, 2, 3, 4]', expected: '10' }] },
              { id: 'py-fn-p4', title: 'Keyword Arguments (**kwargs)', desc: 'Write a function that returns the value for key "name" from **kwargs.', inputExample: 'kwargs = {"name": "Alice", "age": 25}', outputExample: '"Alice"', constraints: [], templates: { python: 'def get_name(**kwargs):\n    return kwargs.get("name")\n' }, testCases: [{ input: 'kwargs = {"name": "Alice", "age": 25}', expected: '"Alice"' }] },
              { id: 'py-fn-p5', title: 'Positional-Only Parameters', desc: 'Write a function where a and b are positional-only (use / in Python 3.8+).', inputExample: 'a = 3, b = 4', outputExample: '12', constraints: [], templates: { python: 'def multiply(a, b, /):\n    return a * b\n' }, testCases: [{ input: 'a = 3, b = 4', expected: '12' }] }
            ]
          }
        ]
      },
      {
        id: 'func-lambda',
        title: 'Lambda',
        order: 5,
        modules: [
          {
            id: 'func-mod5',
            title: 'Module 1: Lambda Functions',
            order: 1,
            questions: [
              { id: 'py-fn-l1', title: 'Simple Lambda', desc: 'Use a lambda to return the square of n. Assign it to variable square and call it.', inputExample: 'n = 5', outputExample: '25', constraints: ['Use lambda keyword'], templates: { python: 'square = lambda n: n * n\ndef use_lambda(n):\n    return square(n)\n' }, testCases: [{ input: 'n = 5', expected: '25' }] },
              { id: 'py-fn-l2', title: 'Lambda with Map', desc: 'Use map() with a lambda to double each element in a list.', inputExample: 'nums = [1, 2, 3]', outputExample: '[2, 4, 6]', constraints: ['Use map with lambda'], templates: { python: 'def double_list(nums):\n    return list(map(lambda x: x * 2, nums))\n' }, testCases: [{ input: 'nums = [1, 2, 3]', expected: '[2, 4, 6]' }] }
            ]
          }
        ]
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════
  // CONCEPT 4: COLLECTIONS
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'collections',
    title: 'Collections',
    icon: '📚',
    description: 'Master Python data structures — lists, tuples, dictionaries, sets, and strings.',
    order: 4,
    topics: [
      {
        id: 'lists',
        title: 'Lists',
        order: 1,
        modules: [
          {
            id: 'list-mod1',
            title: 'Module 1: List Operations',
            order: 1,
            questions: (() => {
              const ds = pythonDataStructuresModule.subModules.find(s => s.id === 'ds-lists');
              return ds ? ds.questions.map(q => ({ ...q, testCases: [{ input: q.inputExample || '', expected: q.outputExample || '' }, { input: q.inputExample || '', expected: q.outputExample || '' }, { input: q.inputExample || '', expected: q.outputExample || '' }] })) : [];
            })()
          }
        ]
      },
      {
        id: 'tuples',
        title: 'Tuples',
        order: 2,
        modules: [
          {
            id: 'tuple-mod1',
            title: 'Module 1: Tuple Operations',
            order: 1,
            questions: (() => {
              const ds = pythonDataStructuresModule.subModules.find(s => s.id === 'ds-tuples');
              return ds ? ds.questions.map(q => ({ ...q, testCases: [{ input: q.inputExample || '', expected: q.outputExample || '' }, { input: q.inputExample || '', expected: q.outputExample || '' }, { input: q.inputExample || '', expected: q.outputExample || '' }] })) : [];
            })()
          }
        ]
      },
      {
        id: 'dictionaries',
        title: 'Dictionaries',
        order: 3,
        modules: [
          {
            id: 'dict-mod1',
            title: 'Module 1: Dictionary Operations',
            order: 1,
            questions: (() => {
              const ds = pythonDataStructuresModule.subModules.find(s => s.id === 'ds-dictionaries');
              return ds ? ds.questions.map(q => ({ ...q, testCases: [{ input: q.inputExample || '', expected: q.outputExample || '' }, { input: q.inputExample || '', expected: q.outputExample || '' }, { input: q.inputExample || '', expected: q.outputExample || '' }] })) : [];
            })()
          }
        ]
      },
      {
        id: 'sets',
        title: 'Sets',
        order: 4,
        modules: [
          {
            id: 'set-mod1',
            title: 'Module 1: Set Operations',
            order: 1,
            questions: (() => {
              const ds = pythonDataStructuresModule.subModules.find(s => s.id === 'ds-sets');
              return ds ? ds.questions.map(q => ({ ...q, testCases: [{ input: q.inputExample || '', expected: q.outputExample || '' }, { input: q.inputExample || '', expected: q.outputExample || '' }, { input: q.inputExample || '', expected: q.outputExample || '' }] })) : [];
            })()
          }
        ]
      },
      {
        id: 'strings',
        title: 'Strings',
        order: 5,
        modules: [
          {
            id: 'str-mod1',
            title: 'Module 1: String Methods',
            order: 1,
            questions: [
              { id: 'py-cl-str-1', title: 'String Length', desc: 'Write a function that returns the length of a string.', inputExample: 's = "Python"', outputExample: '6', constraints: ['0 <= len(s) <= 1000'], templates: { python: 'def str_len(s):\n    return len(s)\n' }, testCases: [{ input: 's = "Python"', expected: '6' }, { input: 's = ""', expected: '0' }] },
              { id: 'py-cl-str-2', title: 'String Uppercase', desc: 'Write a function that converts a string to uppercase.', inputExample: 's = "hello"', outputExample: '"HELLO"', constraints: [], templates: { python: 'def to_upper(s):\n    return s.upper()\n' }, testCases: [{ input: 's = "hello"', expected: '"HELLO"' }] }
            ]
          }
        ]
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════
  // CONCEPT 5: OOP (stub)
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'oop',
    title: 'Object Oriented Programming',
    icon: '🏛️',
    description: 'Learn classes, objects, inheritance, polymorphism, and encapsulation in Python.',
    order: 5,
    topics: [
      {
        id: 'classes-objects',
        title: 'Classes & Objects',
        order: 1,
        modules: [
          {
            id: 'oop-mod1',
            title: 'Module 1: Class Definition & Instantiation',
            order: 1,
            questions: [
              { id: 'py-oop-1', title: 'Simple Class', desc: 'Create a class Dog with a method bark that returns "Woof!".', inputExample: '', outputExample: '"Woof!"', constraints: [], templates: { python: 'class Dog:\n    def bark(self):\n        return "Woof!"\ndef use_dog():\n    d = Dog()\n    return d.bark()\n' }, testCases: [{ input: '', expected: '"Woof!"' }] },
              { id: 'py-oop-2', title: 'Constructor (__init__)', desc: 'Create a class Person with __init__ that sets name and age attributes.', inputExample: 'name = "Alice", age = 25', outputExample: '"Alice is 25 years old"', constraints: [], templates: { python: 'class Person:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n    def introduce(self):\n        return f"{self.name} is {self.age} years old"\n' }, testCases: [{ input: 'name = "Alice", age = 25', expected: '"Alice is 25 years old"' }] }
            ]
          }
        ]
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════
  // CONCEPT 6-10: stubs
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'exception-handling',
    title: 'Exception Handling',
    icon: '⚠️',
    description: 'Handle runtime errors gracefully with try/except/finally blocks.',
    order: 6,
    topics: [
      {
        id: 'try-except',
        title: 'Try / Except',
        order: 1,
        modules: [
          {
            id: 'ex-mod1',
            title: 'Module 1: Basic Exception Handling',
            order: 1,
            questions: [
              { id: 'py-ex-1', title: 'Division with Try/Except', desc: 'Write a function that divides a by b and returns the result. Return "Error" if b is 0.', inputExample: 'a = 10, b = 0', outputExample: '"Error"', constraints: [], templates: { python: 'def safe_divide(a, b):\n    try:\n        return a / b\n    except:\n        return "Error"\n' }, testCases: [{ input: 'a = 10, b = 0', expected: '"Error"' }] }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'file-handling',
    title: 'File Handling',
    icon: '📁',
    description: 'Read from and write to files using Python file I/O operations.',
    order: 7,
    topics: [
      {
        id: 'file-basics',
        title: 'File Open/Close',
        order: 1,
        modules: [
          {
            id: 'file-mod1',
            title: 'Module 1: Reading & Writing Files',
            order: 1,
            questions: [
              { id: 'py-file-1', title: 'Write to File', desc: 'Write a function that simulates writing "Hello" to a file by returning the string.', inputExample: '', outputExample: '"Hello"', constraints: [], templates: { python: 'def write_file():\n    with open("test.txt", "w") as f:\n        f.write("Hello")\n    return "Written"\n' }, testCases: [{ input: '', expected: '"Written"' }] }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'modules-packages',
    title: 'Modules & Packages',
    icon: '📦',
    description: 'Organize code into modules and packages, and use the Python standard library.',
    order: 8,
    topics: [
      {
        id: 'import-basics',
        title: 'Import Basics',
        order: 1,
        modules: [
          {
            id: 'mod-mod1',
            title: 'Module 1: Importing Modules',
            order: 1,
            questions: [
              { id: 'py-mod-1', title: 'Import Math', desc: 'Write a function that uses math.sqrt to return the square root of a number.', inputExample: 'n = 16', outputExample: '4.0', constraints: ['n >= 0'], templates: { python: 'import math\ndef sqrt_n(n):\n    return math.sqrt(n)\n' }, testCases: [{ input: 'n = 16', expected: '4.0' }] }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'advanced-python',
    title: 'Advanced Python',
    icon: '🚀',
    description: 'Explore decorators, generators, iterators, and functional programming tools.',
    order: 9,
    topics: [
      {
        id: 'decorators',
        title: 'Decorators',
        order: 1,
        modules: [
          {
            id: 'adv-mod1',
            title: 'Module 1: Function Decorators',
            order: 1,
            questions: [
              { id: 'py-adv-1', title: 'Simple Decorator', desc: 'Write a decorator that converts the result of a function to uppercase.', inputExample: '', outputExample: '"HELLO"', constraints: [], templates: { python: 'def uppercase_decorator(func):\n    def wrapper():\n        return func().upper()\n    return wrapper\n\n@uppercase_decorator\ndef greet():\n    return "hello"\n' }, testCases: [{ input: '', expected: '"HELLO"' }] }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'projects',
    title: 'Projects',
    icon: '🏗️',
    description: 'Apply all your Python skills to build mini projects.',
    order: 10,
    topics: [
      {
        id: 'mini-calc',
        title: 'Mini Calculator',
        order: 1,
        modules: [
          {
            id: 'proj-mod1',
            title: 'Module 1: CLI Calculator',
            order: 1,
            questions: [
              { id: 'py-proj-1', title: 'Simple Calculator', desc: 'Write a calculator function that takes op, a, b and returns the result.', inputExample: 'op = "+", a = 10, b = 5', outputExample: '15', constraints: [], templates: { python: 'def calculator(op, a, b):\n    if op == "+": return a + b\n    if op == "-": return a - b\n    if op == "*": return a * b\n    if op == "/": return "Error" if b == 0 else a / b\n    return "Invalid"\n' }, testCases: [{ input: 'op = "+", a = 10, b = 5', expected: '15' }] }
            ]
          }
        ]
      }
    ]
  }
];

export default PYTHON_CONCEPTS;
