import { loopsModule } from './pythonLoops';

const variables_data_types = {
  id: 'variables-data-types',
  title: 'Variables and Data Types',
  icon: '📦',
  subModules: [
    {
      id: 'variables-group',
      title: 'Variables',
      subModules: [
        {
          id: 'vdt-variables',
          title: 'Variable Basics',
          questions: [
            {
              id: 'vdt-var-1',
              title: 'Swap Two Numbers',
              desc: 'Write a function that takes two numbers a and b, swaps their values, and returns them in swapped order.',
              inputExample: 'a = 5, b = 10',
              outputExample: '[10, 5]',
              constraints: ['-10^9 <= a, b <= 10^9'],
              templates: {
                python: `def swap(a, b):
    return b, a
`,
                javascript: `function swap(a, b) {
    return [b, a];
}
`,
                java: `public static int[] swap(int a, int b) {
    return new int[]{b, a};
}
`
              },
              verifyKeyword: (code) => code.includes('return')
            },
            {
              id: 'vdt-var-2',
              title: 'Type Checker',
              desc: 'Write a function that returns the data type of the input value as a string.',
              inputExample: 'val = 42',
              outputExample: '"int"',
              constraints: ['Input can be any basic type.'],
              templates: {
                python: `def get_type(val):
    return type(val).__name__
`,
                javascript: `function getType(val) {
    return typeof val;
}
`,
                java: `public static String getType(Object val) {
    return val.getClass().getSimpleName();
}
`
              },
              verifyKeyword: (code) => code.includes('type') || code.includes('typeof')
            },
            {
              id: 'vdt-var-3',
              title: 'Variable Reassignment',
              desc: 'Write a function that takes a number, doubles it, assigns to a new variable, and returns both old and new values.',
              inputExample: 'x = 10',
              outputExample: '[10, 20]',
              constraints: ['-10^6 <= x <= 10^6'],
              templates: {
                python: `def double_and_return(x):
    y = x * 2
    return x, y
`,
                javascript: `function doubleAndReturn(x) {
    let y = x * 2;
    return [x, y];
}
`,
                java: `public static int[] doubleAndReturn(int x) {
    int y = x * 2;
    return new int[]{x, y};
}
`
              },
              verifyKeyword: (code) => code.includes('=')
            },
            {
              id: 'vdt-var-4',
              title: 'Multiple Assignment',
              desc: 'Write a function that takes three numbers a, b, c and assigns them to x, y, z in reverse order. Return [x, y, z].',
              inputExample: 'a = 1, b = 2, c = 3',
              outputExample: '[3, 2, 1]',
              constraints: ['-10^6 <= a, b, c <= 10^6'],
              templates: {
                python: `def reverse_assign(a, b, c):
    x, y, z = c, b, a
    return x, y, z
`,
                javascript: `function reverseAssign(a, b, c) {
    let x = c, y = b, z = a;
    return [x, y, z];
}
`,
                java: `public static int[] reverseAssign(int a, int b, int c) {
    int x = c, y = b, z = a;
    return new int[]{x, y, z};
}
`
              },
              verifyKeyword: (code) => code.includes('=')
            },
            {
              id: 'vdt-var-5',
              title: 'Constants vs Variables',
              desc: 'Write a function that takes a radius and returns the area of a circle (use PI as a constant). Return area rounded to 2 decimal places.',
              inputExample: 'radius = 5',
              outputExample: '78.54',
              constraints: ['1 <= radius <= 1000'],
              templates: {
                python: `def circle_area(radius):
    PI = 3.14159
    return round(PI * radius * radius, 2)
`,
                javascript: `function circleArea(radius) {
    const PI = 3.14159;
    return Math.round(PI * radius * radius * 100) / 100;
}
`,
                java: `public static double circleArea(double radius) {
    final double PI = 3.14159;
    return Math.round(PI * radius * radius * 100.0) / 100.0;
}
`
              },
              verifyKeyword: (code) => code.includes('PI') || code.includes('const') || code.includes('final')
            },
            {
              id: 'vdt-var-6',
              title: 'Naming Conventions',
              desc: 'Write a function that takes a firstName and lastName and returns a greeting string.',
              inputExample: 'firstName = "John", lastName = "Doe"',
              outputExample: '"Hello, John Doe!"',
              constraints: ['1 <= len(firstName), len(lastName) <= 50'],
              templates: {
                python: `def greet(first_name, last_name):
    full_name = first_name + ' ' + last_name
    return 'Hello, ' + full_name + '!'
`,
                javascript: `function greet(firstName, lastName) {
    let fullName = firstName + ' ' + lastName;
    return 'Hello, ' + fullName + '!';
}
`,
                java: `public static String greet(String firstName, String lastName) {
    String fullName = firstName + " " + lastName;
    return "Hello, " + fullName + "!";
}
`
              },
              verifyKeyword: (code) => code.includes('+')
            },
            {
              id: 'vdt-var-7',
              title: 'Variable Scope',
              desc: 'Write a function that demonstrates local variable scope. If x > 0, set inside = "positive" else "non-positive". Return inside.',
              inputExample: 'x = 5',
              outputExample: '"positive"',
              constraints: ['-100 <= x <= 100'],
              templates: {
                python: `def scope_demo(x):
    if x > 0:
        inside = 'positive'
    else:
        inside = 'non-positive'
    return inside
`,
                javascript: `function scopeDemo(x) {
    let inside;
    if (x > 0) {
        inside = 'positive';
    } else {
        inside = 'non-positive';
    }
    return inside;
}
`,
                java: `public static String scopeDemo(int x) {
    String inside;
    if (x > 0) {
        inside = "positive";
    } else {
        inside = "non-positive";
    }
    return inside;
}
`
              },
              verifyKeyword: (code) => code.includes('if') && code.includes('else')
            },
            {
              id: 'vdt-var-8',
              title: 'Augmented Assignment',
              desc: 'Write a function that takes n, applies += 5, then *= 2, then -= 3 using augmented assignment, returns final value.',
              inputExample: 'n = 10',
              outputExample: '27',
              constraints: ['-100 <= n <= 100'],
              templates: {
                python: `def augmented_ops(n):
    n += 5
    n *= 2
    n -= 3
    return n
`,
                javascript: `function augmentedOps(n) {
    n += 5;
    n *= 2;
    n -= 3;
    return n;
}
`,
                java: `public static int augmentedOps(int n) {
    n += 5;
    n *= 2;
    n -= 3;
    return n;
}
`
              },
              verifyKeyword: (code) => code.includes('+=') || code.includes('*=')
            },
            {
              id: 'vdt-var-9',
              title: 'Unpacking Tuples',
              desc: 'Write a function that takes a list of 4 elements and returns the sum of the first and last element using unpacking.',
              inputExample: 'items = [10, 20, 30, 40]',
              outputExample: '50',
              constraints: ['len(items) == 4'],
              templates: {
                python: `def sum_first_last(items):
    a, b, c, d = items
    return a + d
`,
                javascript: `function sumFirstLast(items) {
    const [a, b, c, d] = items;
    return a + d;
}
`,
                java: `public static int sumFirstLast(int[] items) {
    int a = items[0], d = items[3];
    return a + d;
}
`
              },
              verifyKeyword: (code) => code.includes('=')
            },
            {
              id: 'vdt-var-10',
              title: 'Variable Swap Without Temp',
              desc: 'Write a function that swaps two numbers without using a temporary variable.',
              inputExample: 'a = 5, b = 10',
              outputExample: '[10, 5]',
              constraints: ['-10^9 <= a, b <= 10^9'],
              templates: {
                python: `def swap_no_temp(a, b):
    a, b = b, a
    return a, b
`,
                javascript: `function swapNoTemp(a, b) {
    b = b - a;
    a = a + b;
    b = a - b;
    return [a, b];
}
`,
                java: `public static int[] swapNoTemp(int a, int b) {
    b = b - a;
    a = a + b;
    b = a - b;
    return new int[]{a, b};
}
`
              },
              verifyKeyword: (code) => code.includes('=')
            }
          ]
        },
        {
          id: 'vdt-operations',
          title: 'Variable Operations',
          questions: [
            {
              id: 'vdt-op-1',
              title: 'Simple Interest',
              desc: 'Calculate simple interest: SI = (P * R * T) / 100. Return the interest amount.',
              inputExample: 'P = 1000, R = 5, T = 2',
              outputExample: '100.0',
              constraints: ['1 <= P, R, T <= 10^6'],
              templates: {
                python: `def simple_interest(P, R, T):
    return (P * R * T) / 100
`,
                javascript: `function simpleInterest(P, R, T) {
    return (P * R * T) / 100;
}
`,
                java: `public static double simpleInterest(double P, double R, double T) {
    return (P * R * T) / 100.0;
}
`
              },
              verifyKeyword: (code) => code.includes('*') && code.includes('/')
            },
            {
              id: 'vdt-op-2',
              title: 'Temperature Converter',
              desc: 'Convert Celsius to Fahrenheit: F = (C * 9/5) + 32.',
              inputExample: 'celsius = 25',
              outputExample: '77.0',
              constraints: ['-100 <= celsius <= 100'],
              templates: {
                python: `def celsius_to_fahrenheit(celsius):
    return (celsius * 9/5) + 32
`,
                javascript: `function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}
`,
                java: `public static double celsiusToFahrenheit(double celsius) {
    return (celsius * 9.0 / 5.0) + 32.0;
}
`
              },
              verifyKeyword: (code) => code.includes('9') && code.includes('5')
            },
            {
              id: 'vdt-op-3',
              title: 'Area of Triangle',
              desc: 'Calculate the area of a triangle given base and height: Area = 0.5 * base * height.',
              inputExample: 'base = 10, height = 5',
              outputExample: '25.0',
              constraints: ['1 <= base, height <= 10^6'],
              templates: {
                python: `def triangle_area(base, height):
    return 0.5 * base * height
`,
                javascript: `function triangleArea(base, height) {
    return 0.5 * base * height;
}
`,
                java: `public static double triangleArea(double base, double height) {
    return 0.5 * base * height;
}
`
              },
              verifyKeyword: (code) => code.includes('0.5')
            },
            {
              id: 'vdt-op-4',
              title: 'Kilometers to Miles',
              desc: 'Convert kilometers to miles (1 km = 0.621371 miles). Return rounded to 2 decimal places.',
              inputExample: 'km = 10',
              outputExample: '6.21',
              constraints: ['1 <= km <= 10^6'],
              templates: {
                python: `def km_to_miles(km):
    return round(km * 0.621371, 2)
`,
                javascript: `function kmToMiles(km) {
    return Math.round(km * 0.621371 * 100) / 100;
}
`,
                java: `public static double kmToMiles(double km) {
    return Math.round(km * 0.621371 * 100.0) / 100.0;
}
`
              },
              verifyKeyword: (code) => code.includes('round')
            },
            {
              id: 'vdt-op-5',
              title: 'Percentage Calculator',
              desc: 'Calculate what percentage one number is of another. Return rounded to 2 decimal places.',
              inputExample: 'obtained = 45, total = 60',
              outputExample: '75.0',
              constraints: ['1 <= obtained <= total <= 10^6'],
              templates: {
                python: `def percentage(obtained, total):
    return round((obtained / total) * 100, 2)
`,
                javascript: `function percentage(obtained, total) {
    return Math.round((obtained / total) * 100 * 100) / 100;
}
`,
                java: `public static double percentage(double obtained, double total) {
    return Math.round((obtained / total) * 100.0 * 100.0) / 100.0;
}
`
              },
              verifyKeyword: (code) => code.includes('/') && code.includes('100')
            },
            {
              id: 'vdt-op-6',
              title: 'BMI Calculator',
              desc: 'Calculate BMI: weight / (height * height). Weight in kg, height in meters. Return rounded to 2 decimal places.',
              inputExample: 'weight = 70, height = 1.75',
              outputExample: '22.86',
              constraints: ['1 <= weight <= 500', '0.5 <= height <= 2.5'],
              templates: {
                python: `def bmi(weight, height):
    return round(weight / (height * height), 2)
`,
                javascript: `function bmi(weight, height) {
    return Math.round((weight / (height * height)) * 100) / 100;
}
`,
                java: `public static double bmi(double weight, double height) {
    return Math.round((weight / (height * height)) * 100.0) / 100.0;
}
`
              },
              verifyKeyword: (code) => code.includes('/') && code.includes('*')
            },
            {
              id: 'vdt-op-7',
              title: 'Compound Interest',
              desc: 'Calculate compound interest: A = P * (1 + R/100)^T. Return final amount rounded to 2 decimal places.',
              inputExample: 'P = 1000, R = 5, T = 2',
              outputExample: '1102.5',
              constraints: ['1 <= P <= 10^6', '1 <= R <= 100', '1 <= T <= 30'],
              templates: {
                python: `def compound_interest(P, R, T):
    return round(P * (1 + R/100) ** T, 2)
`,
                javascript: `function compoundInterest(P, R, T) {
    return Math.round(P * Math.pow(1 + R/100, T) * 100) / 100;
}
`,
                java: `public static double compoundInterest(double P, double R, double T) {
    return Math.round(P * Math.pow(1 + R/100.0, T) * 100.0) / 100.0;
}
`
              },
              verifyKeyword: (code) => code.includes('**') || code.includes('pow')
            },
            {
              id: 'vdt-op-8',
              title: 'Discount Calculator',
              desc: 'Calculate the final price after applying a discount percentage.',
              inputExample: 'price = 200, discount = 15',
              outputExample: '170.0',
              constraints: ['1 <= price <= 10^6', '0 <= discount <= 100'],
              templates: {
                python: `def discount_price(price, discount):
    return price - (price * discount / 100)
`,
                javascript: `function discountPrice(price, discount) {
    return price - (price * discount / 100);
}
`,
                java: `public static double discountPrice(double price, double discount) {
    return price - (price * discount / 100.0);
}
`
              },
              verifyKeyword: (code) => code.includes('discount') || code.includes('price')
            },
            {
              id: 'vdt-op-9',
              title: 'Speed Calculator',
              desc: 'Calculate speed given distance and time. If time is 0, return "Invalid".',
              inputExample: 'distance = 100, time = 2',
              outputExample: '50.0',
              constraints: ['1 <= distance <= 10^6', '0 <= time <= 10^6'],
              templates: {
                python: `def speed(distance, time):
    if time == 0:
        return "Invalid"
    return distance / time
`,
                javascript: `function speed(distance, time) {
    if (time === 0) return "Invalid";
    return distance / time;
}
`,
                java: `public static String speed(double distance, double time) {
    if (time == 0) return "Invalid";
    return String.valueOf(distance / time);
}
`
              },
              verifyKeyword: (code) => code.includes('if') && code.includes('time')
            },
            {
              id: 'vdt-op-10',
              title: 'Currency Conversion',
              desc: 'Convert USD to EUR given an exchange rate. Return converted amount rounded to 2 decimal places.',
              inputExample: 'usd = 100, rate = 0.85',
              outputExample: '85.0',
              constraints: ['1 <= usd <= 10^6', '0.01 <= rate <= 100'],
              templates: {
                python: `def usd_to_eur(usd, rate):
    return round(usd * rate, 2)
`,
                javascript: `function usdToEur(usd, rate) {
    return Math.round(usd * rate * 100) / 100;
}
`,
                java: `public static double usdToEur(double usd, double rate) {
    return Math.round(usd * rate * 100.0) / 100.0;
}
`
              },
              verifyKeyword: (code) => code.includes('*')
            }
          ]
        }
      ]
    },
    {
      id: 'datatypes-group',
      title: 'Data Types',
      subModules: [
        {
          id: 'vdt-typechecking',
          title: 'Type Checking',
          questions: [
            {
              id: 'vdt-tc-1',
              title: 'Integer Check',
              desc: 'Check if a given value is an integer. Return "Integer" or "Not Integer".',
              inputExample: 'val = 42',
              outputExample: '"Integer"',
              constraints: ['Input can be any type.'],
              templates: {
                python: `def is_integer(val):
    return 'Integer' if isinstance(val, int) else 'Not Integer'
`,
                javascript: `function isInteger(val) {
    return Number.isInteger(val) ? 'Integer' : 'Not Integer';
}
`,
                java: `public static String isInteger(Object val) {
    return val instanceof Integer ? "Integer" : "Not Integer";
}
`
              },
              verifyKeyword: (code) => code.includes('isinstance') || code.includes('isInteger') || code.includes('instanceof')
            },
            {
              id: 'vdt-tc-2',
              title: 'String Check',
              desc: 'Check if a given value is a string. Return "String" or "Not String".',
              inputExample: 'val = "hello"',
              outputExample: '"String"',
              constraints: ['Input can be any type.'],
              templates: {
                python: `def is_string(val):
    return 'String' if isinstance(val, str) else 'Not String'
`,
                javascript: `function isString(val) {
    return typeof val === 'string' ? 'String' : 'Not String';
}
`,
                java: `public static String isString(Object val) {
    return val instanceof String ? "String" : "Not String";
}
`
              },
              verifyKeyword: (code) => code.includes('isinstance') || code.includes('typeof')
            },
            {
              id: 'vdt-tc-3',
              title: 'List Check',
              desc: 'Check if a given value is a list/array. Return "List" or "Not List".',
              inputExample: 'val = [1, 2, 3]',
              outputExample: '"List"',
              constraints: ['Input can be any type.'],
              templates: {
                python: `def is_list(val):
    return 'List' if isinstance(val, list) else 'Not List'
`,
                javascript: `function isList(val) {
    return Array.isArray(val) ? 'List' : 'Not List';
}
`,
                java: `public static String isList(Object val) {
    return val instanceof java.util.List ? "List" : "Not List";
}
`
              },
              verifyKeyword: (code) => code.includes('isinstance') || code.includes('Array.isArray')
            },
            {
              id: 'vdt-tc-4',
              title: 'Float Check',
              desc: 'Check if a given value is a float. Return "Float" or "Not Float".',
              inputExample: 'val = 3.14',
              outputExample: '"Float"',
              constraints: ['Input can be any type.'],
              templates: {
                python: `def is_float(val):
    return 'Float' if isinstance(val, float) else 'Not Float'
`,
                javascript: `function isFloat(val) {
    return typeof val === 'number' && !Number.isInteger(val) ? 'Float' : 'Not Float';
}
`,
                java: `public static String isFloat(Object val) {
    return val instanceof Double ? "Float" : "Not Float";
}
`
              },
              verifyKeyword: (code) => code.includes('isinstance')
            },
            {
              id: 'vdt-tc-5',
              title: 'Boolean Check',
              desc: 'Check if a given value is a boolean. Return "Boolean" or "Not Boolean".',
              inputExample: 'val = true',
              outputExample: '"Boolean"',
              constraints: ['Input can be any type.'],
              templates: {
                python: `def is_boolean(val):
    return 'Boolean' if isinstance(val, bool) else 'Not Boolean'
`,
                javascript: `function isBoolean(val) {
    return typeof val === 'boolean' ? 'Boolean' : 'Not Boolean';
}
`,
                java: `public static String isBoolean(Object val) {
    return val instanceof Boolean ? "Boolean" : "Not Boolean";
}
`
              },
              verifyKeyword: (code) => code.includes('isinstance') || code.includes('typeof')
            },
            {
              id: 'vdt-tc-6',
              title: 'None Check',
              desc: 'Check if a given value is None/null. Return "None" or "Not None".',
              inputExample: 'val = null',
              outputExample: '"None"',
              constraints: ['Input can be any type.'],
              templates: {
                python: `def is_none(val):
    return 'None' if val is None else 'Not None'
`,
                javascript: `function isNone(val) {
    return val === null || val === undefined ? 'None' : 'Not None';
}
`,
                java: `public static String isNone(Object val) {
    return val == null ? "None" : "Not None";
}
`
              },
              verifyKeyword: (code) => code.includes('None') || code.includes('null')
            },
            {
              id: 'vdt-tc-7',
              title: 'Callable Check',
              desc: 'Check if a given value is callable (function/method). Return "Callable" or "Not Callable".',
              inputExample: 'val = lambda x: x',
              outputExample: '"Callable"',
              constraints: ['Input can be any type.'],
              templates: {
                python: `def is_callable(val):
    return 'Callable' if callable(val) else 'Not Callable'
`,
                javascript: `function isCallable(val) {
    return typeof val === 'function' ? 'Callable' : 'Not Callable';
}
`,
                java: `public static String isCallable(Object val) {
    return val instanceof java.util.function.Function ? "Callable" : "Not Callable";
}
`
              },
              verifyKeyword: (code) => code.includes('callable') || code.includes('typeof')
            },
            {
              id: 'vdt-tc-8',
              title: 'Dict Check',
              desc: 'Check if a given value is a dictionary/object. Return "Dict" or "Not Dict".',
              inputExample: 'val = {key: "value"}',
              outputExample: '"Dict"',
              constraints: ['Input can be any type.'],
              templates: {
                python: `def is_dict(val):
    return 'Dict' if isinstance(val, dict) else 'Not Dict'
`,
                javascript: `function isDict(val) {
    return typeof val === 'object' && !Array.isArray(val) && val !== null ? 'Dict' : 'Not Dict';
}
`,
                java: `public static String isDict(Object val) {
    return val instanceof java.util.Map ? "Dict" : "Not Dict";
}
`
              },
              verifyKeyword: (code) => code.includes('isinstance')
            },
            {
              id: 'vdt-tc-9',
              title: 'Tuple Check',
              desc: 'Check if a given value is a tuple. Return "Tuple" or "Not Tuple".',
              inputExample: 'val = (1, 2, 3)',
              outputExample: '"Tuple"',
              constraints: ['Input can be any type.'],
              templates: {
                python: `def is_tuple(val):
    return 'Tuple' if isinstance(val, tuple) else 'Not Tuple'
`,
                javascript: `function isTuple(val) {
    return Array.isArray(val) ? 'Tuple' : 'Not Tuple';
}
`,
                java: `public static String isTuple(Object val) {
    return val instanceof java.util.List ? "Tuple" : "Not Tuple";
}
`
              },
              verifyKeyword: (code) => code.includes('isinstance') || code.includes('tuple')
            },
            {
              id: 'vdt-tc-10',
              title: 'Type Hierarchy Check',
              desc: 'Check if a value is a number (int, float, complex, or numeric). Return "Number" or "Not Number".',
              inputExample: 'val = 42',
              outputExample: '"Number"',
              constraints: ['Input can be any type.'],
              templates: {
                python: `def is_number(val):
    return 'Number' if isinstance(val, (int, float, complex)) else 'Not Number'
`,
                javascript: `function isNumber(val) {
    return typeof val === 'number' && !isNaN(val) ? 'Number' : 'Not Number';
}
`,
                java: `public static String isNumber(Object val) {
    return val instanceof Number ? "Number" : "Not Number";
}
`
              },
              verifyKeyword: (code) => code.includes('isinstance') || code.includes('Number')
            }
          ]
        },
        {
          id: 'vdt-conversion',
          title: 'Type Conversion',
          questions: [
            {
              id: 'vdt-conv-1',
              title: 'String to Integer',
              desc: 'Convert a numeric string to an integer. Handle positive and negative numbers.',
              inputExample: 's = "42"',
              outputExample: '42',
              constraints: ['-10^5 <= integer value <= 10^5'],
              templates: {
                python: `def str_to_int(s):
    return int(s)
`,
                javascript: `function strToInt(s) {
    return parseInt(s, 10);
}
`,
                java: `public static int strToInt(String s) {
    return Integer.parseInt(s);
}
`
              },
              verifyKeyword: (code) => code.includes('int') || code.includes('parseInt')
            },
            {
              id: 'vdt-conv-2',
              title: 'Integer to String',
              desc: 'Convert an integer to its string representation.',
              inputExample: 'n = 42',
              outputExample: '"42"',
              constraints: ['-10^6 <= n <= 10^6'],
              templates: {
                python: `def int_to_str(n):
    return str(n)
`,
                javascript: `function intToStr(n) {
    return n.toString();
}
`,
                java: `public static String intToStr(int n) {
    return Integer.toString(n);
}
`
              },
              verifyKeyword: (code) => code.includes('str') || code.includes('toString')
            },
            {
              id: 'vdt-conv-3',
              title: 'Float to Integer',
              desc: 'Convert a float to an integer by truncating the decimal part.',
              inputExample: 'f = 3.14',
              outputExample: '3',
              constraints: ['-10^6 <= f <= 10^6'],
              templates: {
                python: `def float_to_int(f):
    return int(f)
`,
                javascript: `function floatToInt(f) {
    return Math.trunc(f);
}
`,
                java: `public static int floatToInt(double f) {
    return (int) f;
}
`
              },
              verifyKeyword: (code) => code.includes('int') || code.includes('trunc')
            },
            {
              id: 'vdt-conv-4',
              title: 'String to Float',
              desc: 'Convert a string to a float. Return None/null if the string is not a valid float.',
              inputExample: 's = "3.14"',
              outputExample: '3.14',
              constraints: ['Input is a string representation of a number.'],
              templates: {
                python: `def str_to_float(s):
    try:
        return float(s)
    except:
        return None
`,
                javascript: `function strToFloat(s) {
    let n = parseFloat(s);
    return isNaN(n) ? null : n;
}
`,
                java: `public static Double strToFloat(String s) {
    try {
        return Double.parseDouble(s);
    } catch (NumberFormatException e) {
        return null;
    }
}
`
              },
              verifyKeyword: (code) => code.includes('float') || code.includes('parseFloat')
            },
            {
              id: 'vdt-conv-5',
              title: 'List to String',
              desc: 'Convert a list of strings to a single string joined by a delimiter.',
              inputExample: 'items = ["a", "b", "c"], delimiter = ","',
              outputExample: '"a,b,c"',
              constraints: ['1 <= len(items) <= 1000'],
              templates: {
                python: `def list_to_string(items, delimiter):
    return delimiter.join(items)
`,
                javascript: `function listToString(items, delimiter) {
    return items.join(delimiter);
}
`,
                java: `public static String listToString(String[] items, String delimiter) {
    return String.join(delimiter, items);
}
`
              },
              verifyKeyword: (code) => code.includes('join')
            },
            {
              id: 'vdt-conv-6',
              title: 'String to List',
              desc: 'Split a string by a delimiter and return a list of substrings.',
              inputExample: 's = "a,b,c", delimiter = ","',
              outputExample: '["a", "b", "c"]',
              constraints: ['1 <= len(s) <= 10000'],
              templates: {
                python: `def string_to_list(s, delimiter):
    return s.split(delimiter)
`,
                javascript: `function stringToList(s, delimiter) {
    return s.split(delimiter);
}
`,
                java: `public static String[] stringToList(String s, String delimiter) {
    return s.split(delimiter);
}
`
              },
              verifyKeyword: (code) => code.includes('split')
            },
            {
              id: 'vdt-conv-7',
              title: 'Binary String to Integer',
              desc: 'Convert a binary string (e.g., "1010") to an integer. Return -1 for invalid input.',
              inputExample: 's = "1010"',
              outputExample: '10',
              constraints: ['1 <= len(s) <= 31'],
              templates: {
                python: `def binary_to_int(s):
    try:
        return int(s, 2)
    except:
        return -1
`,
                javascript: `function binaryToInt(s) {
    return parseInt(s, 2);
}
`,
                java: `public static int binaryToInt(String s) {
    return Integer.parseInt(s, 2);
}
`
              },
              verifyKeyword: (code) => code.includes('int') && code.includes('2')
            },
            {
              id: 'vdt-conv-8',
              title: 'Hex String to Integer',
              desc: 'Convert a hexadecimal string (e.g., "FF") to an integer. Return -1 for invalid input.',
              inputExample: 's = "FF"',
              outputExample: '255',
              constraints: ['1 <= len(s) <= 8'],
              templates: {
                python: `def hex_to_int(s):
    try:
        return int(s, 16)
    except:
        return -1
`,
                javascript: `function hexToInt(s) {
    return parseInt(s, 16);
}
`,
                java: `public static int hexToInt(String s) {
    return Integer.parseInt(s, 16);
}
`
              },
              verifyKeyword: (code) => code.includes('int') && code.includes('16')
            },
            {
              id: 'vdt-conv-9',
              title: 'Integer to Binary',
              desc: 'Convert an integer to its binary string representation.',
              inputExample: 'n = 42',
              outputExample: '"101010"',
              constraints: ['0 <= n <= 4095'],
              templates: {
                python: `def int_to_binary(n):
    return bin(n)[2:]
`,
                javascript: `function intToBinary(n) {
    return n.toString(2);
}
`,
                java: `public static String intToBinary(int n) {
    return Integer.toBinaryString(n);
}
`
              },
              verifyKeyword: (code) => code.includes('bin') || code.includes('toString(2)') || code.includes('toBinaryString')
            },
            {
              id: 'vdt-conv-10',
              title: 'Integer to Roman Numerals',
              desc: 'Convert an integer (1-3999) to Roman numerals.',
              inputExample: 'n = 1994',
              outputExample: '"MCMXCIV"',
              constraints: ['1 <= n <= 3999'],
              templates: {
                python: `def int_to_roman(n):
    vals = [1000,900,500,400,100,90,50,40,10,9,5,4,1]
    syms = ['M','CM','D','CD','C','XC','L','XL','X','IX','V','IV','I']
    result = ''
    for i in range(len(vals)):
        while n >= vals[i]:
            result += syms[i]
            n -= vals[i]
    return result
`,
                javascript: `function intToRoman(n) {
    const vals = [1000,900,500,400,100,90,50,40,10,9,5,4,1];
    const syms = ['M','CM','D','CD','C','XC','L','XL','X','IX','V','IV','I'];
    let result = '';
    for (let i = 0; i < vals.length; i++) {
        while (n >= vals[i]) {
            result += syms[i];
            n -= vals[i];
        }
    }
    return result;
}
`,
                java: `public static String intToRoman(int n) {
    int[] vals = {1000,900,500,400,100,90,50,40,10,9,5,4,1};
    String[] syms = {"M","CM","D","CD","C","XC","L","XL","X","IX","V","IV","I"};
    StringBuilder result = new StringBuilder();
    for (int i = 0; i < vals.length; i++) {
        while (n >= vals[i]) {
            result.append(syms[i]);
            n -= vals[i];
        }
    }
    return result.toString();
}
`
              },
              verifyKeyword: (code) => code.includes('vals') || code.includes('roman')
            }
          ]
        }
      ]
    }
  ]
};

