export const loopsModule = {
  id: 'loops',
  title: 'Loops',
  icon: 'python-logo',
  subModules: [
    {
      id: 'for-loop',
      title: 'For Loop',
      subModules: [
        {
          id: 'basics',
          title: 'Basics of For Loop',
          questions: [
            {
              id: 'for-basics-1',
              title: 'Print 1 to N',
              desc: 'Write a function that prints numbers from 1 to n separated by spaces. Return as a string.',
              inputExample: 'n = 5',
              outputExample: '"1 2 3 4 5"',
              constraints: ['1 <= n <= 100'],
              templates: { python: `def print_1_to_n(n):\n    return ' '.join(str(i) for i in range(1, n + 1))\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('range')
            },
            {
              id: 'for-basics-2',
              title: 'Sum of First N',
              desc: 'Write a function that returns the sum of numbers from 1 to n using a for loop.',
              inputExample: 'n = 10',
              outputExample: '55',
              constraints: ['1 <= n <= 1000'],
              templates: { python: `def sum_first_n(n):\n    total = 0\n    for i in range(1, n + 1):\n        total += i\n    return total\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('range')
            },
            {
              id: 'for-basics-3',
              title: 'Even Numbers',
              desc: 'Write a function that prints all even numbers from 1 to n separated by spaces. Return as a string.',
              inputExample: 'n = 10',
              outputExample: '"2 4 6 8 10"',
              constraints: ['1 <= n <= 100'],
              templates: { python: `def even_numbers(n):\n    return ' '.join(str(i) for i in range(2, n + 1, 2))\n` },
              verifyKeyword: (code) => code.includes('for') || code.includes('range')
            },
            {
              id: 'for-basics-4',
              title: 'Print List Elements',
              desc: 'Write a function that returns a string of list elements separated by spaces.',
              inputExample: 'items = ["apple", "banana", "cherry"]',
              outputExample: '"apple banana cherry"',
              constraints: ['1 <= len(items) <= 100'],
              templates: { python: `def print_list(items):\n    return ' '.join(str(x) for x in items)\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('items')
            },
            {
              id: 'for-basics-5',
              title: 'Sum of List',
              desc: 'Write a function that returns the sum of all numbers in a list using a for loop.',
              inputExample: 'nums = [10, 20, 30, 40]',
              outputExample: '100',
              constraints: ['1 <= len(nums) <= 1000'],
              templates: { python: `def sum_list(nums):\n    total = 0\n    for n in nums:\n        total += n\n    return total\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('total')
            },
            {
              id: 'for-basics-6',
              title: 'Square Numbers',
              desc: 'Write a function that prints the squares of numbers from 1 to n separated by spaces. Return as a string.',
              inputExample: 'n = 5',
              outputExample: '"1 4 9 16 25"',
              constraints: ['1 <= n <= 50'],
              templates: { python: `def squares(n):\n    return ' '.join(str(i * i) for i in range(1, n + 1))\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('*')
            },
            {
              id: 'for-basics-7',
              title: 'Multiplication Table',
              desc: 'Write a function that returns the multiplication table of n as a string. Each line: "n x i = result".',
              inputExample: 'n = 3',
              outputExample: '"3 x 1 = 3\\n3 x 2 = 6\\n3 x 3 = 9"',
              constraints: ['1 <= n <= 20'],
              templates: { python: `def multiplication_table(n):\n    lines = []\n    for i in range(1, 11):\n        lines.append(f'{n} x {i} = {n * i}')\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('range')
            },
            {
              id: 'for-basics-8',
              title: 'Factorial',
              desc: 'Write a function that computes the factorial of n using a for loop.',
              inputExample: 'n = 5',
              outputExample: '120',
              constraints: ['0 <= n <= 20'],
              templates: { python: `def factorial(n):\n    if n <= 1: return 1\n    result = 1\n    for i in range(2, n + 1):\n        result *= i\n    return result\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('range')
            },
            {
              id: 'for-basics-9',
              title: 'Character Iterator',
              desc: 'Write a function that takes a string and returns each character separated by a space.',
              inputExample: 's = "hello"',
              outputExample: '"h e l l o"',
              constraints: ['1 <= len(s) <= 100'],
              templates: { python: `def char_iterator(s):\n    return ' '.join(s)\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('s')
            },
            {
              id: 'for-basics-10',
              title: 'Count Items',
              desc: 'Write a function that counts how many items are in a list using a for loop (without len()).',
              inputExample: 'items = [1, 2, 3, 4, 5]',
              outputExample: '5',
              constraints: ['1 <= len(items) <= 1000'],
              templates: { python: `def count_items(items):\n    count = 0\n    for item in items:\n        count += 1\n    return count\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('count')
            }
          ]
        },
        {
          id: 'ifelse',
          title: 'If-Else with Loops',
          questions: [
            {
              id: 'for-if-1',
              title: 'FizzBuzz',
              desc: 'Write a function that returns a list from 1 to n. For multiples of 3 use "Fizz", for multiples of 5 use "Buzz", for both use "FizzBuzz".',
              inputExample: 'n = 15',
              outputExample: '[1, 2, "Fizz", 4, "Buzz", "Fizz", 7, 8, "Fizz", "Buzz", 11, "Fizz", 13, 14, "FizzBuzz"]',
              constraints: ['1 <= n <= 100'],
              templates: { python: `def fizzbuzz(n):\n    result = []\n    for i in range(1, n + 1):\n        if i % 15 == 0:\n            result.append('FizzBuzz')\n        elif i % 3 == 0:\n            result.append('Fizz')\n        elif i % 5 == 0:\n            result.append('Buzz')\n        else:\n            result.append(i)\n    return result\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('if') && code.includes('Fizz')
            },
            {
              id: 'for-if-2',
              title: 'Prime Numbers in Range',
              desc: 'Write a function that returns a list of all prime numbers between start and end (inclusive).',
              inputExample: 'start = 10, end = 30',
              outputExample: '[11, 13, 17, 19, 23, 29]',
              constraints: ['1 <= start <= end <= 1000'],
              templates: { python: `def primes_in_range(start, end):\n    result = []\n    for n in range(start, end + 1):\n        if n < 2: continue\n        is_prime = True\n        for i in range(2, int(n ** 0.5) + 1):\n            if n % i == 0:\n                is_prime = False\n                break\n        if is_prime:\n            result.append(n)\n    return result\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('if') && code.includes('prime')
            },
            {
              id: 'for-if-3',
              title: 'Sum Positives',
              desc: 'Write a function that takes a list of integers and returns the sum of only the positive numbers.',
              inputExample: 'nums = [-3, 5, -1, 8, 0, 2]',
              outputExample: '15',
              constraints: ['1 <= len(nums) <= 1000'],
              templates: { python: `def sum_positive(nums):\n    total = 0\n    for n in nums:\n        if n > 0:\n            total += n\n    return total\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('if') && code.includes('> 0')
            },
            {
              id: 'for-if-4',
              title: 'Count Negatives',
              desc: 'Write a function that counts how many negative numbers are in a list.',
              inputExample: 'nums = [4, -2, 0, -7, 5, -1]',
              outputExample: '3',
              constraints: ['1 <= len(nums) <= 1000'],
              templates: { python: `def count_negatives(nums):\n    count = 0\n    for n in nums:\n        if n < 0:\n            count += 1\n    return count\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('if') && code.includes('< 0')
            },
            {
              id: 'for-if-5',
              title: 'Categorize Numbers',
              desc: 'Write a function that categorizes numbers in a list into "positive", "negative", or "zero" strings.',
              inputExample: 'nums = [5, -3, 0, 2, -1]',
              outputExample: '["positive", "negative", "zero", "positive", "negative"]',
              constraints: ['1 <= len(nums) <= 100'],
              templates: { python: `def categorize(nums):\n    result = []\n    for n in nums:\n        if n > 0:\n            result.append('positive')\n        elif n < 0:\n            result.append('negative')\n        else:\n            result.append('zero')\n    return result\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('if') && code.includes('elif')
            },
            {
              id: 'for-if-6',
              title: 'Grade Classification',
              desc: 'Write a function that takes a list of marks and returns corresponding grades (A: >=90, B: >=75, C: >=60, D: >=45, F: <45).',
              inputExample: 'marks = [85, 92, 40, 63]',
              outputExample: '["B", "A", "F", "C"]',
              constraints: ['1 <= len(marks) <= 100', '0 <= each mark <= 100'],
              templates: { python: `def classify_grades(marks):\n    result = []\n    for m in marks:\n        if m >= 90: result.append('A')\n        elif m >= 75: result.append('B')\n        elif m >= 60: result.append('C')\n        elif m >= 45: result.append('D')\n        else: result.append('F')\n    return result\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('if') && code.includes('elif')
            },
            {
              id: 'for-if-7',
              title: 'Largest in List',
              desc: 'Write a function that finds the largest number in a list using a for loop and if condition.',
              inputExample: 'nums = [4, 9, 2, 11, 7]',
              outputExample: '11',
              constraints: ['1 <= len(nums) <= 1000'],
              templates: { python: `def find_largest(nums):\n    largest = nums[0]\n    for n in nums:\n        if n > largest:\n            largest = n\n    return largest\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('if') && code.includes('largest')
            },
            {
              id: 'for-if-8',
              title: 'Smallest in List',
              desc: 'Write a function that finds the smallest number in a list using a for loop and if condition.',
              inputExample: 'nums = [4, 9, 2, 11, 7]',
              outputExample: '2',
              constraints: ['1 <= len(nums) <= 1000'],
              templates: { python: `def find_smallest(nums):\n    smallest = nums[0]\n    for n in nums:\n        if n < smallest:\n            smallest = n\n    return smallest\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('if') && code.includes('smallest')
            },
            {
              id: 'for-if-9',
              title: 'Divisible By X or Y',
              desc: 'Write a function that returns a list of numbers from 1 to n that are divisible by x or y but not both.',
              inputExample: 'n = 20, x = 3, y = 5',
              outputExample: '[3, 5, 9, 10, 12, 18, 20]',
              constraints: ['1 <= n <= 100', '1 <= x, y <= 10'],
              templates: { python: `def divisible_exclusive(n, x, y):\n    result = []\n    for i in range(1, n + 1):\n        if (i % x == 0) != (i % y == 0):\n            result.append(i)\n    return result\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('%') && code.includes('==')
            },
            {
              id: 'for-if-10',
              title: 'Running Total',
              desc: 'Write a function that takes a list of numbers and returns a list of running totals (cumulative sum).',
              inputExample: 'nums = [1, 2, 3, 4]',
              outputExample: '[1, 3, 6, 10]',
              constraints: ['1 <= len(nums) <= 1000'],
              templates: { python: `def running_total(nums):\n    result = []\n    total = 0\n    for n in nums:\n        total += n\n        result.append(total)\n    return result\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('total')
            }
          ]
        },
        {
          id: 'star',
          title: 'Star Patterns',
          questions: [
            {
              id: 'for-star-1',
              title: 'Right Triangle',
              desc: 'Write a function that returns a right-angled triangle pattern of stars with n rows as a string with newlines.',
              inputExample: 'n = 4',
              outputExample: '*\\n**\\n***\\n****',
              constraints: ['1 <= n <= 20'],
              templates: { python: `def right_triangle(n):\n    lines = []\n    for i in range(1, n + 1):\n        lines.append('*' * i)\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('*')
            },
            {
              id: 'for-star-2',
              title: 'Pyramid',
              desc: 'Write a function that returns a centered pyramid pattern of stars with n rows.',
              inputExample: 'n = 3',
              outputExample: '  *\\n ***\\n*****',
              constraints: ['1 <= n <= 15'],
              templates: { python: `def pyramid(n):\n    lines = []\n    for i in range(1, n + 1):\n        spaces = ' ' * (n - i)\n        stars = '*' * (2 * i - 1)\n        lines.append(spaces + stars)\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('*') && code.includes('spaces')
            },
            {
              id: 'for-star-3',
              title: 'Inverted Right Triangle',
              desc: 'Write a function that returns an inverted right-angled triangle of stars with n rows.',
              inputExample: 'n = 4',
              outputExample: '****\\n***\\n**\\n*',
              constraints: ['1 <= n <= 20'],
              templates: { python: `def inverted_right_triangle(n):\n    lines = []\n    for i in range(n, 0, -1):\n        lines.append('*' * i)\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('*') && code.includes('range(n, 0, -1)')
            },
            {
              id: 'for-star-4',
              title: 'Inverted Pyramid',
              desc: 'Write a function that returns an inverted centered pyramid of stars with n rows.',
              inputExample: 'n = 3',
              outputExample: '*****\\n ***\\n  *',
              constraints: ['1 <= n <= 15'],
              templates: { python: `def inverted_pyramid(n):\n    lines = []\n    for i in range(n, 0, -1):\n        spaces = ' ' * (n - i)\n        stars = '*' * (2 * i - 1)\n        lines.append(spaces + stars)\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('*') && code.includes('spaces')
            },
            {
              id: 'for-star-5',
              title: 'Diamond',
              desc: 'Write a function that returns a diamond pattern of stars with n rows for the upper half.',
              inputExample: 'n = 3',
              outputExample: '  *\\n ***\\n*****\\n ***\\n  *',
              constraints: ['1 <= n <= 10'],
              templates: { python: `def diamond(n):\n    lines = []\n    for i in range(1, n + 1):\n        lines.append(' ' * (n - i) + '*' * (2 * i - 1))\n    for i in range(n - 1, 0, -1):\n        lines.append(' ' * (n - i) + '*' * (2 * i - 1))\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('*') && code.includes('diamond')
            },
            {
              id: 'for-star-6',
              title: 'Hollow Square',
              desc: 'Write a function that returns a hollow square pattern of stars with side length n.',
              inputExample: 'n = 5',
              outputExample: '*****\\n*   *\\n*   *\\n*   *\\n*****',
              constraints: ['3 <= n <= 20'],
              templates: { python: `def hollow_square(n):\n    lines = []\n    for i in range(n):\n        if i == 0 or i == n - 1:\n            lines.append('*' * n)\n        else:\n            lines.append('*' + ' ' * (n - 2) + '*')\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('*') && code.includes('hollow')
            },
            {
              id: 'for-star-7',
              title: 'Mirrored Right Triangle',
              desc: 'Write a function that returns a right-aligned right triangle of stars.',
              inputExample: 'n = 4',
              outputExample: '   *\\n  **\\n ***\\n****',
              constraints: ['1 <= n <= 20'],
              templates: { python: `def mirrored_right_triangle(n):\n    lines = []\n    for i in range(1, n + 1):\n        spaces = ' ' * (n - i)\n        stars = '*' * i\n        lines.append(spaces + stars)\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('*') && code.includes('spaces')
            },
            {
              id: 'for-star-8',
              title: 'Hollow Diamond',
              desc: 'Write a function that returns a hollow diamond pattern of stars with n rows for the upper half.',
              inputExample: 'n = 4',
              outputExample: '   *\\n  * *\\n *   *\\n*     *\\n *   *\\n  * *\\n   *',
              constraints: ['2 <= n <= 10'],
              templates: { python: `def hollow_diamond(n):\n    lines = []\n    for i in range(1, n + 1):\n        spaces = ' ' * (n - i)\n        if i == 1:\n            lines.append(spaces + '*')\n        else:\n            lines.append(spaces + '*' + ' ' * (2 * i - 3) + '*')\n    for i in range(n - 1, 0, -1):\n        spaces = ' ' * (n - i)\n        if i == 1:\n            lines.append(spaces + '*')\n        else:\n            lines.append(spaces + '*' + ' ' * (2 * i - 3) + '*')\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('*') && code.includes('hollow')
            },
            {
              id: 'for-star-9',
              title: 'Hourglass',
              desc: 'Write a function that returns an hourglass pattern of stars with n rows for the top half.',
              inputExample: 'n = 4',
              outputExample: '*******\\n *****\\n  ***\\n   *\\n  ***\\n *****\\n*******',
              constraints: ['2 <= n <= 10'],
              templates: { python: `def hourglass(n):\n    lines = []\n    for i in range(n):\n        lines.append(' ' * i + '*' * (2 * (n - i) - 1))\n    for i in range(2, n + 1):\n        lines.append(' ' * (n - i) + '*' * (2 * i - 1))\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('*') && code.includes('hourglass')
            },
            {
              id: 'for-star-10',
              title: 'Right Pascal',
              desc: 'Write a function that returns a right-aligned Pascal triangle of stars (n rows increase, n-1 rows decrease).',
              inputExample: 'n = 4',
              outputExample: '*\\n**\\n***\\n****\\n***\\n**\\n*',
              constraints: ['1 <= n <= 15'],
              templates: { python: `def right_pascal(n):\n    lines = []\n    for i in range(1, n + 1):\n        lines.append('*' * i)\n    for i in range(n - 1, 0, -1):\n        lines.append('*' * i)\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('*') && code.includes('pascal')
            }
          ]
        },
        {
          id: 'number',
          title: 'Number Patterns',
          questions: [
            {
              id: 'for-num-1',
              title: 'Number Right Triangle',
              desc: 'Write a function that returns a right triangle with row numbers. Row i contains numbers 1 to i.',
              inputExample: 'n = 4',
              outputExample: '1\\n12\\n123\\n1234',
              constraints: ['1 <= n <= 9'],
              templates: { python: `def number_triangle(n):\n    lines = []\n    for i in range(1, n + 1):\n        lines.append(''.join(str(j) for j in range(1, i + 1)))\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('range')
            },
            {
              id: 'for-num-2',
              title: 'Number Pyramid',
              desc: 'Write a function that returns a number pyramid with n rows. Each row i contains numbers 1 to i, centered.',
              inputExample: 'n = 4',
              outputExample: '   1\\n  1 2\\n 1 2 3\\n1 2 3 4',
              constraints: ['1 <= n <= 9'],
              templates: { python: `def number_pyramid(n):\n    lines = []\n    for i in range(1, n + 1):\n        spaces = ' ' * (n - i)\n        nums = ' '.join(str(j) for j in range(1, i + 1))\n        lines.append(spaces + nums)\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('spaces')
            },
            {
              id: 'for-num-3',
              title: 'Palindrome Triangle',
              desc: 'Write a function that returns a palindrome number triangle. Row i: 1..i..1.',
              inputExample: 'n = 4',
              outputExample: '1\\n121\\n12321\\n1234321',
              constraints: ['1 <= n <= 9'],
              templates: { python: `def palindrome_triangle(n):\n    lines = []\n    for i in range(1, n + 1):\n        row = ''.join(str(j) for j in range(1, i + 1))\n        row += ''.join(str(j) for j in range(i - 1, 0, -1))\n        lines.append(row)\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && (code.includes('palindrome') || code.includes('range(i - 1, 0, -1)'))
            },
            {
              id: 'for-num-4',
              title: 'Floyd\'s Triangle',
              desc: 'Write a function that returns Floyd\'s Triangle with n rows. Consecutive numbers filled left to right.',
              inputExample: 'n = 4',
              outputExample: '1\\n2 3\\n4 5 6\\n7 8 9 10',
              constraints: ['1 <= n <= 15'],
              templates: { python: `def floyds_triangle(n):\n    lines = []\n    num = 1\n    for i in range(1, n + 1):\n        row = ' '.join(str(num + j) for j in range(i))\n        lines.append(row)\n        num += i\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('floyd')
            },
            {
              id: 'for-num-5',
              title: 'Pascal\'s Triangle',
              desc: 'Write a function that returns Pascal\'s Triangle with n rows.',
              inputExample: 'n = 5',
              outputExample: '1\\n1 1\\n1 2 1\\n1 3 3 1\\n1 4 6 4 1',
              constraints: ['1 <= n <= 10'],
              templates: { python: `def pascals_triangle(n):\n    lines = []\n    for i in range(n):\n        row = []\n        val = 1\n        for j in range(i + 1):\n            row.append(str(val))\n            val = val * (i - j) // (j + 1)\n        lines.append(' '.join(row))\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && (code.includes('pascal') || code.includes('val'))
            },
            {
              id: 'for-num-6',
              title: 'Increasing Number Triangle',
              desc: 'Write a function that returns a triangle where row i has i copies of the number i.',
              inputExample: 'n = 4',
              outputExample: '1\\n22\\n333\\n4444',
              constraints: ['1 <= n <= 9'],
              templates: { python: `def increasing_num_triangle(n):\n    lines = []\n    for i in range(1, n + 1):\n        lines.append(str(i) * i)\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && (code.includes('repeat') || code.includes('* i'))
            },
            {
              id: 'for-num-7',
              title: 'Decreasing Number Triangle',
              desc: 'Write a function that returns a triangle where row i has n down to (n-i+1).',
              inputExample: 'n = 4',
              outputExample: '4\\n43\\n432\\n4321',
              constraints: ['1 <= n <= 9'],
              templates: { python: `def decreasing_num_triangle(n):\n    lines = []\n    for i in range(1, n + 1):\n        row = ''.join(str(n - j) for j in range(i))\n        lines.append(row)\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && (code.includes('n - j') || code.includes('n-j'))
            },
            {
              id: 'for-num-8',
              title: 'Binary Triangle',
              desc: 'Write a function that returns a binary triangle of 0s and 1s with n rows, alternating.',
              inputExample: 'n = 4',
              outputExample: '1\\n01\\n101\\n0101',
              constraints: ['1 <= n <= 10'],
              templates: { python: `def binary_triangle(n):\n    lines = []\n    for i in range(1, n + 1):\n        row = ''\n        for j in range(i):\n            row += '1' if (i + j) % 2 == 1 else '0'\n        lines.append(row)\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && (code.includes('binary') || (code.includes('1') && code.includes('0')))
            },
            {
              id: 'for-num-9',
              title: 'Number Diamond',
              desc: 'Write a function that returns a diamond pattern with numbers 1 to n at the widest row.',
              inputExample: 'n = 3',
              outputExample: '  1\\n 121\\n12321\\n 121\\n  1',
              constraints: ['1 <= n <= 9'],
              templates: { python: `def number_diamond(n):\n    lines = []\n    for i in range(1, n + 1):\n        spaces = ' ' * (n - i)\n        nums = ''.join(str(j) for j in range(1, i + 1))\n        nums += ''.join(str(j) for j in range(i - 1, 0, -1))\n        lines.append(spaces + nums)\n    for i in range(n - 1, 0, -1):\n        spaces = ' ' * (n - i)\n        nums = ''.join(str(j) for j in range(1, i + 1))\n        nums += ''.join(str(j) for j in range(i - 1, 0, -1))\n        lines.append(spaces + nums)\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('diamond')
            },
            {
              id: 'for-num-10',
              title: 'Zigzag Numbers',
              desc: 'Write a function that returns a zigzag number pattern. Odd rows left-to-right, even rows right-to-left.',
              inputExample: 'n = 4',
              outputExample: '1\\n3 2\\n4 5 6\\n10 9 8 7',
              constraints: ['1 <= n <= 10'],
              templates: { python: `def zigzag_numbers(n):\n    lines = []\n    num = 1\n    for i in range(1, n + 1):\n        row = []\n        for j in range(i):\n            row.append(str(num))\n            num += 1\n        if i % 2 == 0:\n            lines.append(' '.join(reversed(row)))\n        else:\n            lines.append(' '.join(row))\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && (code.includes('zigzag') || code.includes('reversed'))
            }
          ]
        },
        {
          id: 'alpha',
          title: 'Alphabet Patterns',
          questions: [
            {
              id: 'for-alpha-1',
              title: 'Alphabet Triangle',
              desc: 'Write a function that returns a triangle pattern with letters A, B, C... Row i repeats the ith letter i times.',
              inputExample: 'n = 4',
              outputExample: 'A\\nBB\\nCCC\\nDDDD',
              constraints: ['1 <= n <= 26'],
              templates: { python: `def alpha_triangle(n):\n    lines = []\n    for i in range(n):\n        lines.append(chr(65 + i) * (i + 1))\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && (code.includes('chr') || code.includes('65'))
            },
            {
              id: 'for-alpha-2',
              title: 'Alphabet Pyramid',
              desc: 'Write a function that returns a pyramid of letters A to the ith letter, centered.',
              inputExample: 'n = 4',
              outputExample: '   A\\n  AB\\n ABC\\nABCD',
              constraints: ['1 <= n <= 26'],
              templates: { python: `def alpha_pyramid(n):\n    lines = []\n    for i in range(1, n + 1):\n        spaces = ' ' * (n - i)\n        letters = ''.join(chr(65 + j) for j in range(i))\n        lines.append(spaces + letters)\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('chr')
            },
            {
              id: 'for-alpha-3',
              title: 'Reverse Alphabet Triangle',
              desc: 'Write a function that returns a reversed alphabet triangle from A..n down to A.',
              inputExample: 'n = 4',
              outputExample: 'ABCD\\nABC\\nAB\\nA',
              constraints: ['1 <= n <= 26'],
              templates: { python: `def reverse_alpha_triangle(n):\n    lines = []\n    for i in range(n, 0, -1):\n        letters = ''.join(chr(65 + j) for j in range(i))\n        lines.append(letters)\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('chr')
            },
            {
              id: 'for-alpha-4',
              title: 'Alphabet Diamond',
              desc: 'Write a function that returns a diamond-shaped alphabet pattern. Top half expands, bottom half contracts.',
              inputExample: 'n = 3',
              outputExample: '  A\\n ABA\\nABCBA\\n ABA\\n  A',
              constraints: ['1 <= n <= 13'],
              templates: { python: `def alpha_diamond(n):\n    lines = []\n    for i in range(1, n + 1):\n        spaces = ' ' * (n - i)\n        left = ''.join(chr(65 + j) for j in range(i))\n        right = ''.join(chr(65 + j) for j in range(i - 2, -1, -1))\n        lines.append(spaces + left + right)\n    for i in range(n - 1, 0, -1):\n        spaces = ' ' * (n - i)\n        left = ''.join(chr(65 + j) for j in range(i))\n        right = ''.join(chr(65 + j) for j in range(i - 2, -1, -1))\n        lines.append(spaces + left + right)\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('diamond')
            },
            {
              id: 'for-alpha-5',
              title: 'Continuous Alphabet Pyramid',
              desc: 'Write a function that returns a pyramid where letters continue sequentially across rows.',
              inputExample: 'n = 4',
              outputExample: 'A\\nBC\\nDEF\\nGHIJ',
              constraints: ['1 <= n <= 26'],
              templates: { python: `def continuous_alpha_pyramid(n):\n    lines = []\n    ch = 0\n    for i in range(1, n + 1):\n        row = ''.join(chr(65 + ch + j) for j in range(i))\n        lines.append(row)\n        ch += i\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('chr')
            },
            {
              id: 'for-alpha-6',
              title: 'Letter Frequency Triangle',
              desc: 'Write a function that returns a triangle where row i contains letter i repeated i times.',
              inputExample: 'n = 4',
              outputExample: 'A\\nBB\\nCCC\\nDDDD',
              constraints: ['1 <= n <= 26'],
              templates: { python: `def letter_freq_triangle(n):\n    lines = []\n    for i in range(1, n + 1):\n        lines.append(chr(64 + i) * i)\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('chr')
            },
            {
              id: 'for-alpha-7',
              title: 'Alphabet Hourglass',
              desc: 'Write a function that returns an hourglass pattern of letters. Top expands, bottom contracts.',
              inputExample: 'n = 3',
              outputExample: 'ABCBA\\n ABA\\n  A',
              constraints: ['1 <= n <= 13'],
              templates: { python: `def alpha_hourglass(n):\n    lines = []\n    for i in range(n, 0, -1):\n        spaces = ' ' * (n - i)\n        left = ''.join(chr(65 + j) for j in range(i))\n        right = ''.join(chr(65 + j) for j in range(i - 2, -1, -1))\n        lines.append(spaces + left + right)\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('chr') && code.includes('hourglass')
            },
            {
              id: 'for-alpha-8',
              title: 'Letter Bridge',
              desc: 'Write a function that returns a bridge pattern. Row 1: all letters, each row removes first and last letter.',
              inputExample: 'n = 4',
              outputExample: 'ABCD\\n BC\\n  C',
              constraints: ['2 <= n <= 13'],
              templates: { python: `def letter_bridge(n):\n    lines = []\n    for i in range((n + 1) // 2):\n        spaces = ' ' * i\n        letters = ''.join(chr(65 + j) for j in range(i, n - i))\n        lines.append(spaces + letters)\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && code.includes('bridge')
            },
            {
              id: 'for-alpha-9',
              title: 'Zigzag Alphabet',
              desc: 'Write a function that returns a zigzag alphabet pattern. Odd rows L-R, even rows R-L.',
              inputExample: 'n = 4',
              outputExample: 'A\\nCB\\nDEF\\nJIHG',
              constraints: ['1 <= n <= 10'],
              templates: { python: `def zigzag_alpha(n):\n    lines = []\n    ch = 0\n    for i in range(1, n + 1):\n        row = [chr(65 + ch + j) for j in range(i)]\n        if i % 2 == 0:\n            row.reverse()\n        lines.append(''.join(row))\n        ch += i\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && (code.includes('zigzag') || code.includes('reverse'))
            },
            {
              id: 'for-alpha-10',
              title: 'Vowel-Consonant Pattern',
              desc: 'Write a function that returns a triangle labeling each letter as V (vowel) or C (consonant).',
              inputExample: 'n = 3',
              outputExample: 'A(V)\\nB(C) C(C)\\nD(C) E(V) F(C)',
              constraints: ['1 <= n <= 10'],
              templates: { python: `def vowel_consonant_pattern(n):\n    vowels = set('AEIOU')\n    lines = []\n    ch = 0\n    for i in range(1, n + 1):\n        row = []\n        for j in range(i):\n            letter = chr(65 + ch)\n            label = 'V' if letter in vowels else 'C'\n            row.append(f'{letter}({label})')\n            ch += 1\n        lines.append(' '.join(row))\n    return '\\n'.join(lines)\n` },
              verifyKeyword: (code) => code.includes('for') && (code.includes('vowel') || code.includes('AEIOU'))
            }
          ]
        }
      ]
    },
    {
      id: 'while-loop',
      title: 'While Loop',
      subModules: [
        {
          id: 'basics',
          title: 'While Loop Basics',
          questions: [
            {
              id: 'while-1',
              title: 'Count Digits',
              desc: 'Write a function that counts the number of digits in a positive integer using a while loop.',
              inputExample: 'n = 12345',
              outputExample: '5',
              constraints: ['1 <= n <= 10^9'],
              templates: { python: `def count_digits(n):\n    count = 0\n    while n > 0:\n        n //= 10\n        count += 1\n    return count\n` },
              verifyKeyword: (code) => code.includes('while')
            },
            {
              id: 'while-2',
              title: 'Reverse Number',
              desc: 'Write a function that reverses a positive integer using a while loop.',
              inputExample: 'n = 1234',
              outputExample: '4321',
              constraints: ['1 <= n <= 10^9'],
              templates: { python: `def reverse_number(n):\n    rev = 0\n    while n > 0:\n        rev = rev * 10 + n % 10\n        n //= 10\n    return rev\n` },
              verifyKeyword: (code) => code.includes('while')
            },
            {
              id: 'while-3',
              title: 'Palindrome Number',
              desc: 'Write a function that checks if a number is a palindrome using a while loop.',
              inputExample: 'n = 1221',
              outputExample: 'True',
              constraints: ['1 <= n <= 10^9'],
              templates: { python: `def is_palindrome(n):\n    original = n\n    rev = 0\n    while n > 0:\n        rev = rev * 10 + n % 10\n        n //= 10\n    return original == rev\n` },
              verifyKeyword: (code) => code.includes('while') && code.includes('palindrome')
            },
            {
              id: 'while-4',
              title: 'GCD of Two Numbers',
              desc: 'Write a function that computes the GCD of two numbers using a while loop (Euclidean algorithm).',
              inputExample: 'a = 48, b = 18',
              outputExample: '6',
              constraints: ['1 <= a, b <= 10^6'],
              templates: { python: `def gcd(a, b):\n    while b:\n        a, b = b, a % b\n    return a\n` },
              verifyKeyword: (code) => code.includes('while')
            },
            {
              id: 'while-5',
              title: 'LCM of Two Numbers',
              desc: 'Write a function that computes the LCM of two numbers using a while loop.',
              inputExample: 'a = 12, b = 15',
              outputExample: '60',
              constraints: ['1 <= a, b <= 10^4'],
              templates: { python: `def lcm(a, b):\n    max_num = max(a, b)\n    while True:\n        if max_num % a == 0 and max_num % b == 0:\n            return max_num\n        max_num += 1\n` },
              verifyKeyword: (code) => code.includes('while')
            },
            {
              id: 'while-6',
              title: 'Armstrong Number',
              desc: 'Write a function that checks if a number is an Armstrong number using a while loop (sum of cubes of digits equals number).',
              inputExample: 'n = 153',
              outputExample: 'True',
              constraints: ['1 <= n <= 10^6'],
              templates: { python: `def is_armstrong(n):\n    original = n\n    total = 0\n    while n > 0:\n        digit = n % 10\n        total += digit ** 3\n        n //= 10\n    return original == total\n` },
              verifyKeyword: (code) => code.includes('while') && code.includes('armstrong')
            },
            {
              id: 'while-7',
              title: 'Perfect Number',
              desc: 'Write a function that checks if a number is perfect (sum of divisors equals the number itself) using a while loop.',
              inputExample: 'n = 28',
              outputExample: 'True',
              constraints: ['1 <= n <= 10^4'],
              templates: { python: `def is_perfect(n):\n    total = 0\n    i = 1\n    while i < n:\n        if n % i == 0:\n            total += i\n        i += 1\n    return total == n\n` },
              verifyKeyword: (code) => code.includes('while')
            },
            {
              id: 'while-8',
              title: 'Binary to Decimal',
              desc: 'Write a function that converts a binary string to a decimal integer using a while loop.',
              inputExample: 's = "1010"',
              outputExample: '10',
              constraints: ['1 <= len(s) <= 16'],
              templates: { python: `def binary_to_decimal(s):\n    decimal = 0\n    power = 0\n    i = len(s) - 1\n    while i >= 0:\n        if s[i] == '1':\n            decimal += 2 ** power\n        power += 1\n        i -= 1\n    return decimal\n` },
              verifyKeyword: (code) => code.includes('while')
            },
            {
              id: 'while-9',
              title: 'Collatz Sequence',
              desc: 'Write a function that returns the Collatz sequence starting from n as a list. If n is even, n//=2 else n = 3*n+1. Stop when n=1.',
              inputExample: 'n = 6',
              outputExample: '[6, 3, 10, 5, 16, 8, 4, 2, 1]',
              constraints: ['1 <= n <= 1000'],
              templates: { python: `def collatz(n):\n    seq = [n]\n    while n != 1:\n        if n % 2 == 0:\n            n //= 2\n        else:\n            n = 3 * n + 1\n        seq.append(n)\n    return seq\n` },
              verifyKeyword: (code) => code.includes('while') && code.includes('collatz')
            },
            {
              id: 'while-10',
              title: 'Sum of Digits Until Single Digit',
              desc: 'Write a function that repeatedly sums digits of a number until a single digit remains using a while loop.',
              inputExample: 'n = 9875',
              outputExample: '2',
              constraints: ['1 <= n <= 10^9'],
              templates: { python: `def digital_root(n):\n    while n >= 10:\n        total = 0\n        while n > 0:\n            total += n % 10\n            n //= 10\n        n = total\n    return n\n` },
              verifyKeyword: (code) => code.includes('while')
            }
          ]
        },
        {
          id: 'advanced',
          title: 'While Loop Advanced',
          questions: [
            {
              id: 'while-adv-1',
              title: 'Number Guessing Game',
              desc: 'Write a function that simulates a guessing game. Given a target and a list of guesses, return how many guesses were needed or -1 if not found.',
              inputExample: 'target = 42, guesses = [10, 30, 50, 42]',
              outputExample: '4',
              constraints: ['1 <= len(guesses) <= 100'],
              templates: { python: `def guessing_game(target, guesses):\n    i = 0\n    while i < len(guesses):\n        if guesses[i] == target:\n            return i + 1\n        i += 1\n    return -1\n` },
              verifyKeyword: (code) => code.includes('while')
            },
            {
              id: 'while-adv-2',
              title: 'Decimal to Binary',
              desc: 'Write a function that converts a decimal number to its binary string representation using a while loop.',
              inputExample: 'n = 42',
              outputExample: '"101010"',
              constraints: ['0 <= n <= 1023'],
              templates: { python: `def decimal_to_binary(n):\n    if n == 0: return '0'\n    result = ''\n    while n > 0:\n        result = str(n % 2) + result\n        n //= 2\n    return result\n` },
              verifyKeyword: (code) => code.includes('while')
            },
            {
              id: 'while-adv-3',
              title: 'Prime Factors',
              desc: 'Write a function that returns a sorted list of prime factors of a number using a while loop.',
              inputExample: 'n = 60',
              outputExample: '[2, 2, 3, 5]',
              constraints: ['2 <= n <= 10^6'],
              templates: { python: `def prime_factors(n):\n    factors = []\n    i = 2\n    while i * i <= n:\n        while n % i == 0:\n            factors.append(i)\n            n //= i\n        i += 1\n    if n > 1:\n        factors.append(n)\n    return factors\n` },
              verifyKeyword: (code) => code.includes('while')
            },
            {
              id: 'while-adv-4',
              title: 'Fibonacci While',
              desc: 'Write a function that returns the nth Fibonacci number using a while loop.',
              inputExample: 'n = 7',
              outputExample: '13',
              constraints: ['0 <= n <= 30'],
              templates: { python: `def fibonacci_while(n):\n    if n <= 1: return n\n    a, b = 0, 1\n    i = 2\n    while i <= n:\n        a, b = b, a + b\n        i += 1\n    return b\n` },
              verifyKeyword: (code) => code.includes('while')
            },
            {
              id: 'while-adv-5',
              title: 'Factorial While',
              desc: 'Write a function that computes factorial using a while loop.',
              inputExample: 'n = 5',
              outputExample: '120',
              constraints: ['0 <= n <= 20'],
              templates: { python: `def factorial_while(n):\n    result = 1\n    i = 2\n    while i <= n:\n        result *= i\n        i += 1\n    return result\n` },
              verifyKeyword: (code) => code.includes('while')
            },
            {
              id: 'while-adv-6',
              title: 'Menu Driven Calculator',
              desc: 'Write a function that processes a list of operations. Each operation is (op, a, b). Keep processing until op is "exit". Return results list.',
              inputExample: 'ops = [("add", 5, 3), ("sub", 10, 4), ("exit", 0, 0)]',
              outputExample: '[8, 6]',
              constraints: ['1 <= len(ops) <= 100'],
              templates: { python: `def menu_calculator(ops):\n    results = []\n    i = 0\n    while i < len(ops):\n        op, a, b = ops[i]\n        if op == 'exit':\n            break\n        elif op == 'add':\n            results.append(a + b)\n        elif op == 'sub':\n            results.append(a - b)\n        elif op == 'mul':\n            results.append(a * b)\n        elif op == 'div':\n            results.append(a / b if b != 0 else 'Error')\n        i += 1\n    return results\n` },
              verifyKeyword: (code) => code.includes('while')
            },
            {
              id: 'while-adv-7',
              title: 'Happy Number',
              desc: 'Write a function that checks if a number is happy. Replace number by sum of squares of digits repeatedly. If it reaches 1, it is happy.',
              inputExample: 'n = 19',
              outputExample: 'True',
              constraints: ['1 <= n <= 10^6'],
              templates: { python: `def is_happy(n):\n    seen = set()\n    while n != 1 and n not in seen:\n        seen.add(n)\n        total = 0\n        while n > 0:\n            total += (n % 10) ** 2\n            n //= 10\n        n = total\n    return n == 1\n` },
              verifyKeyword: (code) => code.includes('while')
            },
            {
              id: 'while-adv-8',
              title: 'Sieve of Eratosthenes',
              desc: 'Write a function that returns all prime numbers up to n using the Sieve of Eratosthenes with a while loop.',
              inputExample: 'n = 20',
              outputExample: '[2, 3, 5, 7, 11, 13, 17, 19]',
              constraints: ['2 <= n <= 1000'],
              templates: { python: `def sieve(n):\n    is_prime = [True] * (n + 1)\n    is_prime[0] = is_prime[1] = False\n    i = 2\n    while i * i <= n:\n        if is_prime[i]:\n            j = i * i\n            while j <= n:\n                is_prime[j] = False\n                j += i\n        i += 1\n    return [i for i in range(2, n + 1) if is_prime[i]]\n` },
              verifyKeyword: (code) => code.includes('while') && code.includes('sieve')
            },
            {
              id: 'while-adv-9',
              title: 'Largest Prime Factor',
              desc: 'Write a function that finds the largest prime factor of a number using a while loop.',
              inputExample: 'n = 13195',
              outputExample: '29',
              constraints: ['2 <= n <= 10^6'],
              templates: { python: `def largest_prime_factor(n):\n    i = 2\n    while i * i <= n:\n        while n % i == 0:\n            n //= i\n        i += 1\n    return n\n` },
              verifyKeyword: (code) => code.includes('while')
            },
            {
              id: 'while-adv-10',
              title: 'Decimal to Any Base',
              desc: 'Write a function that converts a decimal number to any base (2-16) using a while loop. Use digits 0-9 and A-F.',
              inputExample: 'n = 255, base = 16',
              outputExample: '"FF"',
              constraints: ['0 <= n <= 4095', '2 <= base <= 16'],
              templates: { python: `def decimal_to_base(n, base):\n    if n == 0: return '0'\n    digits = '0123456789ABCDEF'\n    result = ''\n    while n > 0:\n        result = digits[n % base] + result\n        n //= base\n    return result\n` },
              verifyKeyword: (code) => code.includes('while')
            }
          ]
        }
      ]
    }
  ]
};
