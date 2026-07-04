export const JAVA_MODULES = [
  {
    id: 'java-variables',
    title: 'Variables and Data Types',
    icon: '📦',
    subModules: [
      {
        id: 'jv-vars-group',
        title: 'Variables',
        subModules: [
          {
            id: 'java-var-basics',
            title: 'Variable Declaration',
            questions: [
              {
                id: 'java-var-1',
                title: 'Swap Two Numbers',
                desc: 'Write a function that takes two numbers a and b, swaps their values, and returns them in swapped order.',
                inputExample: 'a = 5, b = 10',
                outputExample: '[10, 5]',
                constraints: ['-10^9 <= a, b <= 10^9'],
                templates: {
                  python: 'def swap(a, b):\n    return b, a\n',
                  javascript: 'function swap(a, b) {\n    return [b, a];\n}\n',
                  java: 'public static int[] swap(int a, int b) {\n    return new int[]{b, a};\n}\n'
                },
                verifyKeyword: (code) => code.includes('return')
              },
              {
                id: 'java-var-2',
                title: 'Type Checker',
                desc: 'Write a function that returns the data type of the input value as a string ("int", "double", "String", "boolean", "char", "array", "other").',
                inputExample: 'val = 42',
                outputExample: '"int"',
                constraints: ['Input can be any basic type.'],
                templates: {
                  python: 'def get_type(val):\n    return type(val).__name__\n',
                  javascript: 'function getType(val) {\n    return typeof val;\n}\n',
                  java: 'public static String getType(Object val) {\n    return val.getClass().getSimpleName();\n}\n'
                },
                verifyKeyword: (code) => code.includes('getClass') || code.includes('typeof') || code.includes('type')
              },
              {
                id: 'java-var-3',
                title: 'Sum of Two Numbers',
                desc: 'Write a function that takes two integers and returns their sum.',
                inputExample: 'a = 3, b = 7',
                outputExample: '10',
                constraints: ['-10^6 <= a, b <= 10^6'],
                templates: {
                  python: 'def add(a, b):\n    return a + b\n',
                  javascript: 'function add(a, b) {\n    return a + b;\n}\n',
                  java: 'public static int add(int a, int b) {\n    return a + b;\n}\n'
                },
                verifyKeyword: (code) => code.includes('+') && code.includes('return')
              },
              {
                id: 'java-var-4',
                title: 'Product of Floats',
                desc: 'Write a function that takes two double values and returns their product rounded to 2 decimal places.',
                inputExample: 'a = 3.5, b = 2.0',
                outputExample: '7.00',
                constraints: ['-10^6 <= a, b <= 10^6'],
                templates: {
                  python: 'def multiply(a, b):\n    return round(a * b, 2)\n',
                  javascript: 'function multiply(a, b) {\n    return Math.round(a * b * 100) / 100;\n}\n',
                  java: 'public static double multiply(double a, double b) {\n    return Math.round(a * b * 100.0) / 100.0;\n}\n'
                },
                verifyKeyword: (code) => code.includes('round') || code.includes('Math')
              },
              {
                id: 'java-var-5',
                title: 'Boolean NOT',
                desc: 'Write a function that takes a boolean value and returns its negation.',
                inputExample: 'flag = true',
                outputExample: 'false',
                constraints: ['Input is always boolean.'],
                templates: {
                  python: 'def negate(flag):\n    return not flag\n',
                  javascript: 'function negate(flag) {\n    return !flag;\n}\n',
                  java: 'public static boolean negate(boolean flag) {\n    return !flag;\n}\n'
                },
                verifyKeyword: (code) => code.includes('!') || code.includes('not')
              },
              {
                id: 'java-var-6',
                title: 'Character to ASCII',
                desc: 'Write a function that takes a character and returns its ASCII integer value.',
                inputExample: 'ch = "A"',
                outputExample: '65',
                constraints: ['Input is a single character.'],
                templates: {
                  python: 'def char_to_ascii(ch):\n    return ord(ch)\n',
                  javascript: 'function charToAscii(ch) {\n    return ch.charCodeAt(0);\n}\n',
                  java: 'public static int charToAscii(char ch) {\n    return (int) ch;\n}\n'
                },
                verifyKeyword: (code) => code.includes('ord') || code.includes('charCodeAt') || code.includes('(int)')
              },
              {
                id: 'java-var-7',
                title: 'Integer Division',
                desc: 'Write a function that takes two integers and returns the quotient of a divided by b. Handle division by zero by returning -1.',
                inputExample: 'a = 10, b = 3',
                outputExample: '3',
                constraints: ['-10^6 <= a, b <= 10^6, b != 0'],
                templates: {
                  python: 'def int_divide(a, b):\n    return -1 if b == 0 else a // b\n',
                  javascript: 'function intDivide(a, b) {\n    return b === 0 ? -1 : Math.floor(a / b);\n}\n',
                  java: 'public static int intDivide(int a, int b) {\n    return b == 0 ? -1 : a / b;\n}\n'
                },
                verifyKeyword: (code) => code.includes('/') && (code.includes('0') || code.includes('-1'))
              },
              {
                id: 'java-var-8',
                title: 'Modulus Operator',
                desc: 'Write a function that takes two integers and returns the remainder of a divided by b.',
                inputExample: 'a = 17, b = 5',
                outputExample: '2',
                constraints: ['-10^6 <= a, b <= 10^6, b != 0'],
                templates: {
                  python: 'def remainder(a, b):\n    return a % b\n',
                  javascript: 'function remainder(a, b) {\n    return a % b;\n}\n',
                  java: 'public static int remainder(int a, int b) {\n    return a % b;\n}\n'
                },
                verifyKeyword: (code) => code.includes('%')
              },
              {
                id: 'java-var-9',
                title: 'String Concatenation',
                desc: 'Write a function that takes two strings and returns their concatenation with a space between them.',
                inputExample: 'first = "Hello", last = "World"',
                outputExample: '"Hello World"',
                constraints: ['Strings contain only letters.'],
                templates: {
                  python: 'def concat(first, last):\n    return first + " " + last\n',
                  javascript: 'function concat(first, last) {\n    return first + " " + last;\n}\n',
                  java: 'public static String concat(String first, String last) {\n    return first + " " + last;\n}\n'
                },
                verifyKeyword: (code) => code.includes('+') || code.includes('concat')
              },
              {
                id: 'java-var-10',
                title: 'Variable Scope Demo',
                desc: 'Write a function that declares a local variable x = 10 inside a block, modifies it, and returns the final value. Demonstrates local variable shadowing.',
                inputExample: 'No input',
                outputExample: '20',
                constraints: ['No parameters.'],
                templates: {
                  python: 'def scope_demo():\n    x = 10\n    x = x + 10\n    return x\n',
                  javascript: 'function scopeDemo() {\n    let x = 10;\n    x = x + 10;\n    return x;\n}\n',
                  java: 'public static int scopeDemo() {\n    int x = 10;\n    x = x + 10;\n    return x;\n}\n'
                },
                verifyKeyword: (code) => code.includes('x =') && code.includes('return')
              }
            ]
          },
          {
            id: 'java-data-types',
            title: 'Primitive Types',
            questions: [
              {
                id: 'java-types-1',
                title: 'Type Conversion',
                desc: 'Write a function that converts a double to an int by truncating the decimal part.',
                inputExample: 'val = 9.99',
                outputExample: '9',
                constraints: ['-10^6 <= val <= 10^6'],
                templates: {
                  python: 'def to_int(val):\n    return int(val)\n',
                  javascript: 'function toInt(val) {\n    return Math.trunc(val);\n}\n',
                  java: 'public static int toInt(double val) {\n    return (int) val;\n}\n'
                },
                verifyKeyword: (code) => code.includes('int') || code.includes('trunc')
              },
              {
                id: 'java-types-2',
                title: 'Widening Casting',
                desc: 'Write a function that takes an int and returns it as a double.',
                inputExample: 'val = 42',
                outputExample: '42.0',
                constraints: ['-10^6 <= val <= 10^6'],
                templates: {
                  python: 'def to_double(val):\n    return float(val)\n',
                  javascript: 'function toDouble(val) {\n    return Number(val);\n}\n',
                  java: 'public static double toDouble(int val) {\n    return (double) val;\n}\n'
                },
                verifyKeyword: (code) => code.includes('double') || code.includes('float(') || code.includes('Number(')
              },
              {
                id: 'java-types-3',
                title: 'String to Integer',
                desc: 'Write a function that converts a numeric string to an integer. Return -1 if the string is not a valid number.',
                inputExample: 's = "123"',
                outputExample: '123',
                constraints: ['-10^5 <= numeric value <= 10^5'],
                templates: {
                  python: 'def str_to_int(s):\n    try:\n        return int(s)\n    except:\n        return -1\n',
                  javascript: 'function strToInt(s) {\n    const n = parseInt(s);\n    return isNaN(n) ? -1 : n;\n}\n',
                  java: 'public static int strToInt(String s) {\n    try {\n        return Integer.parseInt(s);\n    } catch (NumberFormatException e) {\n        return -1;\n    }\n}\n'
                },
                verifyKeyword: (code) => code.includes('parseInt') || code.includes('int(') || code.includes('parseInt')
              },
              {
                id: 'java-types-4',
                title: 'Float Precision',
                desc: 'Write a function that takes a float and returns it rounded to the nearest integer.',
                inputExample: 'val = 4.6',
                outputExample: '5',
                constraints: ['-10^6 <= val <= 10^6'],
                templates: {
                  python: 'def round_to_int(val):\n    return round(val)\n',
                  javascript: 'function roundToInt(val) {\n    return Math.round(val);\n}\n',
                  java: 'public static int roundToInt(float val) {\n    return Math.round(val);\n}\n'
                },
                verifyKeyword: (code) => code.includes('round')
              },
              {
                id: 'java-types-5',
                title: 'Char to String',
                desc: 'Write a function that takes a character and returns it as a string.',
                inputExample: 'ch = "Z"',
                outputExample: '"Z"',
                constraints: ['Input is a single character.'],
                templates: {
                  python: 'def char_to_str(ch):\n    return str(ch)\n',
                  javascript: 'function charToStr(ch) {\n    return String(ch);\n}\n',
                  java: 'public static String charToStr(char ch) {\n    return String.valueOf(ch);\n}\n'
                },
                verifyKeyword: (code) => code.includes('String.valueOf') || code.includes('str(') || code.includes('String(')
              },
              {
                id: 'java-types-6',
                title: 'Boolean from Int',
                desc: 'Write a function that takes an integer and returns true if non-zero, false if zero.',
                inputExample: 'val = 1',
                outputExample: 'true',
                constraints: ['-10^6 <= val <= 10^6'],
                templates: {
                  python: 'def to_bool(val):\n    return bool(val)\n',
                  javascript: 'function toBool(val) {\n    return Boolean(val);\n}\n',
                  java: 'public static boolean toBool(int val) {\n    return val != 0;\n}\n'
                },
                verifyKeyword: (code) => code.includes('bool') || code.includes('Boolean') || code.includes('!=')
              },
              {
                id: 'java-types-7',
                title: 'Long Integer Overflow',
                desc: 'Write a function that takes two large integers and returns their sum. Use long (64-bit) arithmetic to avoid overflow.',
                inputExample: 'a = 2000000000, b = 2000000000',
                outputExample: '4000000000',
                constraints: ['-10^9 <= a, b <= 10^9'],
                templates: {
                  python: 'def safe_add(a, b):\n    return a + b\n',
                  javascript: 'function safeAdd(a, b) {\n    return a + b;\n}\n',
                  java: 'public static long safeAdd(int a, int b) {\n    return (long) a + b;\n}\n'
                },
                verifyKeyword: (code) => code.includes('long') || code.includes('(long)')
              },
              {
                id: 'java-types-8',
                title: 'Short Circuit AND',
                desc: 'Write a function that takes two boolean values and returns their logical AND using short-circuit evaluation.',
                inputExample: 'a = true, b = false',
                outputExample: 'false',
                constraints: ['Inputs are booleans.'],
                templates: {
                  python: 'def logical_and(a, b):\n    return a and b\n',
                  javascript: 'function logicalAnd(a, b) {\n    return a && b;\n}\n',
                  java: 'public static boolean logicalAnd(boolean a, boolean b) {\n    return a && b;\n}\n'
                },
                verifyKeyword: (code) => code.includes('&&') || code.includes('and ')
              },
              {
                id: 'java-types-9',
                title: 'Narrowing Casting Risk',
                desc: 'Write a function that takes a double and safely casts it to int. If the value exceeds int range, return Integer.MAX_VALUE or Integer.MIN_VALUE.',
                inputExample: 'val = 3.14e9',
                outputExample: '2147483647',
                constraints: ['double value can be any finite value.'],
                templates: {
                  python: 'def safe_narrow(val):\n    import sys\n    if val > 2**31 - 1: return 2**31 - 1\n    if val < -2**31: return -2**31\n    return int(val)\n',
                  javascript: 'function safeNarrow(val) {\n    if (val > 2147483647) return 2147483647;\n    if (val < -2147483648) return -2147483648;\n    return Math.trunc(val);\n}\n',
                  java: 'public static int safeNarrow(double val) {\n    if (val > Integer.MAX_VALUE) return Integer.MAX_VALUE;\n    if (val < Integer.MIN_VALUE) return Integer.MIN_VALUE;\n    return (int) val;\n}\n'
                },
                verifyKeyword: (code) => code.includes('MAX_VALUE') || code.includes('2147483647') || code.includes('2**31')
              },
              {
                id: 'java-types-10',
                title: 'Auto-boxing Demo',
                desc: 'Write a function that takes an int primitive, boxes it to an Integer object, doubles it, and returns the unboxed int result.',
                inputExample: 'val = 7',
                outputExample: '14',
                constraints: ['-10^6 <= val <= 10^6'],
                templates: {
                  python: 'def box_demo(val):\n    return val * 2\n',
                  javascript: 'function boxDemo(val) {\n    return val * 2;\n}\n',
                  java: 'public static int boxDemo(int val) {\n    Integer boxed = Integer.valueOf(val);\n    boxed = boxed * 2;\n    return boxed.intValue();\n}\n'
                },
                verifyKeyword: (code) => code.includes('Integer') && code.includes('intValue')
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'java-control',
    title: 'Control Flow',
    icon: '🔀',
    subModules: [
      {
        id: 'jv-control-group',
        title: 'Control Flow',
        subModules: [
          {
            id: 'java-ifelse',
            title: 'If-Else',
            questions: [
              {
                id: 'java-if-1',
                title: 'Grade Calculator',
                desc: 'Write a function that returns the grade based on marks: A (>=90), B (>=75), C (>=60), D (>=45), F (<45).',
                inputExample: 'marks = 85',
                outputExample: '"B"',
                constraints: ['0 <= marks <= 100'],
                templates: {
                  python: 'def get_grade(marks):\n    if marks >= 90: return "A"\n    if marks >= 75: return "B"\n    if marks >= 60: return "C"\n    if marks >= 45: return "D"\n    return "F"\n',
                  javascript: 'function getGrade(marks) {\n    if (marks >= 90) return "A";\n    if (marks >= 75) return "B";\n    if (marks >= 60) return "C";\n    if (marks >= 45) return "D";\n    return "F";\n}\n',
                  java: 'public static String getGrade(int marks) {\n    if (marks >= 90) return "A";\n    if (marks >= 75) return "B";\n    if (marks >= 60) return "C";\n    if (marks >= 45) return "D";\n    return "F";\n}\n'
                },
                verifyKeyword: (code) => code.includes('if') && code.includes('>=')
              },
              {
                id: 'java-if-2',
                title: 'Even or Odd',
                desc: 'Write a function that returns "Even" if a number is even and "Odd" if it is odd.',
                inputExample: 'n = 7',
                outputExample: '"Odd"',
                constraints: ['-10^9 <= n <= 10^9'],
                templates: {
                  python: 'def even_or_odd(n):\n    return "Even" if n % 2 == 0 else "Odd"\n',
                  javascript: 'function evenOrOdd(n) {\n    return n % 2 === 0 ? "Even" : "Odd";\n}\n',
                  java: 'public static String evenOrOdd(int n) {\n    return n % 2 == 0 ? "Even" : "Odd";\n}\n'
                },
                verifyKeyword: (code) => code.includes('%')
              },
              {
                id: 'java-if-3',
                title: 'Largest of Three',
                desc: 'Write a function that takes three numbers and returns the largest one.',
                inputExample: 'a = 3, b = 7, c = 5',
                outputExample: '7',
                constraints: ['-10^9 <= a, b, c <= 10^9'],
                templates: {
                  python: 'def largest_of_three(a, b, c):\n    return max(a, b, c)\n',
                  javascript: 'function largestOfThree(a, b, c) {\n    return Math.max(a, b, c);\n}\n',
                  java: 'public static int largestOfThree(int a, int b, int c) {\n    return Math.max(a, Math.max(b, c));\n}\n'
                },
                verifyKeyword: (code) => code.includes('max')
              },
              {
                id: 'java-if-4',
                title: 'Vowel Check',
                desc: 'Write a function that returns true if a character is a vowel (a, e, i, o, u), case-insensitive.',
                inputExample: 'ch = "E"',
                outputExample: 'true',
                constraints: ['Input is a single letter.'],
                templates: {
                  python: 'def is_vowel(ch):\n    return ch.lower() in "aeiou"\n',
                  javascript: 'function isVowel(ch) {\n    return "aeiou".includes(ch.toLowerCase());\n}\n',
                  java: 'public static boolean isVowel(char ch) {\n    ch = Character.toLowerCase(ch);\n    return ch == "a" || ch == "e" || ch == "i" || ch == "o" || ch == "u";\n}\n'
                },
                verifyKeyword: (code) => code.includes('aeiou') || code.includes('vowel') || code.includes('Vowel')
              },
              {
                id: 'java-if-5',
                title: 'Leap Year',
                desc: 'Write a function that returns true if a year is a leap year: divisible by 400, or divisible by 4 but not by 100.',
                inputExample: 'year = 2024',
                outputExample: 'true',
                constraints: ['1000 <= year <= 9999'],
                templates: {
                  python: 'def is_leap_year(year):\n    return (year % 400 == 0) or (year % 4 == 0 and year % 100 != 0)\n',
                  javascript: 'function isLeapYear(year) {\n    return (year % 400 === 0) || (year % 4 === 0 && year % 100 !== 0);\n}\n',
                  java: 'public static boolean isLeapYear(int year) {\n    return (year % 400 == 0) || (year % 4 == 0 && year % 100 != 0);\n}\n'
                },
                verifyKeyword: (code) => code.includes('%') && (code.includes('400') || code.includes('100'))
              },
              {
                id: 'java-if-6',
                title: 'Positive or Negative',
                desc: 'Write a function that returns "Positive", "Negative", or "Zero" based on the input number.',
                inputExample: 'n = -5',
                outputExample: '"Negative"',
                constraints: ['-10^9 <= n <= 10^9'],
                templates: {
                  python: 'def check_sign(n):\n    if n > 0: return "Positive"\n    elif n < 0: return "Negative"\n    return "Zero"\n',
                  javascript: 'function checkSign(n) {\n    if (n > 0) return "Positive";\n    else if (n < 0) return "Negative";\n    return "Zero";\n}\n',
                  java: 'public static String checkSign(int n) {\n    if (n > 0) return "Positive";\n    else if (n < 0) return "Negative";\n    return "Zero";\n}\n'
                },
                verifyKeyword: (code) => code.includes('if') && (code.includes('>') || code.includes('<'))
              },
              {
                id: 'java-if-7',
                title: 'Divisible by 3 and 5',
                desc: 'Write a function that returns true if a number is divisible by both 3 and 5.',
                inputExample: 'n = 15',
                outputExample: 'true',
                constraints: ['-10^9 <= n <= 10^9'],
                templates: {
                  python: 'def is_divisible_by_3_and_5(n):\n    return n % 3 == 0 and n % 5 == 0\n',
                  javascript: 'function isDivisibleBy3And5(n) {\n    return n % 3 === 0 && n % 5 === 0;\n}\n',
                  java: 'public static boolean isDivisibleBy3And5(int n) {\n    return n % 3 == 0 && n % 5 == 0;\n}\n'
                },
                verifyKeyword: (code) => code.includes('%') && code.includes('3') && code.includes('5')
              },
              {
                id: 'java-if-8',
                title: 'Absolute Value',
                desc: 'Write a function that returns the absolute value of an integer without using Math.abs().',
                inputExample: 'n = -10',
                outputExample: '10',
                constraints: ['-10^9 <= n <= 10^9'],
                templates: {
                  python: 'def absolute(n):\n    return -n if n < 0 else n\n',
                  javascript: 'function absolute(n) {\n    return n < 0 ? -n : n;\n}\n',
                  java: 'public static int absolute(int n) {\n    return n < 0 ? -n : n;\n}\n'
                },
                verifyKeyword: (code) => code.includes('<') && (code.includes('-n') || code.includes('-n'))
              },
              {
                id: 'java-if-9',
                title: 'Character Type',
                desc: 'Write a function that classifies a character: "Digit" (0-9), "Letter" (A-Z, a-z), or "Special".',
                inputExample: 'ch = "#"',
                outputExample: '"Special"',
                constraints: ['Input is a single character.'],
                templates: {
                  python: 'def char_type(ch):\n    if ch.isdigit(): return "Digit"\n    if ch.isalpha(): return "Letter"\n    return "Special"\n',
                  javascript: 'function charType(ch) {\n    if (ch >= "0" && ch <= "9") return "Digit";\n    if ((ch >= "A" && ch <= "Z") || (ch >= "a" && ch <= "z")) return "Letter";\n    return "Special";\n}\n',
                  java: 'public static String charType(char ch) {\n    if (Character.isDigit(ch)) return "Digit";\n    if (Character.isLetter(ch)) return "Letter";\n    return "Special";\n}\n'
                },
                verifyKeyword: (code) => code.includes('isDigit') || code.includes('isdigit') || code.includes('isalpha')
              },
              {
                id: 'java-if-10',
                title: 'Switch on String',
                desc: 'Write a function that takes a day name ("Monday" to "Sunday") and returns if it is a "Weekday" or "Weekend". Use a switch statement.',
                inputExample: 'day = "Saturday"',
                outputExample: '"Weekend"',
                constraints: ['Input is a valid day name.'],
                templates: {
                  python: 'def day_type(day):\n    weekends = {"Saturday", "Sunday"}\n    return "Weekend" if day in weekends else "Weekday"\n',
                  javascript: 'function dayType(day) {\n    switch(day) {\n        case "Saturday": case "Sunday": return "Weekend";\n        default: return "Weekday";\n    }\n}\n',
                  java: 'public static String dayType(String day) {\n    switch(day) {\n        case "Saturday": case "Sunday": return "Weekend";\n        default: return "Weekday";\n    }\n}\n'
                },
                verifyKeyword: (code) => code.includes('switch') || code.includes('switch')
              }
            ]
          },
          {
            id: 'java-loops',
            title: 'Loops',
            questions: [
              {
                id: 'java-loop-1',
                title: 'Sum of N Numbers',
                desc: 'Write a function that takes a positive integer n and returns the sum of numbers from 1 to n.',
                inputExample: 'n = 5',
                outputExample: '15',
                constraints: ['1 <= n <= 10^6'],
                templates: {
                  python: 'def sum_to_n(n):\n    return n * (n + 1) // 2\n',
                  javascript: 'function sumToN(n) {\n    return n * (n + 1) / 2;\n}\n',
                  java: 'public static long sumToN(int n) {\n    return (long) n * (n + 1) / 2;\n}\n'
                },
                verifyKeyword: (code) => code.includes('n *') || code.includes('for')
              },
              {
                id: 'java-loop-2',
                title: 'Factorial',
                desc: 'Write a function that takes a non-negative integer n and returns its factorial (n!).',
                inputExample: 'n = 5',
                outputExample: '120',
                constraints: ['0 <= n <= 20'],
                templates: {
                  python: 'def factorial(n):\n    result = 1\n    for i in range(2, n + 1):\n        result *= i\n    return result\n',
                  javascript: 'function factorial(n) {\n    let result = 1;\n    for (let i = 2; i <= n; i++) result *= i;\n    return result;\n}\n',
                  java: 'public static long factorial(int n) {\n    long result = 1;\n    for (int i = 2; i <= n; i++) result *= i;\n    return result;\n}\n'
                },
                verifyKeyword: (code) => code.includes('for') && code.includes('*')
              },
              {
                id: 'java-loop-3',
                title: 'Fibonacci Sequence',
                desc: 'Write a function that takes n and returns the nth Fibonacci number. F(0)=0, F(1)=1.',
                inputExample: 'n = 6',
                outputExample: '8',
                constraints: ['0 <= n <= 30'],
                templates: {
                  python: 'def fibonacci(n):\n    if n <= 1: return n\n    a, b = 0, 1\n    for _ in range(2, n + 1):\n        a, b = b, a + b\n    return b\n',
                  javascript: 'function fibonacci(n) {\n    if (n <= 1) return n;\n    let a = 0, b = 1;\n    for (let i = 2; i <= n; i++) {\n        const temp = a + b;\n        a = b;\n        b = temp;\n    }\n    return b;\n}\n',
                  java: 'public static int fibonacci(int n) {\n    if (n <= 1) return n;\n    int a = 0, b = 1;\n    for (int i = 2; i <= n; i++) {\n        int temp = a + b;\n        a = b;\n        b = temp;\n    }\n    return b;\n}\n'
                },
                verifyKeyword: (code) => code.includes('for') && (code.includes('a + b') || code.includes('fibonacci'))
              },
              {
                id: 'java-loop-4',
                title: 'Count Digits',
                desc: 'Write a function that takes a positive integer and returns the number of digits.',
                inputExample: 'n = 12345',
                outputExample: '5',
                constraints: ['1 <= n <= 10^9'],
                templates: {
                  python: 'def count_digits(n):\n    return len(str(n))\n',
                  javascript: 'function countDigits(n) {\n    return String(n).length;\n}\n',
                  java: 'public static int countDigits(int n) {\n    int count = 0;\n    while (n != 0) {\n        n /= 10;\n        count++;\n    }\n    return count;\n}\n'
                },
                verifyKeyword: (code) => code.includes('while') || code.includes('len') || code.includes('length')
              },
              {
                id: 'java-loop-5',
                title: 'Reverse Number',
                desc: 'Write a function that takes an integer and returns its reverse. Handle negative numbers by reversing the absolute value and re-applying the sign.',
                inputExample: 'n = -123',
                outputExample: '-321',
                constraints: ['-10^9 <= n <= 10^9'],
                templates: {
                  python: 'def reverse_number(n):\n    sign = -1 if n < 0 else 1\n    rev = int(str(abs(n))[::-1])\n    return sign * rev\n',
                  javascript: 'function reverseNumber(n) {\n    const sign = n < 0 ? -1 : 1;\n    const rev = parseInt(String(Math.abs(n)).split("").reverse().join(""));\n    return sign * rev;\n}\n',
                  java: 'public static int reverseNumber(int n) {\n    int rev = 0;\n    int abs = Math.abs(n);\n    while (abs > 0) {\n        rev = rev * 10 + abs % 10;\n        abs /= 10;\n    }\n    return n < 0 ? -rev : rev;\n}\n'
                },
                verifyKeyword: (code) => code.includes('while') || code.includes('reverse')
              },
              {
                id: 'java-loop-6',
                title: 'Prime Check',
                desc: 'Write a function that returns true if a number is prime (greater than 1 and divisible only by 1 and itself).',
                inputExample: 'n = 17',
                outputExample: 'true',
                constraints: ['1 <= n <= 10^6'],
                templates: {
                  python: 'def is_prime(n):\n    if n <= 1: return False\n    for i in range(2, int(n**0.5) + 1):\n        if n % i == 0: return False\n    return True\n',
                  javascript: 'function isPrime(n) {\n    if (n <= 1) return false;\n    for (let i = 2; i <= Math.sqrt(n); i++) {\n        if (n % i === 0) return false;\n    }\n    return true;\n}\n',
                  java: 'public static boolean isPrime(int n) {\n    if (n <= 1) return false;\n    for (int i = 2; i <= Math.sqrt(n); i++) {\n        if (n % i == 0) return false;\n    }\n    return true;\n}\n'
                },
                verifyKeyword: (code) => code.includes('for') && (code.includes('sqrt') || code.includes('**0.5'))
              },
              {
                id: 'java-loop-7',
                title: 'Armstrong Number',
                desc: 'Write a function that returns true if a number is an Armstrong number (sum of its own digits each raised to the power of the number of digits equals the number).',
                inputExample: 'n = 153',
                outputExample: 'true',
                constraints: ['1 <= n <= 10^6'],
                templates: {
                  python: 'def is_armstrong(n):\n    s = str(n)\n    power = len(s)\n    return n == sum(int(d) ** power for d in s)\n',
                  javascript: 'function isArmstrong(n) {\n    const s = String(n);\n    const power = s.length;\n    return n === s.split("").reduce((acc, d) => acc + Math.pow(parseInt(d), power), 0);\n}\n',
                  java: 'public static boolean isArmstrong(int n) {\n    String s = String.valueOf(n);\n    int power = s.length();\n    int sum = 0, temp = n;\n    while (temp > 0) {\n        int d = temp % 10;\n        sum += Math.pow(d, power);\n        temp /= 10;\n    }\n    return sum == n;\n}\n'
                },
                verifyKeyword: (code) => code.includes('pow') || code.includes('**')
              },
              {
                id: 'java-loop-8',
                title: 'GCD of Two Numbers',
                desc: 'Write a function that takes two positive integers and returns their greatest common divisor using Euclid\'s algorithm.',
                inputExample: 'a = 48, b = 18',
                outputExample: '6',
                constraints: ['1 <= a, b <= 10^6'],
                templates: {
                  python: 'def gcd(a, b):\n    while b:\n        a, b = b, a % b\n    return a\n',
                  javascript: 'function gcd(a, b) {\n    while (b) {\n        const temp = b;\n        b = a % b;\n        a = temp;\n    }\n    return a;\n}\n',
                  java: 'public static int gcd(int a, int b) {\n    while (b != 0) {\n        int temp = b;\n        b = a % b;\n        a = temp;\n    }\n    return a;\n}\n'
                },
                verifyKeyword: (code) => code.includes('%') && (code.includes('while') || code.includes('gcd'))
              },
              {
                id: 'java-loop-9',
                title: 'Perfect Number',
                desc: 'Write a function that returns true if n is a perfect number (sum of its proper divisors equals n).',
                inputExample: 'n = 28',
                outputExample: 'true',
                constraints: ['1 <= n <= 10^5'],
                templates: {
                  python: 'def is_perfect(n):\n    if n <= 1: return False\n    divisors_sum = 1\n    for i in range(2, int(n**0.5) + 1):\n        if n % i == 0:\n            divisors_sum += i\n            if i != n // i:\n                divisors_sum += n // i\n    return divisors_sum == n\n',
                  javascript: 'function isPerfect(n) {\n    if (n <= 1) return false;\n    let sum = 1;\n    for (let i = 2; i <= Math.sqrt(n); i++) {\n        if (n % i === 0) {\n            sum += i;\n            if (i !== n / i) sum += n / i;\n        }\n    }\n    return sum === n;\n}\n',
                  java: 'public static boolean isPerfect(int n) {\n    if (n <= 1) return false;\n    int sum = 1;\n    for (int i = 2; i <= Math.sqrt(n); i++) {\n        if (n % i == 0) {\n            sum += i;\n            if (i != n / i) sum += n / i;\n        }\n    }\n    return sum == n;\n}\n'
                },
                verifyKeyword: (code) => code.includes('sqrt') && code.includes('sum')
              },
              {
                id: 'java-loop-10',
                title: 'Palindrome Number',
                desc: 'Write a function that returns true if an integer is a palindrome (reads the same forward and backward).',
                inputExample: 'n = 121',
                outputExample: 'true',
                constraints: ['-10^9 <= n <= 10^9'],
                templates: {
                  python: 'def is_palindrome(n):\n    s = str(abs(n))\n    return s == s[::-1]\n',
                  javascript: 'function isPalindrome(n) {\n    const s = String(Math.abs(n));\n    return s === s.split("").reverse().join("");\n}\n',
                  java: 'public static boolean isPalindrome(int n) {\n    int abs = Math.abs(n);\n    int rev = 0, temp = abs;\n    while (temp > 0) {\n        rev = rev * 10 + temp % 10;\n        temp /= 10;\n    }\n    return rev == abs;\n}\n'
                },
                verifyKeyword: (code) => code.includes('reverse') || (code.includes('rev') && code.includes('while'))
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'java-oop',
    title: 'OOP Basics',
    icon: '🧩',
    subModules: [
      {
        id: 'jv-oop-group',
        title: 'OOP',
        subModules: [
          {
            id: 'java-class',
            title: 'Classes & Objects',
            questions: [
              {
                id: 'java-class-1',
                title: 'Rectangle Area',
                desc: 'Write a function that takes length and width of a rectangle and returns its area (length * width).',
                inputExample: 'length = 5, width = 3',
                outputExample: '15',
                constraints: ['1 <= length, width <= 10^6'],
                templates: {
                  python: 'def rectangle_area(length, width):\n    return length * width\n',
                  javascript: 'function rectangleArea(length, width) {\n    return length * width;\n}\n',
                  java: 'public static int rectangleArea(int length, int width) {\n    return length * width;\n}\n'
                },
                verifyKeyword: (code) => code.includes('*') && code.includes('return')
              },
              {
                id: 'java-class-2',
                title: 'Circle Circumference',
                desc: 'Write a function that takes the radius of a circle and returns its circumference. Use 3.14159 for pi.',
                inputExample: 'radius = 7',
                outputExample: '43.98226',
                constraints: ['1 <= radius <= 10^4'],
                templates: {
                  python: 'def circumference(radius):\n    return 2 * 3.14159 * radius\n',
                  javascript: 'function circumference(radius) {\n    return 2 * 3.14159 * radius;\n}\n',
                  java: 'public static double circumference(double radius) {\n    return 2 * 3.14159 * radius;\n}\n'
                },
                verifyKeyword: (code) => code.includes('3.14159') || code.includes('Math.PI') || code.includes('pi')
              },
              {
                id: 'java-class-3',
                title: 'Student Class',
                desc: 'Write a function that creates a simple student object/class with name (string) and grade (int) fields, and returns a formatted string "name: grade".',
                inputExample: 'name = "Alice", grade = 90',
                outputExample: '"Alice: 90"',
                constraints: ['name length <= 50, 0 <= grade <= 100'],
                templates: {
                  python: 'def student_info(name, grade):\n    return f"{name}: {grade}"\n',
                  javascript: 'function studentInfo(name, grade) {\n    return name + ": " + grade;\n}\n',
                  java: 'public static String studentInfo(String name, int grade) {\n    return name + ": " + grade;\n}\n'
                },
                verifyKeyword: (code) => code.includes(':') || code.includes('name') && code.includes('grade')
              },
              {
                id: 'java-class-4',
                title: 'Counter Object',
                desc: 'Write a function that simulates a counter. Start at 0, increment 3 times using a loop, and return the final count.',
                inputExample: 'No input',
                outputExample: '3',
                constraints: ['No parameters.'],
                templates: {
                  python: 'def counter():\n    c = 0\n    for _ in range(3):\n        c += 1\n    return c\n',
                  javascript: 'function counter() {\n    let c = 0;\n    for (let i = 0; i < 3; i++) c++;\n    return c;\n}\n',
                  java: 'public static int counter() {\n    int c = 0;\n    for (int i = 0; i < 3; i++) c++;\n    return c;\n}\n'
                },
                verifyKeyword: (code) => code.includes('for') && code.includes('++')
              },
              {
                id: 'java-class-5',
                title: 'Bank Account Balance',
                desc: 'Write a function that takes a deposit amount and a withdrawal amount, applies them to a starting balance of 1000, and returns the final balance. Never let balance go below 0.',
                inputExample: 'deposit = 500, withdrawal = 200',
                outputExample: '1300',
                constraints: ['0 <= deposit, withdrawal <= 10^6'],
                templates: {
                  python: 'def bank_balance(deposit, withdrawal):\n    balance = 1000 + deposit\n    balance = max(0, balance - withdrawal)\n    return balance\n',
                  javascript: 'function bankBalance(deposit, withdrawal) {\n    let balance = 1000 + deposit;\n    balance = Math.max(0, balance - withdrawal);\n    return balance;\n}\n',
                  java: 'public static int bankBalance(int deposit, int withdrawal) {\n    int balance = 1000 + deposit;\n    balance = Math.max(0, balance - withdrawal);\n    return balance;\n}\n'
                },
                verifyKeyword: (code) => code.includes('max') || (code.includes('if') && code.includes('balance'))
              },
              {
                id: 'java-class-6',
                title: 'Getter Method Pattern',
                desc: 'Write a function that takes an array of 3 integers and returns the element at a given index. If index out of bounds, return -1.',
                inputExample: 'arr = [10, 20, 30], index = 1',
                outputExample: '20',
                constraints: ['0 <= index <= 5'],
                templates: {
                  python: 'def get_element(arr, index):\n    return arr[index] if 0 <= index < len(arr) else -1\n',
                  javascript: 'function getElement(arr, index) {\n    return index >= 0 && index < arr.length ? arr[index] : -1;\n}\n',
                  java: 'public static int getElement(int[] arr, int index) {\n    return index >= 0 && index < arr.length ? arr[index] : -1;\n}\n'
                },
                verifyKeyword: (code) => code.includes('[') && code.includes('length') || code.includes('len(')
              },
              {
                id: 'java-class-7',
                title: 'Constructor Pattern',
                desc: 'Write a function that takes x and y coordinates and returns a string formatted as "Point(x, y)".',
                inputExample: 'x = 3, y = 7',
                outputExample: '"Point(3, 7)"',
                constraints: ['-10^4 <= x, y <= 10^4'],
                templates: {
                  python: 'def make_point(x, y):\n    return f"Point({x}, {y})"\n',
                  javascript: 'function makePoint(x, y) {\n    return "Point(" + x + ", " + y + ")";\n}\n',
                  java: 'public static String makePoint(int x, int y) {\n    return "Point(" + x + ", " + y + ")";\n}\n'
                },
                verifyKeyword: (code) => code.includes('Point') || code.includes('point')
              },
              {
                id: 'java-class-8',
                title: 'Static Method Counter',
                desc: 'Write a function that maintains a static/global count. Each call increments and returns the count. Simulate by taking no arguments and returning a running total using a loop count parameter n.',
                inputExample: 'n = 5',
                outputExample: '15',
                constraints: ['1 <= n <= 100'],
                templates: {
                  python: 'def static_counter(n):\n    total = 0\n    for i in range(1, n + 1):\n        total += i\n    return total\n',
                  javascript: 'function staticCounter(n) {\n    let total = 0;\n    for (let i = 1; i <= n; i++) total += i;\n    return total;\n}\n',
                  java: 'public static int staticCounter(int n) {\n    int total = 0;\n    for (int i = 1; i <= n; i++) total += i;\n    return total;\n}\n'
                },
                verifyKeyword: (code) => code.includes('for') && code.includes('total')
              },
              {
                id: 'java-class-9',
                title: 'Equals Method',
                desc: 'Write a function that takes two Person objects represented as strings "name-age" and returns true if both have the same name and age.',
                inputExample: 'p1 = "Alice-25", p2 = "Alice-25"',
                outputExample: 'true',
                constraints: ['Strings are in "name-age" format.'],
                templates: {
                  python: 'def equals(p1, p2):\n    return p1 == p2\n',
                  javascript: 'function equals(p1, p2) {\n    return p1 === p2;\n}\n',
                  java: 'public static boolean equals(String p1, String p2) {\n    return p1.equals(p2);\n}\n'
                },
                verifyKeyword: (code) => code.includes('equals') || code.includes('===')
              },
              {
                id: 'java-class-10',
                title: 'TO-DO List Item',
                desc: 'Write a function that takes a task description and a boolean isDone, and returns a formatted string: "[x] task" if done, "[ ] task" if not.',
                inputExample: 'task = "Buy milk", isDone = false',
                outputExample: '"[ ] Buy milk"',
                constraints: ['task length <= 100'],
                templates: {
                  python: 'def todo_item(task, is_done):\n    return "[x] " + task if is_done else "[ ] " + task\n',
                  javascript: 'function todoItem(task, isDone) {\n    return isDone ? "[x] " + task : "[ ] " + task;\n}\n',
                  java: 'public static String todoItem(String task, boolean isDone) {\n    return isDone ? "[x] " + task : "[ ] " + task;\n}\n'
                },
                verifyKeyword: (code) => code.includes('[x]') || code.includes('[ ]') || (code.includes('if') && code.includes('task'))
              }
            ]
          },
          {
            id: 'java-inheritance',
            title: 'Inheritance',
            questions: [
              {
                id: 'java-inher-1',
                title: 'Base and Derived Area',
                desc: 'Write a function that takes a shape type ("square" or "circle") and a dimension, and returns the area. Square: side^2, Circle: pi * r^2. Use 3.14 for pi.',
                inputExample: 'shape = "circle", dim = 5',
                outputExample: '78.5',
                constraints: ['shape is "square" or "circle", 1 <= dim <= 10^4'],
                templates: {
                  python: 'def shape_area(shape, dim):\n    if shape == "square": return dim * dim\n    if shape == "circle": return 3.14 * dim * dim\n    return -1\n',
                  javascript: 'function shapeArea(shape, dim) {\n    if (shape === "square") return dim * dim;\n    if (shape === "circle") return 3.14 * dim * dim;\n    return -1;\n}\n',
                  java: 'public static double shapeArea(String shape, double dim) {\n    if (shape.equals("square")) return dim * dim;\n    if (shape.equals("circle")) return 3.14 * dim * dim;\n    return -1;\n}\n'
                },
                verifyKeyword: (code) => code.includes('if') && (code.includes('square') || code.includes('circle'))
              },
              {
                id: 'java-inher-2',
                title: 'Method Override Pattern',
                desc: 'Write a function that takes a base salary and a role ("manager" or "employee"). Managers get a 20% bonus on top of salary. Return total compensation.',
                inputExample: 'salary = 50000, role = "manager"',
                outputExample: '60000',
                constraints: ['0 <= salary <= 10^6'],
                templates: {
                  python: 'def compensation(salary, role):\n    if role == "manager":\n        return int(salary * 1.2)\n    return salary\n',
                  javascript: 'function compensation(salary, role) {\n    if (role === "manager") return Math.floor(salary * 1.2);\n    return salary;\n}\n',
                  java: 'public static int compensation(int salary, String role) {\n    if (role.equals("manager")) return (int)(salary * 1.2);\n    return salary;\n}\n'
                },
                verifyKeyword: (code) => code.includes('manager') && (code.includes('1.2') || code.includes('bonus'))
              },
              {
                id: 'java-inher-3',
                title: 'Super Constructor Call',
                desc: 'Write a function that takes a brand and model string and concatenates them as "brand: model". Simulates passing to a superclass.',
                inputExample: 'brand = "Toyota", model = "Camry"',
                outputExample: '"Toyota: Camry"',
                constraints: ['Strings are non-empty.'],
                templates: {
                  python: 'def car_info(brand, model):\n    return brand + ": " + model\n',
                  javascript: 'function carInfo(brand, model) {\n    return brand + ": " + model;\n}\n',
                  java: 'public static String carInfo(String brand, String model) {\n    return brand + ": " + model;\n}\n'
                },
                verifyKeyword: (code) => code.includes(':') && (code.includes('brand') || code.includes('model'))
              },
              {
                id: 'java-inher-4',
                title: 'Polymorphism: Animal Sounds',
                desc: 'Write a function that takes an animal type ("dog", "cat", "cow") and returns its sound ("Bark", "Meow", "Moo"). Default is "Unknown".',
                inputExample: 'animal = "dog"',
                outputExample: '"Bark"',
                constraints: ['animal is lowercase string.'],
                templates: {
                  python: 'def animal_sound(animal):\n    sounds = {"dog": "Bark", "cat": "Meow", "cow": "Moo"}\n    return sounds.get(animal, "Unknown")\n',
                  javascript: 'function animalSound(animal) {\n    const sounds = {dog: "Bark", cat: "Meow", cow: "Moo"};\n    return sounds[animal] || "Unknown";\n}\n',
                  java: 'public static String animalSound(String animal) {\n    switch(animal) {\n        case "dog": return "Bark";\n        case "cat": return "Meow";\n        case "cow": return "Moo";\n        default: return "Unknown";\n    }\n}\n'
                },
                verifyKeyword: (code) => code.includes('dog') && code.includes('Bark')
              },
              {
                id: 'java-inher-5',
                title: 'Interface Implementation',
                desc: 'Write a function that takes a payment method ("credit", "cash", "upi") and an amount. Apply fees: credit +2%, cash 0%, upi -1% discount. Return final amount as int.',
                inputExample: 'method = "credit", amount = 1000',
                outputExample: '1020',
                constraints: ['method is one of: credit, cash, upi', '0 <= amount <= 10^6'],
                templates: {
                  python: 'def process_payment(method, amount):\n    if method == "credit": return int(amount * 1.02)\n    if method == "cash": return amount\n    if method == "upi": return int(amount * 0.99)\n    return amount\n',
                  javascript: 'function processPayment(method, amount) {\n    if (method === "credit") return Math.floor(amount * 1.02);\n    if (method === "cash") return amount;\n    if (method === "upi") return Math.floor(amount * 0.99);\n    return amount;\n}\n',
                  java: 'public static int processPayment(String method, int amount) {\n    if (method.equals("credit")) return (int)(amount * 1.02);\n    if (method.equals("cash")) return amount;\n    if (method.equals("upi")) return (int)(amount * 0.99);\n    return amount;\n}\n'
                },
                verifyKeyword: (code) => code.includes('credit') || code.includes('cash') || code.includes('upi')
              },
              {
                id: 'java-inher-6',
                title: 'Abstract Class Simulation',
                desc: 'Write a function that takes a vehicle type ("car" or "bike") and returns the number of wheels (car=4, bike=2). Cannot create "abstract" vehicle.',
                inputExample: 'vehicle = "bike"',
                outputExample: '2',
                constraints: ['vehicle is "car" or "bike".'],
                templates: {
                  python: 'def wheel_count(vehicle):\n    counts = {"car": 4, "bike": 2}\n    return counts.get(vehicle, -1)\n',
                  javascript: 'function wheelCount(vehicle) {\n    const counts = {car: 4, bike: 2};\n    return counts[vehicle] !== undefined ? counts[vehicle] : -1;\n}\n',
                  java: 'public static int wheelCount(String vehicle) {\n    if (vehicle.equals("car")) return 4;\n    if (vehicle.equals("bike")) return 2;\n    return -1;\n}\n'
                },
                verifyKeyword: (code) => code.includes('car') && (code.includes('4') || code.includes('wheels'))
              },
              {
                id: 'java-inher-7',
                title: 'Multi-level Inheritance',
                desc: 'Write a function that takes a level (1, 2, or 3) and returns the chain: level1=A, level2=B extends A, level3=C extends B. Return the letter for the given level.',
                inputExample: 'level = 2',
                outputExample: '"B"',
                constraints: ['1 <= level <= 3'],
                templates: {
                  python: 'def inheritance_level(level):\n    return {1: "A", 2: "B", 3: "C"}.get(level, "Unknown")\n',
                  javascript: 'function inheritanceLevel(level) {\n    const map = {1: "A", 2: "B", 3: "C"};\n    return map[level] || "Unknown";\n}\n',
                  java: 'public static String inheritanceLevel(int level) {\n    if (level == 1) return "A";\n    if (level == 2) return "B";\n    if (level == 3) return "C";\n    return "Unknown";\n}\n'
                },
                verifyKeyword: (code) => code.includes('return') && (code.includes('1') || code.includes('A'))
              },
              {
                id: 'java-inher-8',
                title: 'Private Field via Getter/Setter',
                desc: 'Write a function that takes a current balance and a withdrawal amount. Simulate encapsulation: only allow withdrawal if balance >= amount. Return new balance or -1 if insufficient.',
                inputExample: 'balance = 500, amount = 200',
                outputExample: '300',
                constraints: ['0 <= balance, amount <= 10^6'],
                templates: {
                  python: 'def withdraw(balance, amount):\n    return balance - amount if balance >= amount else -1\n',
                  javascript: 'function withdraw(balance, amount) {\n    return balance >= amount ? balance - amount : -1;\n}\n',
                  java: 'public static int withdraw(int balance, int amount) {\n    return balance >= amount ? balance - amount : -1;\n}\n'
                },
                verifyKeyword: (code) => code.includes('>=') || code.includes('-1')
              },
              {
                id: 'java-inher-9',
                title: 'toString Override',
                desc: 'Write a function that takes a Book (title and author as "title-author" string) and returns "Book{title=\'...\', author=\'...\'}".',
                inputExample: 'book = "1984-Orwell"',
                outputExample: '"Book{title=\'1984\', author=\'Orwell\'}"',
                constraints: ['String is in "title-author" format.'],
                templates: {
                  python: 'def book_to_string(book):\n    title, author = book.split("-")\n    return f"Book{{title=\'{title}\', author=\'{author}\'}}"\n',
                  javascript: 'function bookToString(book) {\n    const [title, author] = book.split("-");\n    return `Book{title=\'${title}\', author=\'${author}\'}`;\n}\n',
                  java: 'public static String bookToString(String book) {\n    String[] parts = book.split("-");\n    return "Book{title=\'" + parts[0] + "\', author=\'" + parts[1] + "\'}";\n}\n'
                },
                verifyKeyword: (code) => code.includes('Book{') || code.includes('split')
              },
              {
                id: 'java-inher-10',
                title: 'Final Method Simulation',
                desc: 'Write a function that takes a value and a multiplier. If multiplier is 0, return value unchanged (cannot modify). Otherwise return value * multiplier.',
                inputExample: 'value = 42, multiplier = 0',
                outputExample: '42',
                constraints: ['-10^6 <= value, multiplier <= 10^6'],
                templates: {
                  python: 'def final_multiply(value, multiplier):\n    return value if multiplier == 0 else value * multiplier\n',
                  javascript: 'function finalMultiply(value, multiplier) {\n    return multiplier === 0 ? value : value * multiplier;\n}\n',
                  java: 'public static int finalMultiply(int value, int multiplier) {\n    return multiplier == 0 ? value : value * multiplier;\n}\n'
                },
                verifyKeyword: (code) => code.includes('== 0') || code.includes('=== 0')
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'java-exception',
    title: 'Exception Handling',
    icon: '🛡️',
    subModules: [
      {
        id: 'jv-exc-group',
        title: 'Exceptions',
        subModules: [
          {
            id: 'java-trycatch',
            title: 'Try-Catch',
            questions: [
              {
                id: 'java-exc-1',
                title: 'Safe Division',
                desc: 'Write a function that divides two integers. If the denominator is zero, catch the exception and return -1.',
                inputExample: 'a = 10, b = 0',
                outputExample: '-1',
                constraints: ['-10^6 <= a, b <= 10^6'],
                templates: {
                  python: 'def safe_divide(a, b):\n    try:\n        return a // b\n    except ZeroDivisionError:\n        return -1\n',
                  javascript: 'function safeDivide(a, b) {\n    try {\n        if (b === 0) throw new Error("Division by zero");\n        return Math.floor(a / b);\n    } catch (e) {\n        return -1;\n    }\n}\n',
                  java: 'public static int safeDivide(int a, int b) {\n    try {\n        return a / b;\n    } catch (ArithmeticException e) {\n        return -1;\n    }\n}\n'
                },
                verifyKeyword: (code) => code.includes('try') && (code.includes('catch') || code.includes('except'))
              },
              {
                id: 'java-exc-2',
                title: 'Array Index Safe Get',
                desc: 'Write a function that returns the element at index from an array. If index out of bounds, catch the exception and return -1.',
                inputExample: 'arr = [1, 2, 3], index = 5',
                outputExample: '-1',
                constraints: ['0 <= index <= 10'],
                templates: {
                  python: 'def safe_get(arr, index):\n    try:\n        return arr[index]\n    except IndexError:\n        return -1\n',
                  javascript: 'function safeGet(arr, index) {\n    try {\n        return arr[index];\n    } catch (e) {\n        return -1;\n    }\n}\n',
                  java: 'public static int safeGet(int[] arr, int index) {\n    try {\n        return arr[index];\n    } catch (ArrayIndexOutOfBoundsException e) {\n        return -1;\n    }\n}\n'
                },
                verifyKeyword: (code) => code.includes('try') && (code.includes('catch') || code.includes('except'))
              },
              {
                id: 'java-exc-3',
                title: 'Null Pointer Guard',
                desc: 'Write a function that returns the length of a string. If the string is null, return 0.',
                inputExample: 's = null',
                outputExample: '0',
                constraints: ['s can be null or a string.'],
                templates: {
                  python: 'def safe_length(s):\n    try:\n        return len(s)\n    except TypeError:\n        return 0\n',
                  javascript: 'function safeLength(s) {\n    try {\n        return s.length;\n    } catch (e) {\n        return 0;\n    }\n}\n',
                  java: 'public static int safeLength(String s) {\n    try {\n        return s.length();\n    } catch (NullPointerException e) {\n        return 0;\n    }\n}\n'
                },
                verifyKeyword: (code) => code.includes('NullPointer') || code.includes('TypeError') || code.includes('null')
              },
              {
                id: 'java-exc-4',
                title: 'Parse Integer Safely',
                desc: 'Write a function that takes a string and parses it to an integer. If parsing fails, return 0.',
                inputExample: 's = "abc"',
                outputExample: '0',
                constraints: ['s can be any string.'],
                templates: {
                  python: 'def safe_parse(s):\n    try:\n        return int(s)\n    except ValueError:\n        return 0\n',
                  javascript: 'function safeParse(s) {\n    try {\n        return parseInt(s) || 0;\n    } catch (e) {\n        return 0;\n    }\n}\n',
                  java: 'public static int safeParse(String s) {\n    try {\n        return Integer.parseInt(s);\n    } catch (NumberFormatException e) {\n        return 0;\n    }\n}\n'
                },
                verifyKeyword: (code) => code.includes('parseInt') || code.includes('NumberFormat') || code.includes('ValueError')
              },
              {
                id: 'java-exc-5',
                title: 'Multiple Catch',
                desc: 'Write a function that takes an array and two indices, returns the sum of elements at those indices. Handle both array index and null/empty array errors.',
                inputExample: 'arr = [10, 20, 30], i = 0, j = 2',
                outputExample: '40',
                constraints: ['Array can be null or have elements.'],
                templates: {
                  python: 'def sum_two_indices(arr, i, j):\n    try:\n        return arr[i] + arr[j]\n    except (IndexError, TypeError):\n        return -1\n',
                  javascript: 'function sumTwoIndices(arr, i, j) {\n    try {\n        return arr[i] + arr[j];\n    } catch (e) {\n        return -1;\n    }\n}\n',
                  java: 'public static int sumTwoIndices(int[] arr, int i, int j) {\n    try {\n        return arr[i] + arr[j];\n    } catch (ArrayIndexOutOfBoundsException | NullPointerException e) {\n        return -1;\n    }\n}\n'
                },
                verifyKeyword: (code) => code.includes('catch') && (code.includes('ArrayIndex') || code.includes('IndexError'))
              },
              {
                id: 'java-exc-6',
                title: 'Finally Block',
                desc: 'Write a function that opens a resource (simulated by a boolean flag), performs a division, and always closes the resource (returns -2 if resource was open). Return the division result, or -1 on error.',
                inputExample: 'a = 10, b = 2',
                outputExample: '5',
                constraints: ['-10^6 <= a, b <= 10^6, b != 0'],
                templates: {
                  python: 'def divide_with_resource(a, b):\n    resource_open = True\n    try:\n        return a // b\n    except ZeroDivisionError:\n        return -1\n    finally:\n        if resource_open:\n            pass\n    return -2\n',
                  javascript: 'function divideWithResource(a, b) {\n    let resourceOpen = true;\n    try {\n        if (b === 0) throw new Error();\n        return Math.floor(a / b);\n    } catch (e) {\n        return -1;\n    } finally {\n        resourceOpen = false;\n    }\n}\n',
                  java: 'public static int divideWithResource(int a, int b) {\n    boolean resourceOpen = true;\n    try {\n        return a / b;\n    } catch (ArithmeticException e) {\n        return -1;\n    } finally {\n        resourceOpen = false;\n    }\n}\n'
                },
                verifyKeyword: (code) => code.includes('finally') || code.includes('finally')
              },
              {
                id: 'java-exc-7',
                title: 'Nested Try-Catch',
                desc: 'Write a function that takes a 2D array (as a flat array with rows and cols) and returns the element at (row, col). Handle outer index and inner index errors separately.',
                inputExample: 'arr = [[1, 2], [3, 4]], row = 1, col = 0',
                outputExample: '3',
                constraints: ['0 <= row, col <= 5'],
                templates: {
                  python: 'def nested_get(arr, row, col):\n    try:\n        inner = arr[row]\n        try:\n            return inner[col]\n        except IndexError:\n            return -1\n    except IndexError:\n        return -1\n',
                  javascript: 'function nestedGet(arr, row, col) {\n    try {\n        const inner = arr[row];\n        try {\n            return inner[col];\n        } catch (e) {\n            return -1;\n        }\n    } catch (e) {\n        return -1;\n    }\n}\n',
                  java: 'public static int nestedGet(int[][] arr, int row, int col) {\n    try {\n        int[] inner = arr[row];\n        try {\n            return inner[col];\n        } catch (ArrayIndexOutOfBoundsException e) {\n            return -1;\n        }\n    } catch (ArrayIndexOutOfBoundsException e) {\n        return -1;\n    }\n}\n'
                },
                verifyKeyword: (code) => code.includes('try') && (code.includes('try') || code.includes('nested'))
              },
              {
                id: 'java-exc-8',
                title: 'Checked Exception Simulation',
                desc: 'Write a function that takes a filename string. If filename is empty, throw/catch an error and return "Error: Empty filename". Otherwise return "File: " + filename.',
                inputExample: 'filename = "data.txt"',
                outputExample: '"File: data.txt"',
                constraints: ['filename can be any string.'],
                templates: {
                  python: 'def open_file(filename):\n    try:\n        if not filename:\n            raise ValueError("Empty filename")\n        return "File: " + filename\n    except ValueError as e:\n        return "Error: " + str(e)\n',
                  javascript: 'function openFile(filename) {\n    try {\n        if (!filename) throw new Error("Empty filename");\n        return "File: " + filename;\n    } catch (e) {\n        return "Error: " + e.message;\n    }\n}\n',
                  java: 'public static String openFile(String filename) {\n    try {\n        if (filename.isEmpty()) throw new IllegalArgumentException("Empty filename");\n        return "File: " + filename;\n    } catch (IllegalArgumentException e) {\n        return "Error: " + e.getMessage();\n    }\n}\n'
                },
                verifyKeyword: (code) => code.includes('throw') && (code.includes('catch') || code.includes('except'))
              },
              {
                id: 'java-exc-9',
                title: 'Exception Propagation',
                desc: 'Write a function that calls a helper to divide two numbers. The helper throws/catches, and this function handles any remaining error. Return the result or -1.',
                inputExample: 'a = 10, b = 0',
                outputExample: '-1',
                constraints: ['-10^6 <= a, b <= 10^6'],
                templates: {
                  python: 'def helper_divide(a, b):\n    return a // b\n\ndef propagate_divide(a, b):\n    try:\n        return helper_divide(a, b)\n    except ZeroDivisionError:\n        return -1\n',
                  javascript: 'function helperDivide(a, b) {\n    if (b === 0) throw new Error();\n    return Math.floor(a / b);\n}\nfunction propagateDivide(a, b) {\n    try {\n        return helperDivide(a, b);\n    } catch (e) {\n        return -1;\n    }\n}\n',
                  java: 'public static int helperDivide(int a, int b) {\n    return a / b;\n}\npublic static int propagateDivide(int a, int b) {\n    try {\n        return helperDivide(a, b);\n    } catch (ArithmeticException e) {\n        return -1;\n    }\n}\n'
                },
                verifyKeyword: (code) => code.includes('helper') && (code.includes('try') || code.includes('catch'))
              },
              {
                id: 'java-exc-10',
                title: 'Try-With-Resources Pattern',
                desc: 'Write a function that reads from a simulated resource. It takes a boolean "hasError". If hasError is true, throw an exception. Always log "Closed" (return "Closed:error" or "Closed:ok").',
                inputExample: 'hasError = false',
                outputExample: '"Closed:ok"',
                constraints: ['Input is boolean.'],
                templates: {
                  python: 'def use_resource(has_error):\n    resource = True\n    try:\n        if has_error:\n            raise RuntimeError("fail")\n        return "Closed:ok"\n    except RuntimeError:\n        return "Closed:error"\n    finally:\n        resource = False\n',
                  javascript: 'function useResource(hasError) {\n    let resource = true;\n    try {\n        if (hasError) throw new Error("fail");\n        return "Closed:ok";\n    } catch (e) {\n        return "Closed:error";\n    } finally {\n        resource = false;\n    }\n}\n',
                  java: 'public static String useResource(boolean hasError) {\n    try {\n        if (hasError) throw new RuntimeException("fail");\n        return "Closed:ok";\n    } catch (RuntimeException e) {\n        return "Closed:error";\n    }\n}\n'
                },
                verifyKeyword: (code) => code.includes('Closed:') && (code.includes('try') || code.includes('finally'))
              }
            ]
          },
          {
            id: 'java-custom-exc',
            title: 'Custom Exceptions',
            questions: [
              {
                id: 'java-cexc-1',
                title: 'Custom Validation',
                desc: 'Write a function that takes an age. If age < 0 or age > 150, throw an error with message "Invalid age". Otherwise return "Valid".',
                inputExample: 'age = 200',
                outputExample: '"Invalid age"',
                constraints: ['age can be any integer.'],
                templates: {
                  python: 'def validate_age(age):\n    try:\n        if age < 0 or age > 150:\n            raise ValueError("Invalid age")\n        return "Valid"\n    except ValueError as e:\n        return str(e)\n',
                  javascript: 'function validateAge(age) {\n    try {\n        if (age < 0 || age > 150) throw new Error("Invalid age");\n        return "Valid";\n    } catch (e) {\n        return e.message;\n    }\n}\n',
                  java: 'public static String validateAge(int age) {\n    try {\n        if (age < 0 || age > 150) throw new IllegalArgumentException("Invalid age");\n        return "Valid";\n    } catch (IllegalArgumentException e) {\n        return e.getMessage();\n    }\n}\n'
                },
                verifyKeyword: (code) => code.includes('Invalid age') || code.includes('throw')
              },
              {
                id: 'java-cexc-2',
                title: 'Insufficient Funds',
                desc: 'Write a function that takes a balance and withdrawal amount. If withdrawal > balance, throw "Insufficient funds". Otherwise return new balance.',
                inputExample: 'balance = 100, withdrawal = 200',
                outputExample: '"Insufficient funds"',
                constraints: ['0 <= balance, withdrawal <= 10^6'],
                templates: {
                  python: 'def withdraw_check(balance, amount):\n    try:\n        if amount > balance:\n            raise ValueError("Insufficient funds")\n        return balance - amount\n    except ValueError as e:\n        return str(e)\n',
                  javascript: 'function withdrawCheck(balance, amount) {\n    try {\n        if (amount > balance) throw new Error("Insufficient funds");\n        return balance - amount;\n    } catch (e) {\n        return e.message;\n    }\n}\n',
                  java: 'public static String withdrawCheck(int balance, int amount) {\n    try {\n        if (amount > balance) throw new RuntimeException("Insufficient funds");\n        return String.valueOf(balance - amount);\n    } catch (RuntimeException e) {\n        return e.getMessage();\n    }\n}\n'
                },
                verifyKeyword: (code) => code.includes('Insufficient') || (code.includes('funds') && code.includes('throw'))
              },
              {
                id: 'java-cexc-3',
                title: 'Email Validation',
                desc: 'Write a function that takes an email string. If it does not contain "@", throw "Invalid email". Otherwise return "Valid email".',
                inputExample: 'email = "test@example.com"',
                outputExample: '"Valid email"',
                constraints: ['email can be any string.'],
                templates: {
                  python: 'def validate_email(email):\n    try:\n        if "@" not in email:\n            raise ValueError("Invalid email")\n        return "Valid email"\n    except ValueError as e:\n        return str(e)\n',
                  javascript: 'function validateEmail(email) {\n    try {\n        if (!email.includes("@")) throw new Error("Invalid email");\n        return "Valid email";\n    } catch (e) {\n        return e.message;\n    }\n}\n',
                  java: 'public static String validateEmail(String email) {\n    try {\n        if (!email.contains("@")) throw new IllegalArgumentException("Invalid email");\n        return "Valid email";\n    } catch (IllegalArgumentException e) {\n        return e.getMessage();\n    }\n}\n'
                },
                verifyKeyword: (code) => code.includes('@') && (code.includes('throw') || code.includes('invalid'))
              },
              {
                id: 'java-cexc-4',
                title: 'Division With Custom Error',
                desc: 'Write a function that divides two numbers. If b is 0, throw a custom error "DivisionByZero". Otherwise return a / b as double.',
                inputExample: 'a = 10.0, b = 0.0',
                outputExample: '"DivisionByZero"',
                constraints: ['-10^6 <= a, b <= 10^6'],
                templates: {
                  python: 'def divide_custom(a, b):\n    try:\n        if b == 0:\n            raise ValueError("DivisionByZero")\n        return a / b\n    except ValueError as e:\n        return str(e)\n',
                  javascript: 'function divideCustom(a, b) {\n    try {\n        if (b === 0) throw new Error("DivisionByZero");\n        return a / b;\n    } catch (e) {\n        return e.message;\n    }\n}\n',
                  java: 'public static String divideCustom(double a, double b) {\n    try {\n        if (b == 0) throw new ArithmeticException("DivisionByZero");\n        return String.valueOf(a / b);\n    } catch (ArithmeticException e) {\n        return e.getMessage();\n    }\n}\n'
                },
                verifyKeyword: (code) => code.includes('DivisionByZero') || (code.includes('throw') && code.includes('0'))
              },
              {
                id: 'java-cexc-5',
                title: 'Password Strength',
                desc: 'Write a function that takes a password. If length < 8, throw "Weak password". Otherwise return "Strong".',
                inputExample: 'password = "pass"',
                outputExample: '"Weak password"',
                constraints: ['password can be any string.'],
                templates: {
                  python: 'def check_password(password):\n    try:\n        if len(password) < 8:\n            raise ValueError("Weak password")\n        return "Strong"\n    except ValueError as e:\n        return str(e)\n',
                  javascript: 'function checkPassword(password) {\n    try {\n        if (password.length < 8) throw new Error("Weak password");\n        return "Strong";\n    } catch (e) {\n        return e.message;\n    }\n}\n',
                  java: 'public static String checkPassword(String password) {\n    try {\n        if (password.length() < 8) throw new IllegalArgumentException("Weak password");\n        return "Strong";\n    } catch (IllegalArgumentException e) {\n        return e.getMessage();\n    }\n}\n'
                },
                verifyKeyword: (code) => code.includes('Weak') || code.includes('weak')
              },
              {
                id: 'java-cexc-6',
                title: 'Temperature Check',
                desc: 'Write a function that takes a temperature in Celsius. If below -273.15, throw "Below absolute zero". Otherwise return temperature in Fahrenheit (C * 9/5 + 32).',
                inputExample: 'temp_c = -300',
                outputExample: '"Below absolute zero"',
                constraints: ['temp_c can be any double.'],
                templates: {
                  python: 'def temp_convert(temp_c):\n    try:\n        if temp_c < -273.15:\n            raise ValueError("Below absolute zero")\n        return temp_c * 9/5 + 32\n    except ValueError as e:\n        return str(e)\n',
                  javascript: 'function tempConvert(tempC) {\n    try {\n        if (tempC < -273.15) throw new Error("Below absolute zero");\n        return tempC * 9/5 + 32;\n    } catch (e) {\n        return e.message;\n    }\n}\n',
                  java: 'public static String tempConvert(double tempC) {\n    try {\n        if (tempC < -273.15) throw new IllegalArgumentException("Below absolute zero");\n        return String.valueOf(tempC * 9/5 + 32);\n    } catch (IllegalArgumentException e) {\n        return e.getMessage();\n    }\n}\n'
                },
                verifyKeyword: (code) => code.includes('absolute zero') || code.includes('-273')
              },
              {
                id: 'java-cexc-7',
                title: 'Re-throw Exception',
                desc: 'Write a function that calls an inner function to validate a positive number. The inner function throws "Not positive" for <= 0. Outer catches and re-throws as "Invalid input". Return the final message.',
                inputExample: 'n = -5',
                outputExample: '"Invalid input"',
                constraints: ['n can be any integer.'],
                templates: {
                  python: 'def inner_validate(n):\n    if n <= 0:\n        raise ValueError("Not positive")\n    return n\n\ndef rethrow_demo(n):\n    try:\n        inner_validate(n)\n        return "OK"\n    except ValueError as e:\n        raise ValueError("Invalid input")\n',
                  javascript: 'function innerValidate(n) {\n    if (n <= 0) throw new Error("Not positive");\n    return n;\n}\nfunction rethrowDemo(n) {\n    try {\n        innerValidate(n);\n        return "OK";\n    } catch (e) {\n        throw new Error("Invalid input");\n    }\n}\n',
                  java: 'public static String rethrowDemo(int n) {\n    try {\n        innerValidate(n);\n        return "OK";\n    } catch (IllegalArgumentException e) {\n        throw new IllegalArgumentException("Invalid input");\n    }\n}\npublic static int innerValidate(int n) {\n    if (n <= 0) throw new IllegalArgumentException("Not positive");\n    return n;\n}\n'
                },
                verifyKeyword: (code) => code.includes('rethrow') || (code.includes('throw') && code.includes('Invalid'))
              },
              {
                id: 'java-cexc-8',
                title: 'Chained Exception',
                desc: 'Write a function that takes a number and returns its reciprocal as a string. If input is 0, catch division by zero and wrap it in a new exception "ReciprocalError".',
                inputExample: 'n = 0',
                outputExample: '"ReciprocalError"',
                constraints: ['-10^6 <= n <= 10^6'],
                templates: {
                  python: 'def reciprocal(n):\n    try:\n        if n == 0:\n            raise ZeroDivisionError()\n        return str(1 / n)\n    except ZeroDivisionError:\n        raise RuntimeError("ReciprocalError")\n',
                  javascript: 'function reciprocal(n) {\n    try {\n        if (n === 0) throw new Error("Division by zero");\n        return String(1 / n);\n    } catch (e) {\n        throw new Error("ReciprocalError");\n    }\n}\n',
                  java: 'public static String reciprocal(int n) {\n    try {\n        if (n == 0) throw new ArithmeticException();\n        return String.valueOf(1.0 / n);\n    } catch (ArithmeticException e) {\n        throw new RuntimeException("ReciprocalError", e);\n    }\n}\n'
                },
                verifyKeyword: (code) => code.includes('ReciprocalError') || (code.includes('reciprocal') && code.includes('throw'))
              },
              {
                id: 'java-cexc-9',
                title: 'Custom Exception Class Simulation',
                desc: 'Write a function that simulates a custom checked exception. Take a string userInput. If it equals "admin", return "Access granted". Otherwise throw "AccessDeniedException" message.',
                inputExample: 'userInput = "guest"',
                outputExample: '"AccessDeniedException"',
                constraints: ['userInput can be any string.'],
                templates: {
                  python: 'def check_access(user):\n    try:\n        if user != "admin":\n            raise PermissionError("AccessDeniedException")\n        return "Access granted"\n    except PermissionError as e:\n        return str(e)\n',
                  javascript: 'function checkAccess(user) {\n    try {\n        if (user !== "admin") throw new Error("AccessDeniedException");\n        return "Access granted";\n    } catch (e) {\n        return e.message;\n    }\n}\n',
                  java: 'public static String checkAccess(String user) {\n    try {\n        if (!user.equals("admin")) throw new RuntimeException("AccessDeniedException");\n        return "Access granted";\n    } catch (RuntimeException e) {\n        return e.getMessage();\n    }\n}\n'
                },
                verifyKeyword: (code) => code.includes('AccessDenied') || code.includes('admin')
              },
              {
                id: 'java-cexc-10',
                title: 'Finally with Custom Exception',
                desc: 'Write a function that takes an array and an index. If index out of bounds, throw "BadIndex". In the finally block, always log "Checked" by returning "Checked:<result>".',
                inputExample: 'arr = [1, 2, 3], index = 5',
                outputExample: '"Checked:BadIndex"',
                constraints: ['0 <= index <= 10, array has 3 elements.'],
                templates: {
                  python: 'def finally_custom(arr, index):\n    try:\n        if index >= len(arr):\n            raise IndexError("BadIndex")\n        return "Checked:" + str(arr[index])\n    except IndexError as e:\n        return "Checked:" + str(e)\n    finally:\n        pass\n',
                  javascript: 'function finallyCustom(arr, index) {\n    try {\n        if (index >= arr.length) throw new Error("BadIndex");\n        return "Checked:" + arr[index];\n    } catch (e) {\n        return "Checked:" + e.message;\n    }\n}\n',
                  java: 'public static String finallyCustom(int[] arr, int index) {\n    try {\n        if (index >= arr.length) throw new ArrayIndexOutOfBoundsException("BadIndex");\n        return "Checked:" + arr[index];\n    } catch (ArrayIndexOutOfBoundsException e) {\n        return "Checked:" + e.getMessage();\n    }\n}\n'
                },
                verifyKeyword: (code) => code.includes('Checked:') && (code.includes('BadIndex') || code.includes('throw'))
              }
            ]
          }
        ]
      }
    ]
  }
];
