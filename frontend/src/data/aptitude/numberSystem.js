export const numberSystemModule = {
  id: 'number-system',
  title: 'Number System',
  icon: '🔢',
  subModules: [
    {
      id: 'ns-basics',
      title: 'Basics & Properties',
      groups: [
        {
          id: 'ns-basics-mod1',
          title: 'Module 1',
          questions: [
            { q: 'What is the sum of the first 20 natural numbers?', options: ['190', '210', '200', '220'], answer: 1 },
            { q: 'Which of the following is a prime number?', options: ['87', '89', '91', '93'], answer: 1 },
            { q: 'The value of 5! (5 factorial) is:', options: ['60', '120', '24', '720'], answer: 1 },
            { q: 'How many factors does the number 36 have?', options: ['6', '7', '8', '9'], answer: 2 },
            { q: 'What is the place value of 6 in 4,56,789?', options: ['6000', '60000', '600', '6'], answer: 0 },
            { q: 'What is the smallest number divisible by both 2 and 3?', options: ['5', '6', '4', '8'], answer: 1 },
            { q: 'What is 7 × 8?', options: ['54', '56', '58', '48'], answer: 1 },
            { q: 'Which number is both a square and a cube?', options: ['16', '25', '64', '81'], answer: 2 },
            { q: 'What is 15% of 200?', options: ['20', '25', '30', '35'], answer: 2 },
            { q: 'How many even numbers are there between 10 and 20?', options: ['4', '5', '6', '7'], answer: 2 }
          ]
        },
        {
          id: 'ns-basics-mod2',
          title: 'Module 2',
          questions: [
            { q: 'The smallest 3-digit prime number is:', options: ['101', '103', '107', '109'], answer: 0 },
            { q: 'How many factors does 48 have?', options: ['10', '8', '12', '9'], answer: 0 },
            { q: 'What is the sum of first 10 even numbers?', options: ['110', '100', '90', '120'], answer: 0 },
            { q: 'Which is the largest 4-digit number?', options: ['9999', '9998', '10000', '99999'], answer: 0 },
            { q: 'What is the face value of 7 in 3,75,621?', options: ['7', '70000', '7000', '700'], answer: 0 },
            { q: 'What is 12 × 12?', options: ['124', '144', '134', '154'], answer: 1 },
            { q: 'What is the next prime after 11?', options: ['13', '15', '12', '14'], answer: 0 },
            { q: 'If x = 8 and y = 4, what is x ÷ y?', options: ['1', '2', '4', '32'], answer: 1 },
            { q: 'The digit in tens place of 347 is:', options: ['3', '4', '7', '0'], answer: 2 },
            { q: 'What is 25% of 80?', options: ['20', '25', '40', '60'], answer: 0 }
          ]
        },
        {
          id: 'ns-basics-mod3',
          title: 'Module 3',
          questions: [
            { q: 'The number of zeroes in 100! (100 factorial) at the end is:', options: ['24', '20', '22', '25'], answer: 0 },
            { q: 'What is the smallest composite number?', options: ['4', '2', '1', '6'], answer: 0 },
            { q: 'How many prime numbers are between 1 and 50?', options: ['15', '12', '18', '10'], answer: 0 },
            { q: 'The sum of first 15 natural numbers is:', options: ['120', '105', '110', '130'], answer: 0 },
            { q: 'What is the product of first 4 prime numbers?', options: ['210', '120', '240', '180'], answer: 0 },
            { q: 'What is the next square number after 49?', options: ['56', '64', '59', '63'], answer: 1 },
            { q: 'Which of these is divisible by 3?', options: ['124', '135', '148', '151'], answer: 1 },
            { q: 'What is 6² + 8²?', options: ['100', '90', '116', '64'], answer: 0 },
            { q: 'What is 9 × 9?', options: ['81', '72', '90', '79'], answer: 0 },
            { q: 'What is 10% of 250?', options: ['20', '25', '30', '35'], answer: 1 }
          ]
        }
      ]
    },
    {
      id: 'ns-properties',
      title: 'Number Properties',
      groups: [
        {
          id: 'ns-properties-mod1',
          title: 'Module 1',
          questions: [
            { q: 'Which of the following is an irrational number?', options: ['√2', '4', '0.5', '22/7'], answer: 0 },
            { q: 'The smallest prime number is:', options: ['2', '1', '3', '0'], answer: 0 },
            { q: 'How many whole numbers are between 32 and 53?', options: ['20', '21', '22', '19'], answer: 0 },
            { q: 'Which of these is a rational number?', options: ['√3', '√4', '√5', '√7'], answer: 1 },
            { q: 'How many prime numbers are less than 20?', options: ['8', '9', '7', '10'], answer: 0 },
            { q: 'The number 0 belongs to which set?', options: ['Natural', 'Whole', 'Integer', 'Both Whole & Integer'], answer: 3 },
            { q: 'Which of these is an integer?', options: ['2.5', '-3', '0.75', '1/3'], answer: 1 },
            { q: 'The predecessor of 100 is:', options: ['99', '101', '98', '100'], answer: 0 },
            { q: 'What is the smallest whole number?', options: ['0', '1', '-1', '2'], answer: 0 },
            { q: 'What type of number is √9?', options: ['Irrational', 'Rational', 'Prime', 'Complex'], answer: 1 }
          ]
        },
        {
          id: 'ns-properties-mod2',
          title: 'Module 2',
          questions: [
            { q: 'Which is the only even prime number?', options: ['2', '4', '1', '3'], answer: 0 },
            { q: 'The sum of first 5 odd numbers is:', options: ['25', '15', '20', '30'], answer: 0 },
            { q: 'A number divisible by both 2 and 3 is divisible by:', options: ['6', '5', '4', '8'], answer: 0 },
            { q: 'A number divisible by 4 is always:', options: ['Even', 'Odd', 'Prime', 'Square'], answer: 0 },
            { q: 'Which number is divisible by 3?', options: ['125', '136', '147', '158'], answer: 2 },
            { q: 'The sum of digits of a number divisible by 11 follows which rule?', options: ['Sum is 0', 'Sum is 11', 'Difference of alternate sums is 0 or 11', 'Sum is always even'], answer: 2 },
            { q: 'Which of these is divisible by 8?', options: ['124', '136', '140', '150'], answer: 1 },
            { q: 'A number is divisible by 10 if it ends with:', options: ['0', '5', '0 or 5', '00'], answer: 0 },
            { q: 'Which number is divisible by 12?', options: ['48', '50', '52', '55'], answer: 0 },
            { q: 'The rule for divisibility by 6 requires the number to be divisible by:', options: ['2 and 3', '2 or 3', '6 only', '3 and 4'], answer: 0 }
          ]
        },
        {
          id: 'ns-properties-mod3',
          title: 'Module 3',
          questions: [
            { q: 'How many prime numbers are between 50 and 100?', options: ['10', '12', '8', '15'], answer: 0 },
            { q: 'A number divisible by 5 ends with:', options: ['0 or 5', '0 or 2', '5 or 10', '0 or 1'], answer: 0 },
            { q: 'Which of the following is a composite number?', options: ['21', '23', '29', '31'], answer: 0 },
            { q: 'How many composite numbers are between 1 and 20?', options: ['10', '11', '12', '9'], answer: 1 },
            { q: 'Which of these is NOT a prime number?', options: ['2', '3', '5', '9'], answer: 3 },
            { q: 'What is the 10th prime number?', options: ['23', '29', '31', '37'], answer: 1 },
            { q: 'How many distinct prime factors does 30 have?', options: ['2', '3', '4', '5'], answer: 1 },
            { q: 'The smallest composite number is:', options: ['1', '2', '4', '6'], answer: 2 },
            { q: 'How many prime numbers end with the digit 5?', options: ['0', '1', '2', 'Infinite'], answer: 1 },
            { q: 'What is the LCM of the first two prime numbers?', options: ['2', '3', '6', '1'], answer: 2 }
          ]
        }
      ]
    },
    {
      id: 'ns-odd-even',
      title: 'Odd, Even & Divisibility',
      groups: [
        {
          id: 'ns-odd-even-mod1',
          title: 'Module 1',
          questions: [
            { q: 'Which number is divisible by 11?', options: ['121', '131', '141', '151'], answer: 0 },
            { q: 'The product of three consecutive odd numbers is always divisible by:', options: ['3', '6', '9', '12'], answer: 0 },
            { q: 'How many 3-digit numbers are divisible by 7?', options: ['128', '129', '127', '130'], answer: 0 },
            { q: 'What is the smallest 3-digit number divisible by 3?', options: ['100', '102', '105', '99'], answer: 1 },
            { q: 'How many numbers between 1 and 100 are divisible by both 3 and 4?', options: ['8', '9', '10', '7'], answer: 0 },
            { q: 'Which of these is divisible by 4?', options: ['124', '125', '126', '127'], answer: 0 },
            { q: 'If a number is divisible by 9, the sum of its digits is divisible by:', options: ['9', '3', '5', '7'], answer: 0 },
            { q: 'How many 2-digit numbers are divisible by 11?', options: ['8', '9', '10', '7'], answer: 1 },
            { q: 'The number 142 is divisible by which of these?', options: ['2', '3', '5', '7'], answer: 0 },
            { q: 'What is the remainder when 145 is divided by 7?', options: ['5', '4', '6', '3'], answer: 0 }
          ]
        },
        {
          id: 'ns-odd-even-mod2',
          title: 'Module 2',
          questions: [
            { q: 'If n is an odd integer, which expression is always even?', options: ['n + 1', '2n + 1', 'n²', 'n³'], answer: 0 },
            { q: 'The difference between a 2-digit number and its reverse is always divisible by:', options: ['3', '9', '11', '7'], answer: 1 },
            { q: 'How many odd numbers are between 1 and 20?', options: ['10', '9', '11', '12'], answer: 0 },
            { q: 'What is the sum of the first 10 odd numbers?', options: ['100', '81', '121', '90'], answer: 0 },
            { q: 'If n is even, which is always odd?', options: ['n + 1', '2n', 'n²', 'n³'], answer: 0 },
            { q: 'How many even numbers are between 1 and 30?', options: ['14', '15', '13', '16'], answer: 1 },
            { q: 'The product of an odd and an even number is always:', options: ['Odd', 'Even', 'Prime', 'Square'], answer: 1 },
            { q: 'What is the 5th odd number?', options: ['7', '9', '11', '5'], answer: 1 },
            { q: 'If the sum of two numbers is odd, one of them must be:', options: ['Odd', 'Even', 'Prime', 'Composite'], answer: 0 },
            { q: 'The sum of an even and an odd number is always:', options: ['Odd', 'Even', 'Prime', 'Divisible by 2'], answer: 0 }
          ]
        },
        {
          id: 'ns-odd-even-mod3',
          title: 'Module 3',
          questions: [
            { q: 'Which is divisible by 6?', options: ['42', '44', '46', '40'], answer: 0 },
            { q: 'If a number is divisible by 8, it is always divisible by:', options: ['4', '2', 'Both 4 and 2', 'Neither'], answer: 2 },
            { q: 'The smallest 3-digit number divisible by 5 is:', options: ['100', '105', '110', '95'], answer: 0 },
            { q: 'Which number is divisible by both 4 and 6?', options: ['24', '28', '32', '36'], answer: 0 },
            { q: 'What is the smallest number divisible by 1 through 5?', options: ['60', '120', '30', '90'], answer: 0 },
            { q: 'How many numbers between 10 and 50 are divisible by 7?', options: ['6', '5', '7', '4'], answer: 0 },
            { q: 'Which of these is NOT divisible by 3?', options: ['123', '231', '312', '421'], answer: 3 },
            { q: 'A number divisible by 15 must be divisible by:', options: ['3 and 5', '3 and 10', '5 and 10', '5 and 2'], answer: 0 },
            { q: 'What is the smallest 4-digit number divisible by 6?', options: ['1002', '1008', '1004', '1006'], answer: 0 },
            { q: 'Find the least number divisible by all numbers from 1 to 5:', options: ['60', '30', '45', '75'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'ns-squares',
      title: 'Squares & Roots',
      groups: [
        {
          id: 'ns-squares-mod1',
          title: 'Module 1',
          questions: [
            { q: 'What is √(144) + √(169)?', options: ['25', '23', '27', '21'], answer: 0 },
            { q: 'Which is NOT a perfect square?', options: ['1024', '1296', '1444', '1458'], answer: 3 },
            { q: 'What is the square of 35?', options: ['1125', '1225', '1325', '1025'], answer: 1 },
            { q: 'What is the square of 25?', options: ['625', '575', '675', '525'], answer: 0 },
            { q: 'Which of the following is a perfect square?', options: ['1000', '1024', '1050', '1100'], answer: 1 },
            { q: 'What is 12² + 5²?', options: ['144', '169', '149', '159'], answer: 1 },
            { q: 'How many perfect squares are between 1 and 100?', options: ['10', '9', '11', '8'], answer: 1 },
            { q: 'What is the square of 15?', options: ['225', '325', '125', '425'], answer: 0 },
            { q: 'Which is the largest 2-digit perfect square?', options: ['81', '100', '64', '99'], answer: 0 },
            { q: 'What is the value of 20²?', options: ['400', '200', '300', '500'], answer: 0 }
          ]
        },
        {
          id: 'ns-squares-mod2',
          title: 'Module 2',
          questions: [
            { q: '√(0.0169) = ?', options: ['0.13', '0.013', '1.3', '0.0013'], answer: 0 },
            { q: 'If x² = 289, what is x?', options: ['17', '19', '13', '23'], answer: 0 },
            { q: 'What is the cube root of 27?', options: ['3', '9', '6', '12'], answer: 0 },
            { q: '√(625) is:', options: ['25', '35', '15', '45'], answer: 0 },
            { q: 'What is √(121) + √(144)?', options: ['23', '21', '25', '19'], answer: 0 },
            { q: 'The cube root of 64 is:', options: ['4', '8', '6', '16'], answer: 0 },
            { q: 'What is √(0.25)?', options: ['0.05', '0.5', '5', '0.25'], answer: 1 },
            { q: '√(256) = ?', options: ['14', '16', '18', '12'], answer: 1 },
            { q: 'What is ∛(125)?', options: ['5', '25', '15', '35'], answer: 0 },
            { q: 'If x³ = 216, what is x?', options: ['6', '8', '7', '9'], answer: 0 }
          ]
        },
        {
          id: 'ns-squares-mod3',
          title: 'Module 3',
          questions: [
            { q: 'Which is a perfect cube?', options: ['27', '25', '32', '30'], answer: 0 },
            { q: 'Square of 99 is:', options: ['9801', '9901', '9799', '10001'], answer: 0 },
            { q: '√(196) + √(225) = ?', options: ['29', '31', '27', '33'], answer: 0 },
            { q: 'What is the square of 45?', options: ['2025', '1925', '2125', '1825'], answer: 0 },
            { q: 'Which is both a square and a cube?', options: ['64', '36', '100', '144'], answer: 0 },
            { q: 'What is the value of √(729)?', options: ['27', '23', '33', '29'], answer: 0 },
            { q: 'Simplify √(169) × √(4):', options: ['26', '24', '28', '22'], answer: 0 },
            { q: 'How many perfect cubes are between 1 and 100?', options: ['4', '3', '5', '6'], answer: 0 },
            { q: 'What is the cube of 7?', options: ['343', '243', '443', '143'], answer: 0 },
            { q: '√(1024) = ?', options: ['32', '33', '34', '31'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
