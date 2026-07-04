const JAVA_CONCEPTS = [
  {
    id: 'java-variables-concepts',
    title: 'Variables and Data Types',
    icon: '\uD83D\uDCE6',
    description: 'Master Java variables, primitive data types, type conversion, and variable scope.',
    order: 1,
    topics: [
      {
        id: 'java-vars-topic',
        title: 'Variables',
        order: 1,
        modules: [
          {
            id: 'java-var-basics',
            title: 'Variable Declaration',
            order: 1,
            questions: [
              {
                id: 'java-vars-vars-01', title: 'Swap Two Numbers',
                desc: 'Write a function that takes two numbers a and b, swaps their values, and returns them in swapped order.',
                inputExample: 'a = 5, b = 10', outputExample: '[10, 5]',
                constraints: ['-10^9 <= a, b <= 10^9'],
                templates: { java: 'public static int[] swap(int a, int b) {\n    return new int[]{b, a};\n}\n' },
                testCases: [
                  { input: 'a = 5, b = 10', expected: '[10, 5]' },
                  { input: 'a = 20, b = 30', expected: '[30, 20]' },
                  { input: 'a = -1, b = 5', expected: '[5, -1]' }
                ],
                verifyKeyword: (code) => code.includes('return')
              },
              {
                id: 'java-vars-vars-02', title: 'Type Checker',
                desc: 'Write a function that returns the data type of the input value as a string.',
                inputExample: 'val = 42', outputExample: '"int"',
                constraints: ['Input can be any basic type.'],
                templates: { java: 'public static String getType(Object val) {\n    return val.getClass().getSimpleName();\n}\n' },
                testCases: [
                  { input: 'val = 42', expected: '"Integer"' },
                  { input: 'val = "hello"', expected: '"String"' },
                  { input: 'val = 3.14', expected: '"Double"' }
                ],
                verifyKeyword: (code) => code.includes('getClass') || code.includes('typeof')
              },
              {
                id: 'java-vars-vars-03', title: 'Sum of Two Numbers',
                desc: 'Write a function that takes two integers and returns their sum.',
                inputExample: 'a = 3, b = 7', outputExample: '10',
                constraints: ['-10^6 <= a, b <= 10^6'],
                templates: { java: 'public static int add(int a, int b) {\n    return a + b;\n}\n' },
                testCases: [
                  { input: 'a = 3, b = 7', expected: '10' },
                  { input: 'a = -5, b = 10', expected: '5' },
                  { input: 'a = 0, b = 0', expected: '0' }
                ],
                verifyKeyword: (code) => code.includes('return')
              },
              {
                id: 'java-vars-vars-04', title: 'Product of Floats',
                desc: 'Write a function that takes two double values and returns their product rounded to 2 decimal places.',
                inputExample: 'a = 3.5, b = 2.0', outputExample: '7.00',
                constraints: ['-10^6 <= a, b <= 10^6'],
                templates: { java: 'public static double multiply(double a, double b) {\n    return Math.round(a * b * 100.0) / 100.0;\n}\n' },
                testCases: [
                  { input: 'a = 3.5, b = 2.0', expected: '7.0' },
                  { input: 'a = 1.5, b = 1.5', expected: '2.25' },
                  { input: 'a = 0.1, b = 0.1', expected: '0.01' }
                ],
                verifyKeyword: (code) => code.includes('round') || code.includes('Math')
              },
              {
                id: 'java-vars-vars-05', title: 'Boolean NOT',
                desc: 'Write a function that takes a boolean value and returns its negation.',
                inputExample: 'flag = true', outputExample: 'false',
                constraints: ['Input is always boolean.'],
                templates: { java: 'public static boolean negate(boolean flag) {\n    return !flag;\n}\n' },
                testCases: [
                  { input: 'flag = true', expected: 'false' },
                  { input: 'flag = false', expected: 'true' }
                ],
                verifyKeyword: (code) => code.includes('!')
              },
              {
                id: 'java-vars-vars-06', title: 'Character to ASCII',
                desc: 'Write a function that takes a character and returns its ASCII integer value.',
                inputExample: 'ch = "A"', outputExample: '65',
                constraints: ['Input is a single character.'],
                templates: { java: 'public static int charToAscii(char ch) {\n    return (int) ch;\n}\n' },
                testCases: [
                  { input: 'ch = "A"', expected: '65' },
                  { input: 'ch = "Z"', expected: '90' },
                  { input: 'ch = "0"', expected: '48' }
                ],
                verifyKeyword: (code) => code.includes('(int)')
              },
              {
                id: 'java-vars-vars-07', title: 'Integer Division',
                desc: 'Write a function that takes two integers and returns the quotient of a divided by b.',
                inputExample: 'a = 10, b = 3', outputExample: '3',
                constraints: ['-10^6 <= a, b <= 10^6, b != 0'],
                templates: { java: 'public static int intDivide(int a, int b) {\n    return b == 0 ? -1 : a / b;\n}\n' },
                testCases: [
                  { input: 'a = 10, b = 3', expected: '3' },
                  { input: 'a = 7, b = 2', expected: '3' },
                  { input: 'a = 0, b = 5', expected: '0' }
                ],
                verifyKeyword: (code) => code.includes('/')
              },
              {
                id: 'java-vars-vars-08', title: 'Modulus Operator',
                desc: 'Write a function that takes two integers and returns the remainder of a divided by b.',
                inputExample: 'a = 17, b = 5', outputExample: '2',
                constraints: ['-10^6 <= a, b <= 10^6'],
                templates: { java: 'public static int remainder(int a, int b) {\n    return a % b;\n}\n' },
                testCases: [
                  { input: 'a = 17, b = 5', expected: '2' },
                  { input: 'a = 10, b = 2', expected: '0' },
                  { input: 'a = 7, b = 3', expected: '1' }
                ],
                verifyKeyword: (code) => code.includes('%')
              },
              {
                id: 'java-vars-vars-09', title: 'String Concatenation',
                desc: 'Write a function that takes two strings and returns their concatenation with a space between them.',
                inputExample: 'first = "Hello", last = "World"', outputExample: '"Hello World"',
                constraints: ['Strings contain only letters.'],
                templates: { java: 'public static String concat(String first, String last) {\n    return first + " " + last;\n}\n' },
                testCases: [
                  { input: 'first = "Hello", last = "World"', expected: '"Hello World"' },
                  { input: 'first = "Foo", last = "Bar"', expected: '"Foo Bar"' },
                  { input: 'first = "", last = "Test"', expected: '" Test"' }
                ],
                verifyKeyword: (code) => code.includes('+')
              },
              {
                id: 'java-vars-vars-10', title: 'Variable Scope Demo',
                desc: 'Write a function that declares local variables in a block and returns the final value.',
                inputExample: 'No input', outputExample: '20',
                constraints: ['No parameters.'],
                templates: { java: 'public static int scopeDemo() {\n    int x = 10;\n    x = x + 10;\n    return x;\n}\n' },
                testCases: [
                  { input: '', expected: '20' }
                ],
                verifyKeyword: (code) => code.includes('return')
              }
            ]
          },
          {
            id: 'java-data-types',
            title: 'Primitive Types',
            order: 2,
            questions: [
              {
                id: 'java-vars-types-01', title: 'Type Conversion',
                desc: 'Write a function that converts a double to an int by truncating the decimal part.',
                inputExample: 'val = 9.99', outputExample: '9',
                constraints: ['-10^6 <= val <= 10^6'],
                templates: { java: 'public static int toInt(double val) {\n    return (int) val;\n}\n' },
                testCases: [
                  { input: 'val = 9.99', expected: '9' },
                  { input: 'val = 3.14', expected: '3' },
                  { input: 'val = -2.7', expected: '-2' }
                ],
                verifyKeyword: (code) => code.includes('(int)')
              },
              {
                id: 'java-vars-types-02', title: 'Widening Casting',
                desc: 'Write a function that takes an int and returns it as a double.',
                inputExample: 'val = 42', outputExample: '42.0',
                constraints: ['-10^6 <= val <= 10^6'],
                templates: { java: 'public static double toDouble(int val) {\n    return (double) val;\n}\n' },
                testCases: [
                  { input: 'val = 42', expected: '42.0' },
                  { input: 'val = 0', expected: '0.0' },
                  { input: 'val = -10', expected: '-10.0' }
                ],
                verifyKeyword: (code) => code.includes('double')
              },
              {
                id: 'java-vars-types-03', title: 'String to Integer',
                desc: 'Write a function that converts a numeric string to an integer.',
                inputExample: 's = "123"', outputExample: '123',
                constraints: ['-10^5 <= value <= 10^5'],
                templates: { java: 'public static int strToInt(String s) {\n    return Integer.parseInt(s);\n}\n' },
                testCases: [
                  { input: 's = "123"', expected: '123' },
                  { input: 's = "0"', expected: '0' },
                  { input: 's = "-50"', expected: '-50' }
                ],
                verifyKeyword: (code) => code.includes('parseInt')
              },
              {
                id: 'java-vars-types-04', title: 'Float Precision',
                desc: 'Write a function that takes a float and returns it rounded to the nearest integer.',
                inputExample: 'val = 4.6', outputExample: '5',
                constraints: ['-10^6 <= val <= 10^6'],
                templates: { java: 'public static int roundToInt(float val) {\n    return Math.round(val);\n}\n' },
                testCases: [
                  { input: 'val = 4.6', expected: '5' },
                  { input: 'val = 4.4', expected: '4' },
                  { input: 'val = -1.5', expected: '-1' }
                ],
                verifyKeyword: (code) => code.includes('round')
              },
              {
                id: 'java-vars-types-05', title: 'Char to String',
                desc: 'Write a function that takes a character and returns it as a string.',
                inputExample: 'ch = "Z"', outputExample: '"Z"',
                constraints: ['Input is a single character.'],
                templates: { java: 'public static String charToStr(char ch) {\n    return String.valueOf(ch);\n}\n' },
                testCases: [
                  { input: 'ch = "Z"', expected: '"Z"' },
                  { input: 'ch = "A"', expected: '"A"' },
                  { input: 'ch = "9"', expected: '"9"' }
                ],
                verifyKeyword: (code) => code.includes('String.valueOf')
              },
              {
                id: 'java-vars-types-06', title: 'Boolean from Int',
                desc: 'Write a function that takes an integer and returns true if non-zero, false if zero.',
                inputExample: 'val = 1', outputExample: 'true',
                constraints: ['-10^6 <= val <= 10^6'],
                templates: { java: 'public static boolean toBool(int val) {\n    return val != 0;\n}\n' },
                testCases: [
                  { input: 'val = 1', expected: 'true' },
                  { input: 'val = 0', expected: 'false' },
                  { input: 'val = -5', expected: 'true' }
                ],
                verifyKeyword: (code) => code.includes('!=')
              },
              {
                id: 'java-vars-types-07', title: 'Long Integer Overflow',
                desc: 'Write a function that takes two large integers and returns their sum using long arithmetic.',
                inputExample: 'a = 2000000000, b = 2000000000', outputExample: '4000000000',
                constraints: ['-10^9 <= a, b <= 10^9'],
                templates: { java: 'public static long safeAdd(int a, int b) {\n    return (long) a + b;\n}\n' },
                testCases: [
                  { input: 'a = 2000000000, b = 2000000000', expected: '4000000000' },
                  { input: 'a = 1000000000, b = 1000000000', expected: '2000000000' },
                  { input: 'a = -1000000000, b = -1000000000', expected: '-2000000000' }
                ],
                verifyKeyword: (code) => code.includes('long')
              },
              {
                id: 'java-vars-types-08', title: 'Short Circuit AND',
                desc: 'Write a function that takes two boolean values and returns their logical AND using short-circuit evaluation.',
                inputExample: 'a = true, b = false', outputExample: 'false',
                constraints: ['Inputs are booleans.'],
                templates: { java: 'public static boolean logicalAnd(boolean a, boolean b) {\n    return a && b;\n}\n' },
                testCases: [
                  { input: 'a = true, b = false', expected: 'false' },
                  { input: 'a = true, b = true', expected: 'true' },
                  { input: 'a = false, b = true', expected: 'false' }
                ],
                verifyKeyword: (code) => code.includes('&&')
              },
              {
                id: 'java-vars-types-09', title: 'Narrowing Casting Risk',
                desc: 'Write a function that takes a double and safely casts it to int, handling overflow.',
                inputExample: 'val = 3.14e9', outputExample: '2147483647',
                constraints: ['double value can be any finite value.'],
                templates: { java: 'public static int safeNarrow(double val) {\n    if (val > Integer.MAX_VALUE) return Integer.MAX_VALUE;\n    if (val < Integer.MIN_VALUE) return Integer.MIN_VALUE;\n    return (int) val;\n}\n' },
                testCases: [
                  { input: 'val = 3.14e9', expected: '2147483647' },
                  { input: 'val = 100.5', expected: '100' },
                  { input: 'val = -3.14e9', expected: '-2147483648' }
                ],
                verifyKeyword: (code) => code.includes('MAX_VALUE')
              },
              {
                id: 'java-vars-types-10', title: 'Auto-boxing Demo',
                desc: 'Write a function that takes an int primitive, boxes it to an Integer object, doubles it, and returns the unboxed int.',
                inputExample: 'val = 7', outputExample: '14',
                constraints: ['-10^6 <= val <= 10^6'],
                templates: { java: 'public static int boxDemo(int val) {\n    Integer boxed = Integer.valueOf(val);\n    return boxed * 2;\n}\n' },
                testCases: [
                  { input: 'val = 7', expected: '14' },
                  { input: 'val = 0', expected: '0' },
                  { input: 'val = -3', expected: '-6' }
                ],
                verifyKeyword: (code) => code.includes('Integer')
              }
            ]
          }
        ]
      },
      {
        id: 'java-data-types-topic',
        title: 'Data Types Deep Dive',
        order: 2,
        modules: [
          {
            id: 'java-floating-point',
            title: 'Floating Point & Precision',
            order: 1,
            questions: [
              {
                id: 'java-vars-float-01', title: 'Float vs Double Precision',
                desc: 'Write a function that demonstrates the precision difference between float (7 digits) and double (15 digits).',
                inputExample: 'val = 1.0/3.0', outputExample: '3.3333333 vs 3.3333333333333335',
                constraints: ['Use both float and double.'],
                templates: { java: 'public static String precisionDemo() {\n    float f = 1.0f / 3.0f;\n    double d = 1.0 / 3.0;\n    return f + " vs " + d;\n}\n' },
                testCases: [
                  { input: '', expected: '"3.3333333 vs 3.3333333333333335"' },
                ],
                verifyKeyword: (code) => code.includes('float') && code.includes('double')
              },
              {
                id: 'java-vars-float-02', title: 'Rounding Modes',
                desc: 'Write a function that rounds a double to the nearest integer using Math.round().',
                inputExample: 'val = 2.5', outputExample: '3',
                constraints: ['Use Math.round()'],
                templates: { java: 'public static long roundHalfUp(double val) {\n    return Math.round(val);\n}\n' },
                testCases: [
                  { input: 'val = 2.5', expected: '3' },
                  { input: 'val = 2.4', expected: '2' },
                  { input: 'val = -2.5', expected: '-2' }
                ],
                verifyKeyword: (code) => code.includes('Math.round')
              },
              {
                id: 'java-vars-float-03', title: 'Infinity Handling',
                desc: 'Write a function that checks if a double is infinite. Return "Infinity", "-Infinity", or "Finite".',
                inputExample: 'val = 1.0 / 0.0', outputExample: '"Infinity"',
                constraints: ['Use Double.isInfinite()'],
                templates: { java: 'public static String checkInfinity(double val) {\n    if (Double.isInfinite(val)) return val > 0 ? "Infinity" : "-Infinity";\n    return "Finite";\n}\n' },
                testCases: [
                  { input: 'val = 1.0 / 0.0', expected: '"Infinity"' },
                  { input: 'val = -1.0 / 0.0', expected: '"-Infinity"' },
                  { input: 'val = 42.0', expected: '"Finite"' }
                ],
                verifyKeyword: (code) => code.includes('isInfinite')
              },
              {
                id: 'java-vars-float-04', title: 'NaN Detection',
                desc: 'Write a function that returns true if a value is NaN (Not a Number).',
                inputExample: 'val = 0.0 / 0.0', outputExample: 'true',
                constraints: ['Use Double.isNaN()'],
                templates: { java: 'public static boolean isNan(double val) {\n    return Double.isNaN(val);\n}\n' },
                testCases: [
                  { input: 'val = 0.0 / 0.0', expected: 'true' },
                  { input: 'val = 42.0', expected: 'false' },
                  { input: 'val = Math.sqrt(-1)', expected: 'true' }
                ],
                verifyKeyword: (code) => code.includes('isNaN')
              },
              {
                id: 'java-vars-float-05', title: 'BigDecimal for Precision',
                desc: 'Write a function that adds two doubles using BigDecimal with 2 decimal places to avoid floating point errors.',
                inputExample: 'a = 0.1, b = 0.2', outputExample: '0.30',
                constraints: ['Use BigDecimal.'],
                templates: { java: 'public static BigDecimal preciseAdd(double a, double b) {\n    BigDecimal bd1 = BigDecimal.valueOf(a);\n    BigDecimal bd2 = BigDecimal.valueOf(b);\n    return bd1.add(bd2).setScale(2, RoundingMode.HALF_UP);\n}\n' },
                testCases: [
                  { input: 'a = 0.1, b = 0.2', expected: '0.30' },
                  { input: 'a = 0.7, b = 0.1', expected: '0.80' },
                  { input: 'a = 1.05, b = 2.95', expected: '4.00' }
                ],
                verifyKeyword: (code) => code.includes('BigDecimal')
              },
              {
                id: 'java-vars-float-06', title: 'Scientific Notation',
                desc: 'Write a function that formats a double in scientific notation with 2 decimal places.',
                inputExample: 'val = 12345.6789', outputExample: '"1.23E4"',
                constraints: ['Use String.format()'],
                templates: { java: 'public static String toScientific(double val) {\n    return String.format("%.2E", val);\n}\n' },
                testCases: [
                  { input: 'val = 12345.6789', expected: '"1.23E4"' },
                  { input: 'val = 0.00123', expected: '"1.23E-3"' },
                  { input: 'val = 42.0', expected: '"4.20E1"' }
                ],
                verifyKeyword: (code) => code.includes('format') || code.includes('printf')
              },
              {
                id: 'java-vars-float-07', title: 'Min/Max Values',
                desc: 'Write a function that returns the minimum and maximum values of a double array as a string.',
                inputExample: 'arr = [3.5, 1.2, 7.8, 0.5]', outputExample: '"Min: 0.5, Max: 7.8"',
                constraints: ['1 <= arr.length <= 100'],
                templates: { java: 'public static String minMax(double[] arr) {\n    double min = Double.MAX_VALUE, max = Double.MIN_VALUE;\n    for (double d : arr) {\n        if (d < min) min = d;\n        if (d > max) max = d;\n    }\n    return "Min: " + min + ", Max: " + max;\n}\n' },
                testCases: [
                  { input: 'arr = [3.5, 1.2, 7.8, 0.5]', expected: '"Min: 0.5, Max: 7.8"' },
                  { input: 'arr = [1.0, 1.0, 1.0]', expected: '"Min: 1.0, Max: 1.0"' },
                  { input: 'arr = [-5.0, 0.0, 5.0]', expected: '"Min: -5.0, Max: 5.0"' }
                ],
                verifyKeyword: (code) => code.includes('Double.')
              },
              {
                id: 'java-vars-float-08', title: 'Degrees to Radians',
                desc: 'Write a function that converts degrees to radians using Math.toRadians().',
                inputExample: 'degrees = 180', outputExample: '3.141592653589793',
                constraints: ['-360 <= degrees <= 360'],
                templates: { java: 'public static double toRadians(double degrees) {\n    return Math.toRadians(degrees);\n}\n' },
                testCases: [
                  { input: 'degrees = 180', expected: '3.141592653589793' },
                  { input: 'degrees = 90', expected: '1.5707963267948966' },
                  { input: 'degrees = 0', expected: '0.0' }
                ],
                verifyKeyword: (code) => code.includes('Math.toRadians')
              },
              {
                id: 'java-vars-float-09', title: 'Trigonometric Functions',
                desc: 'Write a function that returns sin, cos, and tan of an angle in degrees.',
                inputExample: 'degrees = 45', outputExample: '"sin=0.707, cos=0.707, tan=1.000"',
                constraints: ['0 <= degrees <= 360'],
                templates: { java: 'public static String trigFunctions(double degrees) {\n    double rad = Math.toRadians(degrees);\n    return String.format("sin=%.3f, cos=%.3f, tan=%.3f", Math.sin(rad), Math.cos(rad), Math.tan(rad));\n}\n' },
                testCases: [
                  { input: 'degrees = 45', expected: '"sin=0.707, cos=0.707, tan=1.000"' },
                  { input: 'degrees = 0', expected: '"sin=0.000, cos=1.000, tan=0.000"' },
                  { input: 'degrees = 90', expected: '"sin=1.000, cos=0.000, tan=Infinity"' }
                ],
                verifyKeyword: (code) => code.includes('Math.sin')
              },
              {
                id: 'java-vars-float-10', title: 'Logarithmic Functions',
                desc: 'Write a function that returns the natural log and log base 10 of a number.',
                inputExample: 'val = 100', outputExample: '"ln=4.605, log10=2.000"',
                constraints: ['val > 0'],
                templates: { java: 'public static String logFunctions(double val) {\n    return String.format("ln=%.3f, log10=%.3f", Math.log(val), Math.log10(val));\n}\n' },
                testCases: [
                  { input: 'val = 100', expected: '"ln=4.605, log10=2.000"' },
                  { input: 'val = 1', expected: '"ln=0.000, log10=0.000"' },
                  { input: 'val = 10', expected: '"ln=2.303, log10=1.000"' }
                ],
                verifyKeyword: (code) => code.includes('Math.log')
              }
            ]
          },
          {
            id: 'java-strings',
            title: 'String Methods',
            order: 2,
            questions: [
              {
                id: 'java-vars-str-01', title: 'String Length',
                desc: 'Write a function that returns the length of a string.',
                inputExample: 's = "Hello"', outputExample: '5',
                constraints: ['0 <= len(s) <= 1000'],
                templates: { java: 'public static int strLength(String s) {\n    return s.length();\n}\n' },
                testCases: [
                  { input: 's = "Hello"', expected: '5' },
                  { input: 's = ""', expected: '0' },
                  { input: 's = "Java"', expected: '4' }
                ],
                verifyKeyword: (code) => code.includes('length()')
              },
              {
                id: 'java-vars-str-02', title: 'Character at Index',
                desc: 'Write a function that returns the character at a given index in a string.',
                inputExample: 's = "Hello", index = 1', outputExample: '"e"',
                constraints: ['0 <= index < len(s)'],
                templates: { java: 'public static char charAtIndex(String s, int index) {\n    return s.charAt(index);\n}\n' },
                testCases: [
                  { input: 's = "Hello", index = 1', expected: '"e"' },
                  { input: 's = "World", index = 0', expected: '"W"' },
                  { input: 's = "Java", index = 3', expected: '"a"' }
                ],
                verifyKeyword: (code) => code.includes('charAt')
              },
              {
                id: 'java-vars-str-03', title: 'Substring Extraction',
                desc: 'Write a function that extracts a substring from index start to end.',
                inputExample: 's = "Hello World", start = 0, end = 5', outputExample: '"Hello"',
                constraints: ['0 <= start < end <= len(s)'],
                templates: { java: 'public static String substring(String s, int start, int end) {\n    return s.substring(start, end);\n}\n' },
                testCases: [
                  { input: 's = "Hello World", start = 0, end = 5', expected: '"Hello"' },
                  { input: 's = "Hello World", start = 6, end = 11', expected: '"World"' },
                  { input: 's = "Java", start = 1, end = 3', expected: '"av"' }
                ],
                verifyKeyword: (code) => code.includes('substring')
              },
              {
                id: 'java-vars-str-04', title: 'String Comparison',
                desc: 'Write a function that compares two strings and returns true if they are equal.',
                inputExample: 'a = "Hello", b = "Hello"', outputExample: 'true',
                constraints: ['Use .equals() not =='],
                templates: { java: 'public static boolean areEqual(String a, String b) {\n    return a.equals(b);\n}\n' },
                testCases: [
                  { input: 'a = "Hello", b = "Hello"', expected: 'true' },
                  { input: 'a = "Hello", b = "World"', expected: 'false' },
                  { input: 'a = "Java", b = "java"', expected: 'false' }
                ],
                verifyKeyword: (code) => code.includes('.equals')
              },
              {
                id: 'java-vars-str-05', title: 'Case Conversion',
                desc: 'Write a function that converts a string to uppercase.',
                inputExample: 's = "Hello World"', outputExample: '"HELLO WORLD"',
                constraints: ['Use toUpperCase()'],
                templates: { java: 'public static String toUpper(String s) {\n    return s.toUpperCase();\n}\n' },
                testCases: [
                  { input: 's = "Hello World"', expected: '"HELLO WORLD"' },
                  { input: 's = "java"', expected: '"JAVA"' },
                  { input: 's = ""', expected: '""' }
                ],
                verifyKeyword: (code) => code.includes('toUpperCase')
              },
              {
                id: 'java-vars-str-06', title: 'String Trimming',
                desc: 'Write a function that removes leading and trailing whitespace from a string.',
                inputExample: 's = "  Hello  "', outputExample: '"Hello"',
                constraints: ['Use trim()'],
                templates: { java: 'public static String trimSpaces(String s) {\n    return s.trim();\n}\n' },
                testCases: [
                  { input: 's = "  Hello  "', expected: '"Hello"' },
                  { input: 's = "NoSpaces"', expected: '"NoSpaces"' },
                  { input: 's = "   "', expected: '""' }
                ],
                verifyKeyword: (code) => code.includes('trim')
              },
              {
                id: 'java-vars-str-07', title: 'String Replacement',
                desc: 'Write a function that replaces all occurrences of a character with another in a string.',
                inputExample: 's = "Hello", old = "l", new = "x"', outputExample: '"Hexxo"',
                constraints: ['Use replace()'],
                templates: { java: 'public static String replaceChar(String s, char old, char newChar) {\n    return s.replace(old, newChar);\n}\n' },
                testCases: [
                  { input: 's = "Hello", old = "l", new = "x"', expected: '"Hexxo"' },
                  { input: 's = "banana", old = "a", new = "o"', expected: '"bonono"' },
                  { input: 's = "Java", old = "J", new = "C"', expected: '"Cava"' }
                ],
                verifyKeyword: (code) => code.includes('replace')
              },
              {
                id: 'java-vars-str-08', title: 'String Splitting',
                desc: 'Write a function that splits a string by a delimiter and returns the number of parts.',
                inputExample: 's = "a,b,c", delimiter = ","', outputExample: '3',
                constraints: ['Use split()'],
                templates: { java: 'public static int countParts(String s, String delimiter) {\n    return s.split(delimiter).length;\n}\n' },
                testCases: [
                  { input: 's = "a,b,c", delimiter = ","', expected: '3' },
                  { input: 's = "one", delimiter = ","', expected: '1' },
                  { input: 's = "1-2-3-4", delimiter = "-"', expected: '4' }
                ],
                verifyKeyword: (code) => code.includes('split')
              },
              {
                id: 'java-vars-str-09', title: 'String Builder',
                desc: 'Write a function that concatenates an array of strings using StringBuilder.',
                inputExample: 'words = ["Hello", " ", "World"]', outputExample: '"Hello World"',
                constraints: ['Use StringBuilder for efficiency'],
                templates: { java: 'public static String buildString(String[] words) {\n    StringBuilder sb = new StringBuilder();\n    for (String w : words) sb.append(w);\n    return sb.toString();\n}\n' },
                testCases: [
                  { input: 'words = ["Hello", " ", "World"]', expected: '"Hello World"' },
                  { input: 'words = ["a", "b", "c"]', expected: '"abc"' },
                  { input: 'words = [""]', expected: '""' }
                ],
                verifyKeyword: (code) => code.includes('StringBuilder')
              },
              {
                id: 'java-vars-str-10', title: 'Palindrome Check',
                desc: 'Write a function that checks if a string is a palindrome. Ignore case and non-alphanumeric characters.',
                inputExample: 's = "A man, a plan, a canal: Panama"', outputExample: 'true',
                constraints: ['1 <= len(s) <= 1000'],
                templates: { java: 'public static boolean isPalindrome(String s) {\n    String cleaned = s.replaceAll("[^a-zA-Z0-9]", "").toLowerCase();\n    return cleaned.equals(new StringBuilder(cleaned).reverse().toString());\n}\n' },
                testCases: [
                  { input: 's = "racecar"', expected: 'true' },
                  { input: 's = "hello"', expected: 'false' },
                  { input: 's = "A man, a plan, a canal: Panama"', expected: 'true' }
                ],
                verifyKeyword: (code) => code.includes('reverse')
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'java-control-concepts',
    title: 'Control Flow',
    icon: '\uD83D\uDD00',
    description: 'Learn conditional statements, decision-making with if-else, and looping constructs in Java.',
    order: 2,
    topics: [
      {
        id: 'java-control-topic',
        title: 'Control Flow',
        order: 1,
        modules: [
          {
            id: 'java-ifelse',
            title: 'If-Else',
            order: 1,
            questions: [
              {
                id: 'java-flow-if-01', title: 'Grade Calculator',
                desc: 'Write a function that returns the grade based on marks: A (>=90), B (>=75), C (>=60), D (>=45), F (<45).',
                inputExample: 'marks = 85', outputExample: '"B"',
                constraints: ['0 <= marks <= 100'],
                templates: { java: 'public static String getGrade(int marks) {\n    if (marks >= 90) return "A";\n    if (marks >= 75) return "B";\n    if (marks >= 60) return "C";\n    if (marks >= 45) return "D";\n    return "F";\n}\n' },
                testCases: [
                  { input: 'marks = 85', expected: '"B"' },
                  { input: 'marks = 95', expected: '"A"' },
                  { input: 'marks = 30', expected: '"F"' }
                ],
                verifyKeyword: (code) => code.includes('if')
              },
              {
                id: 'java-flow-if-02', title: 'Even or Odd',
                desc: 'Write a function that returns "Even" if a number is even and "Odd" if it is odd.',
                inputExample: 'n = 7', outputExample: '"Odd"',
                constraints: ['-10^9 <= n <= 10^9'],
                templates: { java: 'public static String evenOrOdd(int n) {\n    return n % 2 == 0 ? "Even" : "Odd";\n}\n' },
                testCases: [
                  { input: 'n = 7', expected: '"Odd"' },
                  { input: 'n = 8', expected: '"Even"' },
                  { input: 'n = 0', expected: '"Even"' }
                ],
                verifyKeyword: (code) => code.includes('%')
              },
              {
                id: 'java-flow-if-03', title: 'Largest of Three',
                desc: 'Write a function that takes three numbers and returns the largest one.',
                inputExample: 'a = 3, b = 7, c = 5', outputExample: '7',
                constraints: ['-10^9 <= a, b, c <= 10^9'],
                templates: { java: 'public static int largestOfThree(int a, int b, int c) {\n    return Math.max(a, Math.max(b, c));\n}\n' },
                testCases: [
                  { input: 'a = 3, b = 7, c = 5', expected: '7' },
                  { input: 'a = 10, b = 10, c = 10', expected: '10' },
                  { input: 'a = -1, b = -5, c = -3', expected: '-1' }
                ],
                verifyKeyword: (code) => code.includes('max')
              },
              {
                id: 'java-flow-if-04', title: 'Vowel Check',
                desc: 'Write a function that returns true if a character is a vowel (a, e, i, o, u), case-insensitive.',
                inputExample: 'ch = "E"', outputExample: 'true',
                constraints: ['Input is a single letter.'],
                templates: { java: 'public static boolean isVowel(char ch) {\n    ch = Character.toLowerCase(ch);\n    return ch == "a" || ch == "e" || ch == "i" || ch == "o" || ch == "u";\n}\n' },
                testCases: [
                  { input: 'ch = "E"', expected: 'true' },
                  { input: 'ch = "Z"', expected: 'false' },
                  { input: 'ch = "i"', expected: 'true' }
                ],
                verifyKeyword: (code) => code.includes('toLowerCase')
              },
              {
                id: 'java-flow-if-05', title: 'Leap Year',
                desc: 'Write a function that returns true if a year is a leap year.',
                inputExample: 'year = 2024', outputExample: 'true',
                constraints: ['1000 <= year <= 9999'],
                templates: { java: 'public static boolean isLeapYear(int year) {\n    return (year % 400 == 0) || (year % 4 == 0 && year % 100 != 0);\n}\n' },
                testCases: [
                  { input: 'year = 2024', expected: 'true' },
                  { input: 'year = 1900', expected: 'false' },
                  { input: 'year = 2000', expected: 'true' }
                ],
                verifyKeyword: (code) => code.includes('%')
              },
              {
                id: 'java-flow-if-06', title: 'Positive or Negative',
                desc: 'Write a function that returns "Positive", "Negative", or "Zero".',
                inputExample: 'n = -5', outputExample: '"Negative"',
                constraints: ['-10^9 <= n <= 10^9'],
                templates: { java: 'public static String checkSign(int n) {\n    if (n > 0) return "Positive";\n    else if (n < 0) return "Negative";\n    return "Zero";\n}\n' },
                testCases: [
                  { input: 'n = -5', expected: '"Negative"' },
                  { input: 'n = 0', expected: '"Zero"' },
                  { input: 'n = 42', expected: '"Positive"' }
                ],
                verifyKeyword: (code) => code.includes('if')
              },
              {
                id: 'java-flow-if-07', title: 'Divisible by 3 and 5',
                desc: 'Write a function that returns true if a number is divisible by both 3 and 5.',
                inputExample: 'n = 15', outputExample: 'true',
                constraints: ['-10^9 <= n <= 10^9'],
                templates: { java: 'public static boolean isDivisibleBy3And5(int n) {\n    return n % 3 == 0 && n % 5 == 0;\n}\n' },
                testCases: [
                  { input: 'n = 15', expected: 'true' },
                  { input: 'n = 9', expected: 'false' },
                  { input: 'n = 0', expected: 'true' }
                ],
                verifyKeyword: (code) => code.includes('%')
              },
              {
                id: 'java-flow-if-08', title: 'Absolute Value',
                desc: 'Write a function that returns the absolute value of an integer without using Math.abs().',
                inputExample: 'n = -10', outputExample: '10',
                constraints: ['-10^9 <= n <= 10^9'],
                templates: { java: 'public static int absolute(int n) {\n    return n < 0 ? -n : n;\n}\n' },
                testCases: [
                  { input: 'n = -10', expected: '10' },
                  { input: 'n = 5', expected: '5' },
                  { input: 'n = 0', expected: '0' }
                ],
                verifyKeyword: (code) => code.includes('<')
              },
              {
                id: 'java-flow-if-09', title: 'Character Type',
                desc: 'Write a function that classifies a character: "Digit", "Letter", or "Special".',
                inputExample: 'ch = "#"', outputExample: '"Special"',
                constraints: ['Input is a single character.'],
                templates: { java: 'public static String charType(char ch) {\n    if (Character.isDigit(ch)) return "Digit";\n    if (Character.isLetter(ch)) return "Letter";\n    return "Special";\n}\n' },
                testCases: [
                  { input: 'ch = "#"', expected: '"Special"' },
                  { input: 'ch = "A"', expected: '"Letter"' },
                  { input: 'ch = "5"', expected: '"Digit"' }
                ],
                verifyKeyword: (code) => code.includes('isDigit')
              },
              {
                id: 'java-flow-if-10', title: 'Switch on String',
                desc: 'Write a function that takes a day name and returns "Weekday" or "Weekend" using a switch statement.',
                inputExample: 'day = "Saturday"', outputExample: '"Weekend"',
                constraints: ['Input is a valid day name.'],
                templates: { java: 'public static String dayType(String day) {\n    switch(day) {\n        case "Saturday": case "Sunday": return "Weekend";\n        default: return "Weekday";\n    }\n}\n' },
                testCases: [
                  { input: 'day = "Saturday"', expected: '"Weekend"' },
                  { input: 'day = "Monday"', expected: '"Weekday"' },
                  { input: 'day = "Sunday"', expected: '"Weekend"' }
                ],
                verifyKeyword: (code) => code.includes('switch')
              }
            ]
          },
          {
            id: 'java-loops',
            title: 'Loops',
            order: 2,
            questions: [
              {
                id: 'java-flow-loop-01', title: 'Sum of N Numbers',
                desc: 'Write a function that takes n and returns the sum from 1 to n.',
                inputExample: 'n = 5', outputExample: '15',
                constraints: ['1 <= n <= 10^6'],
                templates: { java: 'public static long sumToN(int n) {\n    return (long) n * (n + 1) / 2;\n}\n' },
                testCases: [
                  { input: 'n = 5', expected: '15' },
                  { input: 'n = 1', expected: '1' },
                  { input: 'n = 100', expected: '5050' }
                ],
                verifyKeyword: (code) => code.includes('n')
              },
              {
                id: 'java-flow-loop-02', title: 'Factorial',
                desc: 'Write a function that takes n and returns its factorial.',
                inputExample: 'n = 5', outputExample: '120',
                constraints: ['0 <= n <= 20'],
                templates: { java: 'public static long factorial(int n) {\n    long result = 1;\n    for (int i = 2; i <= n; i++) result *= i;\n    return result;\n}\n' },
                testCases: [
                  { input: 'n = 5', expected: '120' },
                  { input: 'n = 0', expected: '1' },
                  { input: 'n = 10', expected: '3628800' }
                ],
                verifyKeyword: (code) => code.includes('for')
              },
              {
                id: 'java-flow-loop-03', title: 'Fibonacci Sequence',
                desc: 'Write a function that takes n and returns the nth Fibonacci number.',
                inputExample: 'n = 6', outputExample: '8',
                constraints: ['0 <= n <= 30'],
                templates: { java: 'public static int fibonacci(int n) {\n    if (n <= 1) return n;\n    int a = 0, b = 1;\n    for (int i = 2; i <= n; i++) {\n        int temp = a + b;\n        a = b;\n        b = temp;\n    }\n    return b;\n}\n' },
                testCases: [
                  { input: 'n = 6', expected: '8' },
                  { input: 'n = 0', expected: '0' },
                  { input: 'n = 10', expected: '55' }
                ],
                verifyKeyword: (code) => code.includes('for')
              },
              {
                id: 'java-flow-loop-04', title: 'Count Digits',
                desc: 'Write a function that takes a positive integer and returns the number of digits.',
                inputExample: 'n = 12345', outputExample: '5',
                constraints: ['1 <= n <= 10^9'],
                templates: { java: 'public static int countDigits(int n) {\n    int count = 0;\n    while (n != 0) {\n        n /= 10;\n        count++;\n    }\n    return count;\n}\n' },
                testCases: [
                  { input: 'n = 12345', expected: '5' },
                  { input: 'n = 1', expected: '1' },
                  { input: 'n = 100000', expected: '6' }
                ],
                verifyKeyword: (code) => code.includes('while')
              },
              {
                id: 'java-flow-loop-05', title: 'Reverse Number',
                desc: 'Write a function that takes an integer and returns its reverse.',
                inputExample: 'n = -123', outputExample: '-321',
                constraints: ['-10^9 <= n <= 10^9'],
                templates: { java: 'public static int reverseNumber(int n) {\n    int rev = 0;\n    int abs = Math.abs(n);\n    while (abs > 0) {\n        rev = rev * 10 + abs % 10;\n        abs /= 10;\n    }\n    return n < 0 ? -rev : rev;\n}\n' },
                testCases: [
                  { input: 'n = -123', expected: '-321' },
                  { input: 'n = 120', expected: '21' },
                  { input: 'n = 5', expected: '5' }
                ],
                verifyKeyword: (code) => code.includes('while')
              },
              {
                id: 'java-flow-loop-06', title: 'Prime Check',
                desc: 'Write a function that returns true if a number is prime.',
                inputExample: 'n = 17', outputExample: 'true',
                constraints: ['1 <= n <= 10^6'],
                templates: { java: 'public static boolean isPrime(int n) {\n    if (n <= 1) return false;\n    for (int i = 2; i <= Math.sqrt(n); i++) {\n        if (n % i == 0) return false;\n    }\n    return true;\n}\n' },
                testCases: [
                  { input: 'n = 17', expected: 'true' },
                  { input: 'n = 1', expected: 'false' },
                  { input: 'n = 25', expected: 'false' }
                ],
                verifyKeyword: (code) => code.includes('for') && code.includes('sqrt')
              },
              {
                id: 'java-flow-loop-07', title: 'Armstrong Number',
                desc: 'Write a function that returns true if a number is an Armstrong number.',
                inputExample: 'n = 153', outputExample: 'true',
                constraints: ['1 <= n <= 10^6'],
                templates: { java: 'public static boolean isArmstrong(int n) {\n    String s = String.valueOf(n);\n    int power = s.length();\n    int sum = 0, temp = n;\n    while (temp > 0) {\n        int d = temp % 10;\n        sum += Math.pow(d, power);\n        temp /= 10;\n    }\n    return sum == n;\n}\n' },
                testCases: [
                  { input: 'n = 153', expected: 'true' },
                  { input: 'n = 123', expected: 'false' },
                  { input: 'n = 9474', expected: 'true' }
                ],
                verifyKeyword: (code) => code.includes('pow')
              },
              {
                id: 'java-flow-loop-08', title: 'GCD of Two Numbers',
                desc: 'Write a function that returns the GCD of two numbers using Euclid\'s algorithm.',
                inputExample: 'a = 48, b = 18', outputExample: '6',
                constraints: ['1 <= a, b <= 10^6'],
                templates: { java: 'public static int gcd(int a, int b) {\n    while (b != 0) {\n        int temp = b;\n        b = a % b;\n        a = temp;\n    }\n    return a;\n}\n' },
                testCases: [
                  { input: 'a = 48, b = 18', expected: '6' },
                  { input: 'a = 12, b = 8', expected: '4' },
                  { input: 'a = 17, b = 5', expected: '1' }
                ],
                verifyKeyword: (code) => code.includes('%')
              },
              {
                id: 'java-flow-loop-09', title: 'Perfect Number',
                desc: 'Write a function that returns true if n is a perfect number.',
                inputExample: 'n = 28', outputExample: 'true',
                constraints: ['1 <= n <= 10^5'],
                templates: { java: 'public static boolean isPerfect(int n) {\n    if (n <= 1) return false;\n    int sum = 1;\n    for (int i = 2; i <= Math.sqrt(n); i++) {\n        if (n % i == 0) {\n            sum += i;\n            if (i != n / i) sum += n / i;\n        }\n    }\n    return sum == n;\n}\n' },
                testCases: [
                  { input: 'n = 28', expected: 'true' },
                  { input: 'n = 6', expected: 'true' },
                  { input: 'n = 12', expected: 'false' }
                ],
                verifyKeyword: (code) => code.includes('sqrt')
              },
              {
                id: 'java-flow-loop-10', title: 'Palindrome Number',
                desc: 'Write a function that returns true if an integer is a palindrome.',
                inputExample: 'n = 121', outputExample: 'true',
                constraints: ['-10^9 <= n <= 10^9'],
                templates: { java: 'public static boolean isPalindrome(int n) {\n    int abs = Math.abs(n);\n    int rev = 0, temp = abs;\n    while (temp > 0) {\n        rev = rev * 10 + temp % 10;\n        temp /= 10;\n    }\n    return rev == abs;\n}\n' },
                testCases: [
                  { input: 'n = 121', expected: 'true' },
                  { input: 'n = -121', expected: 'true' },
                  { input: 'n = 123', expected: 'false' }
                ],
                verifyKeyword: (code) => code.includes('rev')
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'java-oop-concepts',
    title: 'OOP Basics',
    icon: '\uD83E\uDDE9',
    description: 'Understand object-oriented programming — classes, objects, inheritance, and polymorphism in Java.',
    order: 3,
    topics: [
      {
        id: 'java-oop-topic',
        title: 'OOP',
        order: 1,
        modules: [
          {
            id: 'java-class',
            title: 'Classes & Objects',
            order: 1,
            questions: [
              {
                id: 'java-oop-class-01', title: 'Rectangle Area',
                desc: 'Write a function that takes length and width and returns area.',
                inputExample: 'length = 5, width = 3', outputExample: '15',
                constraints: ['1 <= length, width <= 10^6'],
                templates: { java: 'public static int rectangleArea(int length, int width) {\n    return length * width;\n}\n' },
                testCases: [
                  { input: 'length = 5, width = 3', expected: '15' },
                  { input: 'length = 10, width = 10', expected: '100' },
                  { input: 'length = 1, width = 1', expected: '1' }
                ],
                verifyKeyword: (code) => code.includes('*')
              },
              {
                id: 'java-oop-class-02', title: 'Circle Circumference',
                desc: 'Write a function that takes radius and returns circumference.',
                inputExample: 'radius = 7', outputExample: '43.98226',
                constraints: ['1 <= radius <= 10^4'],
                templates: { java: 'public static double circumference(double radius) {\n    return 2 * Math.PI * radius;\n}\n' },
                testCases: [
                  { input: 'radius = 7', expected: '43.982297169427265' },
                  { input: 'radius = 1', expected: '6.283185307179586' },
                  { input: 'radius = 0', expected: '0.0' }
                ],
                verifyKeyword: (code) => code.includes('Math.PI')
              },
              {
                id: 'java-oop-class-03', title: 'Student Info',
                desc: 'Write a function that formats student name and grade as "name: grade".',
                inputExample: 'name = "Alice", grade = 90', outputExample: '"Alice: 90"',
                constraints: ['name length <= 50, 0 <= grade <= 100'],
                templates: { java: 'public static String studentInfo(String name, int grade) {\n    return name + ": " + grade;\n}\n' },
                testCases: [
                  { input: 'name = "Alice", grade = 90', expected: '"Alice: 90"' },
                  { input: 'name = "Bob", grade = 75', expected: '"Bob: 75"' },
                  { input: 'name = "", grade = 0', expected: '": 0"' }
                ],
                verifyKeyword: (code) => code.includes('return')
              },
              {
                id: 'java-oop-class-04', title: 'Counter Object',
                desc: 'Write a function that simulates a counter starting at 0, incrementing 3 times.',
                inputExample: 'No input', outputExample: '3',
                constraints: ['Use a loop'],
                templates: { java: 'public static int counter() {\n    int c = 0;\n    for (int i = 0; i < 3; i++) c++;\n    return c;\n}\n' },
                testCases: [
                  { input: '', expected: '3' }
                ],
                verifyKeyword: (code) => code.includes('for')
              },
              {
                id: 'java-oop-class-05', title: 'Bank Account Balance',
                desc: 'Write a function that applies deposit and withdrawal to a starting balance of 1000.',
                inputExample: 'deposit = 500, withdrawal = 200', outputExample: '1300',
                constraints: ['0 <= deposit, withdrawal <= 10^6'],
                templates: { java: 'public static int bankBalance(int deposit, int withdrawal) {\n    int balance = 1000 + deposit;\n    balance = Math.max(0, balance - withdrawal);\n    return balance;\n}\n' },
                testCases: [
                  { input: 'deposit = 500, withdrawal = 200', expected: '1300' },
                  { input: 'deposit = 0, withdrawal = 2000', expected: '0' },
                  { input: 'deposit = 100, withdrawal = 0', expected: '1100' }
                ],
                verifyKeyword: (code) => code.includes('max')
              },
              {
                id: 'java-oop-class-06', title: 'Getter Method Pattern',
                desc: 'Write a function that returns element at index from an array, or -1 if out of bounds.',
                inputExample: 'arr = [10, 20, 30], index = 1', outputExample: '20',
                constraints: ['0 <= index <= 5'],
                templates: { java: 'public static int getElement(int[] arr, int index) {\n    return index >= 0 && index < arr.length ? arr[index] : -1;\n}\n' },
                testCases: [
                  { input: 'arr = [10, 20, 30], index = 1', expected: '20' },
                  { input: 'arr = [10, 20, 30], index = 5', expected: '-1' },
                  { input: 'arr = [5], index = 0', expected: '5' }
                ],
                verifyKeyword: (code) => code.includes('[')
              },
              {
                id: 'java-oop-class-07', title: 'Constructor Pattern',
                desc: 'Write a function that formats x, y coordinates as "Point(x, y)".',
                inputExample: 'x = 3, y = 7', outputExample: '"Point(3, 7)"',
                constraints: ['-10^4 <= x, y <= 10^4'],
                templates: { java: 'public static String makePoint(int x, int y) {\n    return "Point(" + x + ", " + y + ")";\n}\n' },
                testCases: [
                  { input: 'x = 3, y = 7', expected: '"Point(3, 7)"' },
                  { input: 'x = 0, y = 0', expected: '"Point(0, 0)"' },
                  { input: 'x = -1, y = 5', expected: '"Point(-1, 5)"' }
                ],
                verifyKeyword: (code) => code.includes('Point')
              },
              {
                id: 'java-oop-class-08', title: 'Static Counter',
                desc: 'Write a function that takes n and returns the sum of 1 to n using a loop.',
                inputExample: 'n = 5', outputExample: '15',
                constraints: ['1 <= n <= 100'],
                templates: { java: 'public static int sumUpTo(int n) {\n    int total = 0;\n    for (int i = 1; i <= n; i++) total += i;\n    return total;\n}\n' },
                testCases: [
                  { input: 'n = 5', expected: '15' },
                  { input: 'n = 1', expected: '1' },
                  { input: 'n = 10', expected: '55' }
                ],
                verifyKeyword: (code) => code.includes('for')
              },
              {
                id: 'java-oop-class-09', title: 'Equals Method',
                desc: 'Write a function that compares two person strings "name-age" and returns true if equal.',
                inputExample: 'p1 = "Alice-25", p2 = "Alice-25"', outputExample: 'true',
                constraints: ['Strings are in "name-age" format.'],
                templates: { java: 'public static boolean equals(String p1, String p2) {\n    return p1.equals(p2);\n}\n' },
                testCases: [
                  { input: 'p1 = "Alice-25", p2 = "Alice-25"', expected: 'true' },
                  { input: 'p1 = "Bob-30", p2 = "Alice-25"', expected: 'false' },
                  { input: 'p1 = "Test-0", p2 = "Test-0"', expected: 'true' }
                ],
                verifyKeyword: (code) => code.includes('equals')
              },
              {
                id: 'java-oop-class-10', title: 'TO-DO List Item',
                desc: 'Write a function that formats a task as "[x] task" if done, "[ ] task" if not.',
                inputExample: 'task = "Buy milk", isDone = false', outputExample: '"[ ] Buy milk"',
                constraints: ['task length <= 100'],
                templates: { java: 'public static String todoItem(String task, boolean isDone) {\n    return isDone ? "[x] " + task : "[ ] " + task;\n}\n' },
                testCases: [
                  { input: 'task = "Buy milk", isDone = false', expected: '"[ ] Buy milk"' },
                  { input: 'task = "Pay bills", isDone = true', expected: '"[x] Pay bills"' },
                  { input: 'task = "", isDone = true', expected: '"[x] "' }
                ],
                verifyKeyword: (code) => code.includes('[x]')
              }
            ]
          },
          {
            id: 'java-inheritance',
            title: 'Inheritance',
            order: 2,
            questions: [
              {
                id: 'java-oop-inher-01', title: 'Base and Derived Area',
                desc: 'Write a function that returns area for "square" (side^2) or "circle" (pi * r^2).',
                inputExample: 'shape = "circle", dim = 5', outputExample: '78.5',
                constraints: ['shape is "square" or "circle"'],
                templates: { java: 'public static double shapeArea(String shape, double dim) {\n    if (shape.equals("square")) return dim * dim;\n    if (shape.equals("circle")) return Math.PI * dim * dim;\n    return -1;\n}\n' },
                testCases: [
                  { input: 'shape = "circle", dim = 5', expected: '78.53981633974483' },
                  { input: 'shape = "square", dim = 4', expected: '16.0' },
                  { input: 'shape = "circle", dim = 0', expected: '0.0' }
                ],
                verifyKeyword: (code) => code.includes('if')
              },
              {
                id: 'java-oop-inher-02', title: 'Method Override Pattern',
                desc: 'Write a function that gives managers a 20% bonus on salary.',
                inputExample: 'salary = 50000, role = "manager"', outputExample: '60000',
                constraints: ['0 <= salary <= 10^6'],
                templates: { java: 'public static int compensation(int salary, String role) {\n    if (role.equals("manager")) return (int)(salary * 1.2);\n    return salary;\n}\n' },
                testCases: [
                  { input: 'salary = 50000, role = "manager"', expected: '60000' },
                  { input: 'salary = 50000, role = "employee"', expected: '50000' },
                  { input: 'salary = 0, role = "manager"', expected: '0' }
                ],
                verifyKeyword: (code) => code.includes('manager')
              },
              {
                id: 'java-oop-inher-03', title: 'Super Constructor Call',
                desc: 'Write a function that concatenates brand and model as "brand: model".',
                inputExample: 'brand = "Toyota", model = "Camry"', outputExample: '"Toyota: Camry"',
                constraints: ['Strings are non-empty.'],
                templates: { java: 'public static String carInfo(String brand, String model) {\n    return brand + ": " + model;\n}\n' },
                testCases: [
                  { input: 'brand = "Toyota", model = "Camry"', expected: '"Toyota: Camry"' },
                  { input: 'brand = "Honda", model = "Civic"', expected: '"Honda: Civic"' },
                  { input: 'brand = "Ford", model = "Mustang"', expected: '"Ford: Mustang"' }
                ],
                verifyKeyword: (code) => code.includes(':')
              },
              {
                id: 'java-oop-inher-04', title: 'Polymorphism: Animal Sounds',
                desc: 'Write a function that returns animal sound: dog="Bark", cat="Meow", cow="Moo".',
                inputExample: 'animal = "dog"', outputExample: '"Bark"',
                constraints: ['animal is lowercase string.'],
                templates: { java: 'public static String animalSound(String animal) {\n    switch(animal) {\n        case "dog": return "Bark";\n        case "cat": return "Meow";\n        case "cow": return "Moo";\n        default: return "Unknown";\n    }\n}\n' },
                testCases: [
                  { input: 'animal = "dog"', expected: '"Bark"' },
                  { input: 'animal = "cat"', expected: '"Meow"' },
                  { input: 'animal = "lion"', expected: '"Unknown"' }
                ],
                verifyKeyword: (code) => code.includes('switch')
              },
              {
                id: 'java-oop-inher-05', title: 'Interface Implementation',
                desc: 'Write a function that applies payment fees: credit +2%, cash 0%, upi -1%.',
                inputExample: 'method = "credit", amount = 1000', outputExample: '1020',
                constraints: ['method is one of: credit, cash, upi'],
                templates: { java: 'public static int processPayment(String method, int amount) {\n    if (method.equals("credit")) return (int)(amount * 1.02);\n    if (method.equals("cash")) return amount;\n    if (method.equals("upi")) return (int)(amount * 0.99);\n    return amount;\n}\n' },
                testCases: [
                  { input: 'method = "credit", amount = 1000', expected: '1020' },
                  { input: 'method = "cash", amount = 1000', expected: '1000' },
                  { input: 'method = "upi", amount = 1000', expected: '990' }
                ],
                verifyKeyword: (code) => code.includes('credit')
              },
              {
                id: 'java-oop-inher-06', title: 'Abstract Class Simulation',
                desc: 'Write a function that returns wheels: car=4, bike=2.',
                inputExample: 'vehicle = "bike"', outputExample: '2',
                constraints: ['vehicle is "car" or "bike".'],
                templates: { java: 'public static int wheelCount(String vehicle) {\n    if (vehicle.equals("car")) return 4;\n    if (vehicle.equals("bike")) return 2;\n    return -1;\n}\n' },
                testCases: [
                  { input: 'vehicle = "bike"', expected: '2' },
                  { input: 'vehicle = "car"', expected: '4' },
                  { input: 'vehicle = "truck"', expected: '-1' }
                ],
                verifyKeyword: (code) => code.includes('car')
              },
              {
                id: 'java-oop-inher-07', title: 'Multi-level Inheritance',
                desc: 'Write a function that returns A for level 1, B for 2, C for 3.',
                inputExample: 'level = 2', outputExample: '"B"',
                constraints: ['1 <= level <= 3'],
                templates: { java: 'public static String inheritanceLevel(int level) {\n    if (level == 1) return "A";\n    if (level == 2) return "B";\n    if (level == 3) return "C";\n    return "Unknown";\n}\n' },
                testCases: [
                  { input: 'level = 2', expected: '"B"' },
                  { input: 'level = 1', expected: '"A"' },
                  { input: 'level = 3', expected: '"C"' }
                ],
                verifyKeyword: (code) => code.includes('return')
              },
              {
                id: 'java-oop-inher-08', title: 'Private Field via Getter/Setter',
                desc: 'Write a function that only allows withdrawal if balance >= amount.',
                inputExample: 'balance = 500, amount = 200', outputExample: '300',
                constraints: ['0 <= balance, amount <= 10^6'],
                templates: { java: 'public static int withdraw(int balance, int amount) {\n    return balance >= amount ? balance - amount : -1;\n}\n' },
                testCases: [
                  { input: 'balance = 500, amount = 200', expected: '300' },
                  { input: 'balance = 100, amount = 200', expected: '-1' },
                  { input: 'balance = 0, amount = 0', expected: '0' }
                ],
                verifyKeyword: (code) => code.includes('>=')
              },
              {
                id: 'java-oop-inher-09', title: 'toString Override',
                desc: 'Write a function that formats a book "title-author" into "Book{title=\'...\', author=\'...\'}".',
                inputExample: 'book = "1984-Orwell"', outputExample: '"Book{title=\'1984\', author=\'Orwell\'}"',
                constraints: ['String is in "title-author" format.'],
                templates: { java: 'public static String bookToString(String book) {\n    String[] parts = book.split("-");\n    return "Book{title=\'" + parts[0] + "\', author=\'" + parts[1] + "\'}";\n}\n' },
                testCases: [
                  { input: 'book = "1984-Orwell"', expected: '"Book{title=\'1984\', author=\'Orwell\'}"' },
                  { input: 'book = "Dune-Herbert"', expected: '"Book{title=\'Dune\', author=\'Herbert\'}"' },
                  { input: 'book = "test-author"', expected: '"Book{title=\'test\', author=\'author\'}"' }
                ],
                verifyKeyword: (code) => code.includes('split')
              },
              {
                id: 'java-oop-inher-10', title: 'Final Method Simulation',
                desc: 'Write a function that returns value unchanged if multiplier is 0, otherwise value * multiplier.',
                inputExample: 'value = 42, multiplier = 0', outputExample: '42',
                constraints: ['-10^6 <= value, multiplier <= 10^6'],
                templates: { java: 'public static int finalMultiply(int value, int multiplier) {\n    return multiplier == 0 ? value : value * multiplier;\n}\n' },
                testCases: [
                  { input: 'value = 42, multiplier = 0', expected: '42' },
                  { input: 'value = 5, multiplier = 3', expected: '15' },
                  { input: 'value = -10, multiplier = 2', expected: '-20' }
                ],
                verifyKeyword: (code) => code.includes('== 0')
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'java-exception-concepts',
    title: 'Exception Handling',
    icon: '\uD83D\uDEE1\uFE0F',
    description: 'Learn exception handling with try-catch blocks, custom exceptions, and the finally clause.',
    order: 4,
    topics: [
      {
        id: 'java-exception-topic',
        title: 'Exceptions',
        order: 1,
        modules: [
          {
            id: 'java-trycatch',
            title: 'Try-Catch',
            order: 1,
            questions: [
              {
                id: 'java-exc-try-01', title: 'Safe Division',
                desc: 'Write a function that divides two integers. Catch ArithmeticException and return -1.',
                inputExample: 'a = 10, b = 0', outputExample: '-1',
                constraints: ['-10^6 <= a, b <= 10^6'],
                templates: { java: 'public static int safeDivide(int a, int b) {\n    try {\n        return a / b;\n    } catch (ArithmeticException e) {\n        return -1;\n    }\n}\n' },
                testCases: [
                  { input: 'a = 10, b = 0', expected: '-1' },
                  { input: 'a = 10, b = 2', expected: '5' },
                  { input: 'a = 0, b = 5', expected: '0' }
                ],
                verifyKeyword: (code) => code.includes('try') && code.includes('catch')
              },
              {
                id: 'java-exc-try-02', title: 'Array Index Safe Get',
                desc: 'Write a function that returns element at index, or -1 if out of bounds.',
                inputExample: 'arr = [1, 2, 3], index = 5', outputExample: '-1',
                constraints: ['Use try-catch'],
                templates: { java: 'public static int safeGet(int[] arr, int index) {\n    try {\n        return arr[index];\n    } catch (ArrayIndexOutOfBoundsException e) {\n        return -1;\n    }\n}\n' },
                testCases: [
                  { input: 'arr = [1, 2, 3], index = 5', expected: '-1' },
                  { input: 'arr = [1, 2, 3], index = 1', expected: '2' },
                  { input: 'arr = [5], index = 0', expected: '5' }
                ],
                verifyKeyword: (code) => code.includes('catch')
              },
              {
                id: 'java-exc-try-03', title: 'Null Pointer Guard',
                desc: 'Write a function that returns string length, or 0 if null.',
                inputExample: 's = null', outputExample: '0',
                constraints: ['Use try-catch'],
                templates: { java: 'public static int safeLength(String s) {\n    try {\n        return s.length();\n    } catch (NullPointerException e) {\n        return 0;\n    }\n}\n' },
                testCases: [
                  { input: 's = null', expected: '0' },
                  { input: 's = "Hello"', expected: '5' },
                  { input: 's = ""', expected: '0' }
                ],
                verifyKeyword: (code) => code.includes('NullPointer')
              },
              {
                id: 'java-exc-try-04', title: 'Parse Integer Safely',
                desc: 'Write a function that parses a string to int, returning 0 on failure.',
                inputExample: 's = "abc"', outputExample: '0',
                constraints: ['Use try-catch'],
                templates: { java: 'public static int safeParse(String s) {\n    try {\n        return Integer.parseInt(s);\n    } catch (NumberFormatException e) {\n        return 0;\n    }\n}\n' },
                testCases: [
                  { input: 's = "abc"', expected: '0' },
                  { input: 's = "123"', expected: '123' },
                  { input: 's = "-50"', expected: '-50' }
                ],
                verifyKeyword: (code) => code.includes('parseInt')
              },
              {
                id: 'java-exc-try-05', title: 'Multiple Catch',
                desc: 'Write a function that sums two array elements, catching both index and null errors.',
                inputExample: 'arr = [10, 20, 30], i = 0, j = 2', outputExample: '40',
                constraints: ['Handle multiple exception types'],
                templates: { java: 'public static int sumTwoIndices(int[] arr, int i, int j) {\n    try {\n        return arr[i] + arr[j];\n    } catch (ArrayIndexOutOfBoundsException | NullPointerException e) {\n        return -1;\n    }\n}\n' },
                testCases: [
                  { input: 'arr = [10, 20, 30], i = 0, j = 2', expected: '40' },
                  { input: 'arr = [10], i = 0, j = 5', expected: '-1' },
                  { input: 'arr = null, i = 0, j = 0', expected: '-1' }
                ],
                verifyKeyword: (code) => code.includes('catch')
              },
              {
                id: 'java-exc-try-06', title: 'Finally Block',
                desc: 'Write a function that always closes a resource in the finally block.',
                inputExample: 'a = 10, b = 2', outputExample: '5',
                constraints: ['Use finally block'],
                templates: { java: 'public static int divideWithFinally(int a, int b) {\n    boolean resourceOpen = true;\n    try {\n        return a / b;\n    } catch (ArithmeticException e) {\n        return -1;\n    } finally {\n        resourceOpen = false;\n    }\n}\n' },
                testCases: [
                  { input: 'a = 10, b = 2', expected: '5' },
                  { input: 'a = 10, b = 0', expected: '-1' }
                ],
                verifyKeyword: (code) => code.includes('finally')
              },
              {
                id: 'java-exc-try-07', title: 'Nested Try-Catch',
                desc: 'Write a function that safely accesses a 2D array element with nested try-catch.',
                inputExample: 'arr = [[1, 2], [3, 4]], row = 1, col = 0', outputExample: '3',
                constraints: ['Use nested try-catch'],
                templates: { java: 'public static int nestedGet(int[][] arr, int row, int col) {\n    try {\n        int[] inner = arr[row];\n        try {\n            return inner[col];\n        } catch (ArrayIndexOutOfBoundsException e) {\n            return -1;\n        }\n    } catch (ArrayIndexOutOfBoundsException e) {\n        return -1;\n    }\n}\n' },
                testCases: [
                  { input: 'arr = [[1, 2], [3, 4]], row = 1, col = 0', expected: '3' },
                  { input: 'arr = [[1]], row = 5, col = 0', expected: '-1' },
                  { input: 'arr = [[1]], row = 0, col = 5', expected: '-1' }
                ],
                verifyKeyword: (code) => code.includes('try')
              },
              {
                id: 'java-exc-try-08', title: 'Checked Exception Simulation',
                desc: 'Write a function that throws and catches IllegalArgumentException for empty filenames.',
                inputExample: 'filename = "data.txt"', outputExample: '"File: data.txt"',
                constraints: ['Use throw and catch'],
                templates: { java: 'public static String openFile(String filename) {\n    try {\n        if (filename.isEmpty()) throw new IllegalArgumentException("Empty");\n        return "File: " + filename;\n    } catch (IllegalArgumentException e) {\n        return "Error: " + e.getMessage();\n    }\n}\n' },
                testCases: [
                  { input: 'filename = "data.txt"', expected: '"File: data.txt"' },
                  { input: 'filename = ""', expected: '"Error: Empty"' }
                ],
                verifyKeyword: (code) => code.includes('throw')
              },
              {
                id: 'java-exc-try-09', title: 'Exception Propagation',
                desc: 'Write a function that calls a helper that throws, catches at the top level.',
                inputExample: 'val = -1', outputExample: '"Error: Negative input"',
                constraints: ['Propagate exception up the call stack'],
                templates: { java: 'public static String topLevel(int val) {\n    try {\n        return "Result: " + helper(val);\n    } catch (IllegalArgumentException e) {\n        return "Error: " + e.getMessage();\n    }\n}\npublic static int helper(int val) {\n    if (val < 0) throw new IllegalArgumentException("Negative input");\n    return val * 2;\n}\n' },
                testCases: [
                  { input: 'val = -1', expected: '"Error: Negative input"' },
                  { input: 'val = 5', expected: '"Result: 10"' },
                  { input: 'val = 0', expected: '"Result: 0"' }
                ],
                verifyKeyword: (code) => code.includes('throw')
              },
              {
                id: 'java-exc-try-10', title: 'Try-with-Resources Pattern',
                desc: 'Write a function that uses try-with-resources to auto-close a resource.',
                inputExample: 'path = "/tmp/file.txt", content = "Hello"', outputExample: 'true',
                constraints: ['Use try-with-resources syntax'],
                templates: { java: 'public static boolean writeFile(String path, String content) {\n    try (java.io.FileWriter fw = new java.io.FileWriter(path)) {\n        fw.write(content);\n        return true;\n    } catch (java.io.IOException e) {\n        return false;\n    }\n}\n' },
                testCases: [
                  { input: 'path = "/tmp/test.txt", content = "Hello"', expected: 'true' },
                ],
                verifyKeyword: (code) => code.includes('try')
              }
            ]
          },
          {
            id: 'java-custom-exceptions',
            title: 'Custom Exceptions',
            order: 2,
            questions: [
              {
                id: 'java-exc-custom-01', title: 'Custom Exception Class',
                desc: 'Write a function that throws an IllegalArgumentException for invalid age (< 0 or > 150).',
                inputExample: 'age = -1', outputExample: '"Invalid age: -1"',
                constraints: ['Use custom exception logic'],
                templates: { java: 'public static String validateAge(int age) {\n    try {\n        if (age < 0 || age > 150) throw new IllegalArgumentException("Invalid age: " + age);\n        return "Age: " + age;\n    } catch (IllegalArgumentException e) {\n        return e.getMessage();\n    }\n}\n' },
                testCases: [
                  { input: 'age = -1', expected: '"Invalid age: -1"' },
                  { input: 'age = 25', expected: '"Age: 25"' },
                  { input: 'age = 200', expected: '"Invalid age: 200"' }
                ],
                verifyKeyword: (code) => code.includes('throw')
              },
              {
                id: 'java-exc-custom-02', title: 'Input Validation',
                desc: 'Write a function that validates a username: must be 3-20 chars, alphanumeric.',
                inputExample: 'username = "ab"', outputExample: '"Error: Too short"',
                constraints: ['Throw exception for invalid input'],
                templates: { java: 'public static String validateUsername(String username) {\n    try {\n        if (username.length() < 3) throw new IllegalArgumentException("Too short");\n        if (username.length() > 20) throw new IllegalArgumentException("Too long");\n        if (!username.matches("[a-zA-Z0-9]+")) throw new IllegalArgumentException("Invalid chars");\n        return "Valid: " + username;\n    } catch (IllegalArgumentException e) {\n        return "Error: " + e.getMessage();\n    }\n}\n' },
                testCases: [
                  { input: 'username = "ab"', expected: '"Error: Too short"' },
                  { input: 'username = "user123"', expected: '"Valid: user123"' },
                  { input: 'username = "user@name"', expected: '"Error: Invalid chars"' }
                ],
                verifyKeyword: (code) => code.includes('throw')
              },
              {
                id: 'java-exc-custom-03', title: 'Custom Exception with Fields',
                desc: 'Write a function that takes an account balance and withdrawal amount. Throw if insufficient funds.',
                inputExample: 'balance = 100, amount = 200', outputExample: '"Insufficient: short by 100"',
                constraints: ['Include details in exception message'],
                templates: { java: 'public static String withdraw(int balance, int amount) {\n    try {\n        if (amount > balance) throw new IllegalArgumentException("short by " + (amount - balance));\n        return "New balance: " + (balance - amount);\n    } catch (IllegalArgumentException e) {\n        return "Insufficient: " + e.getMessage();\n    }\n}\n' },
                testCases: [
                  { input: 'balance = 100, amount = 200', expected: '"Insufficient: short by 100"' },
                  { input: 'balance = 500, amount = 300', expected: '"New balance: 200"' },
                  { input: 'balance = 0, amount = 1', expected: '"Insufficient: short by 1"' }
                ],
                verifyKeyword: (code) => code.includes('throw')
              },
              {
                id: 'java-exc-custom-04', title: 'Chained Exceptions',
                desc: 'Write a function that wraps an exception with a more specific one.',
                inputExample: 'val = 0', outputExample: '"Wrapped: DivisionByZero"',
                constraints: ['Use exception chaining'],
                templates: { java: 'public static String divideWithWrap(int a, int b) {\n    try {\n        return "Result: " + (a / b);\n    } catch (ArithmeticException e) {\n        throw new RuntimeException("DivisionByZero", e);\n    }\n}\npublic static String safeDivide(int a, int b) {\n    try {\n        return divideWithWrap(a, b);\n    } catch (RuntimeException e) {\n        return "Wrapped: " + e.getMessage();\n    }\n}\n' },
                testCases: [
                  { input: 'a = 10, b = 0', expected: '"Wrapped: DivisionByZero"' },
                  { input: 'a = 10, b = 2', expected: '"Result: 5"' }
                ],
                verifyKeyword: (code) => code.includes('RuntimeException')
              },
              {
                id: 'java-exc-custom-05', title: 'Exception Hierarchy',
                desc: 'Write a function that catches specific exceptions before general ones.',
                inputExample: 'arr = [1, 2], index = 5', outputExample: '"Index out of bounds"',
                constraints: ['Catch specific before general'],
                templates: { java: 'public static String getAtIndex(int[] arr, int index) {\n    try {\n        return "Value: " + arr[index];\n    } catch (ArrayIndexOutOfBoundsException e) {\n        return "Index out of bounds";\n    } catch (Exception e) {\n        return "General error";\n    }\n}\n' },
                testCases: [
                  { input: 'arr = [1, 2], index = 5', expected: '"Index out of bounds"' },
                  { input: 'arr = [1, 2], index = 1', expected: '"Value: 2"' },
                  { input: 'arr = null, index = 0', expected: '"General error"' }
                ],
                verifyKeyword: (code) => code.includes('catch')
              },
              {
                id: 'java-exc-custom-06', title: 'Rethrowing Exception',
                desc: 'Write a function that logs an error and rethrows it after cleanup.',
                inputExample: 'val = -5', outputExample: '"Logged and rethrown: Negative"',
                constraints: ['Rethrow after catching'],
                templates: { java: 'public static String processWithLogging(int val) {\n    try {\n        if (val < 0) throw new IllegalArgumentException("Negative");\n        return "Processed: " + val;\n    } catch (IllegalArgumentException e) {\n        throw e;\n    }\n}\n' },
                testCases: [
                  { input: 'val = -5', expected: '"IllegalArgumentException: Negative"' },
                  { input: 'val = 10', expected: '"Processed: 10"' }
                ],
                verifyKeyword: (code) => code.includes('throw')
              },
              {
                id: 'java-exc-custom-07', title: 'Try-Catch in Loop',
                desc: 'Write a function that processes an array, catching exceptions per element and returning error count.',
                inputExample: 'arr = [1, 0, 3]', outputExample: '1',
                constraints: ['Catch inside loop'],
                templates: { java: 'public static int countErrors(int[] arr) {\n    int errors = 0;\n    for (int val : arr) {\n        try {\n            int result = 10 / val;\n        } catch (ArithmeticException e) {\n            errors++;\n        }\n    }\n    return errors;\n}\n' },
                testCases: [
                  { input: 'arr = [1, 0, 3]', expected: '1' },
                  { input: 'arr = [0, 0, 0]', expected: '3' },
                  { input: 'arr = [2, 4, 6]', expected: '0' }
                ],
                verifyKeyword: (code) => code.includes('for') && code.includes('catch')
              },
              {
                id: 'java-exc-custom-08', title: 'Custom Exception Messages',
                desc: 'Write a function that validates a password (min 8 chars, must have digit). Throw descriptive errors.',
                inputExample: 'password = "short"', outputExample: '"Too short: minimum 8 chars"',
                constraints: ['Use descriptive exception messages'],
                templates: { java: 'public static String validatePassword(String password) {\n    try {\n        if (password.length() < 8) throw new IllegalArgumentException("Too short: minimum 8 chars");\n        if (!password.matches(".*\\\\d.*")) throw new IllegalArgumentException("Must contain a digit");\n        return "Valid password";\n    } catch (IllegalArgumentException e) {\n        return e.getMessage();\n    }\n}\n' },
                testCases: [
                  { input: 'password = "short"', expected: '"Too short: minimum 8 chars"' },
                  { input: 'password = "nodigitshere"', expected: '"Must contain a digit"' },
                  { input: 'password = "valid1234"', expected: '"Valid password"' }
                ],
                verifyKeyword: (code) => code.includes('throw')
              },
              {
                id: 'java-exc-custom-09', title: 'Suppressed Exceptions',
                desc: 'Write a function that adds suppressed exceptions to a primary exception.',
                inputExample: 'primary = "Main error"', outputExample: '"Main error [Suppressed: Secondary, Tertiary]"',
                constraints: ['Use addSuppressed()'],
                templates: { java: 'public static String suppressedDemo() {\n    Exception primary = new Exception("Main error");\n    primary.addSuppressed(new Exception("Secondary"));\n    primary.addSuppressed(new Exception("Tertiary"));\n    return primary.getMessage() + " [Suppressed: " + primary.getSuppressed()[0].getMessage() + ", " + primary.getSuppressed()[1].getMessage() + "]";\n}\n' },
                testCases: [
                  { input: '', expected: '"Main error [Suppressed: Secondary, Tertiary]"' }
                ],
                verifyKeyword: (code) => code.includes('addSuppressed')
              },
              {
                id: 'java-exc-custom-10', title: 'Assertions for Debugging',
                desc: 'Write a function that uses Java assertions to validate input. Enable assertions with -ea flag.',
                inputExample: 'val = 5', outputExample: '25',
                constraints: ['Use assert keyword'],
                templates: { java: 'public static int squareWithAssert(int val) {\n    assert val >= 0 : "Negative input: " + val;\n    return val * val;\n}\n' },
                testCases: [
                  { input: 'val = 5', expected: '25' },
                  { input: 'val = 0', expected: '0' },
                  { input: 'val = -3', expected: '9' }
                ],
                verifyKeyword: (code) => code.includes('assert')
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'java-collections-concepts',
    title: 'Collections & Generics',
    icon: '\uD83D\uDCC2',
    description: 'Master Java Collections Framework — Lists, Sets, Maps, and generic type parameters.',
    order: 5,
    topics: [
      {
        id: 'java-collections-topic',
        title: 'Collections',
        order: 1,
        modules: [
          {
            id: 'java-collections-list',
            title: 'Lists & Sets',
            order: 1,
            questions: [
              {
                id: 'java-coll-list-01', title: 'ArrayList Basics',
                desc: 'Write a function that creates an ArrayList from an array and returns the list.',
                inputExample: 'arr = [1, 2, 3]', outputExample: '[1, 2, 3]',
                constraints: ['Use ArrayList'],
                templates: { java: 'public static List<Integer> arrayToList(int[] arr) {\n    List<Integer> list = new ArrayList<>();\n    for (int n : arr) list.add(n);\n    return list;\n}\n' },
                testCases: [
                  { input: 'arr = [1, 2, 3]', expected: '[1, 2, 3]' },
                  { input: 'arr = []', expected: '[]' },
                  { input: 'arr = [5]', expected: '[5]' }
                ],
                verifyKeyword: (code) => code.includes('ArrayList')
              },
              {
                id: 'java-coll-list-02', title: 'List Sorting',
                desc: 'Write a function that sorts a list of integers in ascending order.',
                inputExample: 'list = [3, 1, 4, 1, 5]', outputExample: '[1, 1, 3, 4, 5]',
                constraints: ['Use Collections.sort()'],
                templates: { java: 'public static List<Integer> sortList(List<Integer> list) {\n    Collections.sort(list);\n    return list;\n}\n' },
                testCases: [
                  { input: 'list = [3, 1, 4, 1, 5]', expected: '[1, 1, 3, 4, 5]' },
                  { input: 'list = [1]', expected: '[1]' },
                  { input: 'list = []', expected: '[]' }
                ],
                verifyKeyword: (code) => code.includes('Collections.sort')
              },
              {
                id: 'java-coll-list-03', title: 'Set Unique Elements',
                desc: 'Write a function that removes duplicates from an array using HashSet.',
                inputExample: 'arr = [1, 2, 2, 3, 3, 3]', outputExample: '[1, 2, 3]',
                constraints: ['Use HashSet'],
                templates: { java: 'public static Set<Integer> removeDuplicates(int[] arr) {\n    Set<Integer> set = new HashSet<>();\n    for (int n : arr) set.add(n);\n    return set;\n}\n' },
                testCases: [
                  { input: 'arr = [1, 2, 2, 3, 3, 3]', expected: '[1, 2, 3]' },
                  { input: 'arr = [1, 1, 1]', expected: '[1]' },
                  { input: 'arr = []', expected: '[]' }
                ],
                verifyKeyword: (code) => code.includes('HashSet')
              },
              {
                id: 'java-coll-list-04', title: 'List to Array',
                desc: 'Write a function that converts a List of strings to a String array.',
                inputExample: 'list = ["a", "b", "c"]', outputExample: '["a", "b", "c"]',
                constraints: ['Use toArray()'],
                templates: { java: 'public static String[] listToArray(List<String> list) {\n    return list.toArray(new String[0]);\n}\n' },
                testCases: [
                  { input: 'list = ["a", "b", "c"]', expected: '["a", "b", "c"]' },
                  { input: 'list = []', expected: '[]' }
                ],
                verifyKeyword: (code) => code.includes('toArray')
              },
              {
                id: 'java-coll-list-05', title: 'LinkedList Operations',
                desc: 'Write a function that adds elements to both ends of a LinkedList and returns the list.',
                inputExample: 'elements = [1, 2, 3]', outputExample: '[0, 1, 2, 3, 4]',
                constraints: ['Use LinkedList'],
                templates: { java: 'public static List<Integer> linkedListOps() {\n    LinkedList<Integer> list = new LinkedList<>();\n    list.addFirst(0);\n    list.add(1); list.add(2); list.add(3);\n    list.addLast(4);\n    return list;\n}\n' },
                testCases: [
                  { input: '', expected: '[0, 1, 2, 3, 4]' }
                ],
                verifyKeyword: (code) => code.includes('LinkedList')
              },
              {
                id: 'java-coll-list-06', title: 'Iterator Usage',
                desc: 'Write a function that sums all elements in a list using an Iterator.',
                inputExample: 'list = [1, 2, 3, 4, 5]', outputExample: '15',
                constraints: ['Use Iterator'],
                templates: { java: 'public static int sumWithIterator(List<Integer> list) {\n    int sum = 0;\n    Iterator<Integer> it = list.iterator();\n    while (it.hasNext()) sum += it.next();\n    return sum;\n}\n' },
                testCases: [
                  { input: 'list = [1, 2, 3, 4, 5]', expected: '15' },
                  { input: 'list = []', expected: '0' },
                  { input: 'list = [10]', expected: '10' }
                ],
                verifyKeyword: (code) => code.includes('Iterator')
              },
              {
                id: 'java-coll-list-07', title: 'List Sublist',
                desc: 'Write a function that returns a sublist from index start to end from a list.',
                inputExample: 'list = [1, 2, 3, 4, 5], start = 1, end = 4', outputExample: '[2, 3, 4]',
                constraints: ['Use subList()'],
                templates: { java: 'public static List<Integer> getSublist(List<Integer> list, int start, int end) {\n    return list.subList(start, end);\n}\n' },
                testCases: [
                  { input: 'list = [1, 2, 3, 4, 5], start = 1, end = 4', expected: '[2, 3, 4]' },
                  { input: 'list = [1, 2], start = 0, end = 2', expected: '[1, 2]' },
                  { input: 'list = [1, 2, 3], start = 0, end = 1', expected: '[1]' }
                ],
                verifyKeyword: (code) => code.includes('subList')
              },
              {
                id: 'java-coll-list-08', title: 'TreeSet Ordered',
                desc: 'Write a function that sorts unique elements using TreeSet.',
                inputExample: 'arr = [5, 1, 3, 1, 2]', outputExample: '[1, 2, 3, 5]',
                constraints: ['Use TreeSet'],
                templates: { java: 'public static Set<Integer> sortUnique(int[] arr) {\n    Set<Integer> set = new TreeSet<>();\n    for (int n : arr) set.add(n);\n    return set;\n}\n' },
                testCases: [
                  { input: 'arr = [5, 1, 3, 1, 2]', expected: '[1, 2, 3, 5]' },
                  { input: 'arr = [3, 3, 3]', expected: '[3]' },
                  { input: 'arr = []', expected: '[]' }
                ],
                verifyKeyword: (code) => code.includes('TreeSet')
              },
              {
                id: 'java-coll-list-09', title: 'List contains()',
                desc: 'Write a function that checks if a list contains a specific value.',
                inputExample: 'list = [1, 2, 3], val = 2', outputExample: 'true',
                constraints: ['Use contains()'],
                templates: { java: 'public static boolean containsValue(List<Integer> list, int val) {\n    return list.contains(val);\n}\n' },
                testCases: [
                  { input: 'list = [1, 2, 3], val = 2', expected: 'true' },
                  { input: 'list = [1, 2, 3], val = 5', expected: 'false' },
                  { input: 'list = [], val = 1', expected: 'false' }
                ],
                verifyKeyword: (code) => code.includes('contains')
              },
              {
                id: 'java-coll-list-10', title: 'Collections Frequency',
                desc: 'Write a function that counts occurrences of a value in a list.',
                inputExample: 'list = [1, 2, 2, 3, 2], val = 2', outputExample: '3',
                constraints: ['Use Collections.frequency()'],
                templates: { java: 'public static int countOccurrences(List<Integer> list, int val) {\n    return Collections.frequency(list, val);\n}\n' },
                testCases: [
                  { input: 'list = [1, 2, 2, 3, 2], val = 2', expected: '3' },
                  { input: 'list = [1, 1, 1], val = 1', expected: '3' },
                  { input: 'list = [], val = 5', expected: '0' }
                ],
                verifyKeyword: (code) => code.includes('frequency')
              }
            ]
          },
          {
            id: 'java-collections-map',
            title: 'Maps & Generics',
            order: 2,
            questions: [
              {
                id: 'java-coll-map-01', title: 'HashMap Basics',
                desc: 'Write a function that counts word frequency in a string array using HashMap.',
                inputExample: 'words = ["a", "b", "a"]', outputExample: '{a=2, b=1}',
                constraints: ['Use HashMap'],
                templates: { java: 'public static Map<String, Integer> wordCount(String[] words) {\n    Map<String, Integer> map = new HashMap<>();\n    for (String w : words) map.put(w, map.getOrDefault(w, 0) + 1);\n    return map;\n}\n' },
                testCases: [
                  { input: 'words = ["a", "b", "a"]', expected: '{a=2, b=1}' },
                  { input: 'words = ["x"]', expected: '{x=1}' },
                  { input: 'words = []', expected: '{}' }
                ],
                verifyKeyword: (code) => code.includes('HashMap')
              },
              {
                id: 'java-coll-map-02', title: 'Map getOrDefault',
                desc: 'Write a function that returns a value from a map, or a default if key is missing.',
                inputExample: 'map = {a=1, b=2}, key = "c", default = 0', outputExample: '0',
                constraints: ['Use getOrDefault()'],
                templates: { java: 'public static int getWithDefault(Map<String, Integer> map, String key, int defaultValue) {\n    return map.getOrDefault(key, defaultValue);\n}\n' },
                testCases: [
                  { input: 'map = {a=1, b=2}, key = "c", default = 0', expected: '0' },
                  { input: 'map = {a=1, b=2}, key = "a", default = 0', expected: '1' }
                ],
                verifyKeyword: (code) => code.includes('getOrDefault')
              },
              {
                id: 'java-coll-map-03', title: 'TreeMap Ordered',
                desc: 'Write a function that sorts map keys alphabetically using TreeMap.',
                inputExample: 'items = ["banana", "apple", "cherry"]', outputExample: '{apple=3, banana=4, cherry=5}',
                constraints: ['Use TreeMap'],
                templates: { java: 'public static Map<String, Integer> nameLengths(String[] items) {\n    Map<String, Integer> map = new TreeMap<>();\n    for (String s : items) map.put(s, s.length());\n    return map;\n}\n' },
                testCases: [
                  { input: 'items = ["banana", "apple", "cherry"]', expected: '{apple=5, banana=6, cherry=6}' },
                  { input: 'items = ["z", "a"]', expected: '{a=1, z=1}' }
                ],
                verifyKeyword: (code) => code.includes('TreeMap')
              },
              {
                id: 'java-coll-map-04', title: 'Map Iteration',
                desc: 'Write a function that sums all values in a map.',
                inputExample: 'map = {a=10, b=20, c=30}', outputExample: '60',
                constraints: ['Iterate over map entries'],
                templates: { java: 'public static int sumValues(Map<String, Integer> map) {\n    int sum = 0;\n    for (int val : map.values()) sum += val;\n    return sum;\n}\n' },
                testCases: [
                  { input: 'map = {a=10, b=20, c=30}', expected: '60' },
                  { input: 'map = {}', expected: '0' },
                  { input: 'map = {x=5}', expected: '5' }
                ],
                verifyKeyword: (code) => code.includes('values()')
              },
              {
                id: 'java-coll-map-05', title: 'Generic Method',
                desc: 'Write a generic method that swaps two elements in an array.',
                inputExample: 'arr = [1, 2, 3], i = 0, j = 2', outputExample: '[3, 2, 1]',
                constraints: ['Use generic type parameter <T>'],
                templates: { java: 'public static <T> T[] swap(T[] arr, int i, int j) {\n    T temp = arr[i];\n    arr[i] = arr[j];\n    arr[j] = temp;\n    return arr;\n}\n' },
                testCases: [
                  { input: 'arr = [1, 2, 3], i = 0, j = 2', expected: '[3, 2, 1]' },
                  { input: 'arr = ["a", "b"], i = 0, j = 1', expected: '["b", "a"]' }
                ],
                verifyKeyword: (code) => code.includes('<T>')
              },
              {
                id: 'java-coll-map-06', title: 'Wildcard Generics',
                desc: 'Write a function that sums a list of any Number subclass using wildcard generics.',
                inputExample: 'list = [1, 2.5, 3]', outputExample: '6.5',
                constraints: ['Use ? extends Number wildcard'],
                templates: { java: 'public static double sumNumbers(List<? extends Number> list) {\n    double sum = 0;\n    for (Number n : list) sum += n.doubleValue();\n    return sum;\n}\n' },
                testCases: [
                  { input: 'list = [1, 2.5, 3]', expected: '6.5' },
                  { input: 'list = [1, 2, 3]', expected: '6.0' },
                  { input: 'list = []', expected: '0.0' }
                ],
                verifyKeyword: (code) => code.includes('? extends')
              },
              {
                id: 'java-coll-map-07', title: 'Bounded Type Parameter',
                desc: 'Write a generic method that finds the maximum of two Comparable elements.',
                inputExample: 'a = 10, b = 20', outputExample: '20',
                constraints: ['Use <T extends Comparable<T>>'],
                templates: { java: 'public static <T extends Comparable<T>> T max(T a, T b) {\n    return a.compareTo(b) >= 0 ? a : b;\n}\n' },
                testCases: [
                  { input: 'a = 10, b = 20', expected: '20' },
                  { input: 'a = "apple", b = "banana"', expected: '"banana"' },
                  { input: 'a = 5, b = 5', expected: '5' }
                ],
                verifyKeyword: (code) => code.includes('Comparable')
              },
              {
                id: 'java-coll-map-08', title: 'EnumMap Usage',
                desc: 'Write a function that maps enum DayOfWeek to tasks using EnumMap.',
                inputExample: 'day = MONDAY', outputExample: '"Work"',
                constraints: ['Use EnumMap'],
                templates: { java: 'public static String getTask(DayOfWeek day) {\n    Map<DayOfWeek, String> tasks = new EnumMap<>(DayOfWeek.class);\n    tasks.put(DayOfWeek.MONDAY, "Work");\n    tasks.put(DayOfWeek.SATURDAY, "Rest");\n    tasks.put(DayOfWeek.SUNDAY, "Rest");\n    return tasks.getOrDefault(day, "Unknown");\n}\n' },
                testCases: [
                  { input: 'day = MONDAY', expected: '"Work"' },
                  { input: 'day = SUNDAY', expected: '"Rest"' },
                  { input: 'day = WEDNESDAY', expected: '"Unknown"' }
                ],
                verifyKeyword: (code) => code.includes('EnumMap')
              },
              {
                id: 'java-coll-map-09', title: 'Collections Unmodifiable',
                desc: 'Write a function that creates an unmodifiable list using Collections.unmodifiableList().',
                inputExample: 'list = [1, 2, 3]', outputExample: '[1, 2, 3]',
                constraints: ['Use unmodifiableList()'],
                templates: { java: 'public static List<Integer> makeUnmodifiable(List<Integer> list) {\n    return Collections.unmodifiableList(list);\n}\n' },
                testCases: [
                  { input: 'list = [1, 2, 3]', expected: '[1, 2, 3]' },
                  { input: 'list = []', expected: '[]' }
                ],
                verifyKeyword: (code) => code.includes('unmodifiable')
              },
              {
                id: 'java-coll-map-10', title: 'CopyOnWriteArrayList',
                desc: 'Write a function that safely iterates over a list while modifying it using CopyOnWriteArrayList.',
                inputExample: 'list = [1, 2, 3, 4]', outputExample: '[1, 2, 3, 4, 5]',
                constraints: ['Use CopyOnWriteArrayList'],
                templates: { java: 'public static List<Integer> safeModify(List<Integer> list) {\n    CopyOnWriteArrayList<Integer> cowList = new CopyOnWriteArrayList<>(list);\n    for (int n : cowList) {\n        if (n == 4) cowList.add(5);\n    }\n    return new ArrayList<>(cowList);\n}\n' },
                testCases: [
                  { input: 'list = [1, 2, 3, 4]', expected: '[1, 2, 3, 4, 5]' },
                  { input: 'list = [1]', expected: '[1]' }
                ],
                verifyKeyword: (code) => code.includes('CopyOnWriteArrayList')
              }
            ]
          }
        ]
      }
    ]
  }
];

export default JAVA_CONCEPTS;
