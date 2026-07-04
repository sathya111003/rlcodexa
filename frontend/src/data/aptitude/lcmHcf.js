export const lcmHcfModule = {
  id: 'lcm-hcf',
  title: 'LCM & HCF',
  icon: '📐',
  subModules: [
    {
      id: 'lcm-basics',
      title: 'LCM Basics',
      groups: [
        {
          id: 'lcm-basics-mod1',
          title: 'Module 1',
          questions: [
            { q: 'LCM of 12 and 18 is:', options: ['36', '72', '24', '48'], answer: 0 },
            { q: 'Product of two numbers is 432 and HCF is 6. What is LCM?', options: ['72', '36', '48', '60'], answer: 0 },
            { q: 'LCM of 8 and 12 is:', options: ['24', '48', '96', '12'], answer: 0 },
            { q: 'What is the LCM of 6, 9 and 12?', options: ['36', '18', '54', '72'], answer: 0 },
            { q: 'LCM of 15 and 20 is:', options: ['60', '30', '90', '120'], answer: 0 },
            { q: 'Find the LCM of 7 and 11:', options: ['77', '18', '7', '11'], answer: 0 },
            { q: 'LCM of 4, 5 and 10 is:', options: ['20', '40', '10', '60'], answer: 0 },
            { q: 'What is the LCM of 14 and 21?', options: ['42', '28', '84', '63'], answer: 0 },
            { q: 'LCM of 9 and 15 is:', options: ['45', '90', '30', '135'], answer: 0 },
            { q: 'Find the LCM of 3, 6 and 8:', options: ['24', '48', '12', '36'], answer: 0 }
          ]
        },
        {
          id: 'lcm-basics-mod2',
          title: 'Module 2',
          questions: [
            { q: 'HCF of 24 and 36 is:', options: ['6', '12', '8', '18'], answer: 1 },
            { q: 'LCM of two numbers is 120 and HCF is 5. If one number is 25, the other is:', options: ['24', '20', '28', '30'], answer: 0 },
            { q: 'Three bells ring at intervals of 4, 6 and 8 mins. They ring together again after:', options: ['24 min', '12 min', '48 min', '36 min'], answer: 0 },
            { q: 'What is the LCM of 18 and 27?', options: ['54', '81', '36', '27'], answer: 0 },
            { q: 'Two numbers are 48 and 60. Their LCM is:', options: ['240', '120', '180', '300'], answer: 0 },
            { q: 'Find the LCM of 16 and 24:', options: ['48', '96', '32', '72'], answer: 0 },
            { q: 'What is the smallest number divisible by 8, 12 and 16?', options: ['48', '96', '24', '64'], answer: 0 },
            { q: 'LCM of 25 and 35 is:', options: ['175', '875', '350', '75'], answer: 0 },
            { q: 'Find the LCM of 2, 5, 7 and 9:', options: ['630', '315', '1260', '70'], answer: 0 },
            { q: 'The LCM of two co-prime numbers is always their:', options: ['Product', 'Sum', 'Difference', 'Average'], answer: 0 }
          ]
        },
        {
          id: 'lcm-basics-mod3',
          title: 'Module 3',
          questions: [
            { q: 'Three bells ring at intervals of 6, 9, 12 mins. When will they ring together again?', options: ['36 min', '24 min', '18 min', '48 min'], answer: 0 },
            { q: 'Find the LCM of 28 and 42:', options: ['84', '56', '126', '168'], answer: 0 },
            { q: 'The LCM of 13 and 17 is:', options: ['221', '30', '91', '119'], answer: 0 },
            { q: 'What is the least number divisible by 6, 10 and 15?', options: ['30', '60', '90', '120'], answer: 0 },
            { q: 'LCM of 32 and 40 is:', options: ['160', '80', '320', '200'], answer: 0 },
            { q: 'Find the LCM of 21 and 49:', options: ['147', '98', '343', '196'], answer: 0 },
            { q: 'Two traffic lights flash at intervals of 20s and 30s. They flash together again after:', options: ['60 s', '30 s', '45 s', '90 s'], answer: 0 },
            { q: 'LCM of 11 and 13 is:', options: ['143', '130', '154', '165'], answer: 0 },
            { q: 'What is the HCF of two co-prime numbers?', options: ['1', '0', 'Their product', 'Their sum'], answer: 0 },
            { q: 'Find the least number divisible by 2, 3, 4, 5 and 6:', options: ['60', '30', '120', '90'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'hcf-applications',
      title: 'HCF Applications',
      groups: [
        {
          id: 'hcf-applications-mod1',
          title: 'Module 1',
          questions: [
            { q: 'Largest number dividing 245 and 305 leaving remainder 5 each time:', options: ['15', '20', '25', '30'], answer: 1 },
            { q: 'HCF of 0.12, 0.18, 0.24 is:', options: ['0.06', '0.04', '0.02', '0.08'], answer: 0 },
            { q: 'HCF of 36 and 48 is:', options: ['12', '24', '6', '18'], answer: 0 },
            { q: 'What is the HCF of 15 and 20?', options: ['5', '10', '15', '20'], answer: 0 },
            { q: 'Find the HCF of 56 and 72:', options: ['8', '4', '12', '6'], answer: 0 },
            { q: 'HCF of 27 and 45 is:', options: ['9', '3', '15', '27'], answer: 0 },
            { q: 'What is the HCF of 18, 24 and 36?', options: ['6', '12', '18', '24'], answer: 0 },
            { q: 'Find the HCF of 42 and 56:', options: ['14', '7', '21', '28'], answer: 0 },
            { q: 'HCF of 81 and 108 is:', options: ['27', '9', '54', '81'], answer: 0 },
            { q: 'Two numbers are in ratio 2:3 and their HCF is 7. Their LCM is:', options: ['42', '28', '56', '84'], answer: 0 }
          ]
        },
        {
          id: 'hcf-applications-mod2',
          title: 'Module 2',
          questions: [
            { q: 'Two numbers are in ratio 3:4 and their HCF is 5. LCM is:', options: ['60', '50', '70', '80'], answer: 0 },
            { q: 'HCF of 144 and 198 is:', options: ['18', '12', '24', '36'], answer: 0 },
            { q: 'Find the HCF of 96 and 144:', options: ['48', '24', '12', '36'], answer: 0 },
            { q: 'What is the HCF of 75 and 125?', options: ['25', '5', '15', '75'], answer: 0 },
            { q: 'HCF of 210 and 315 is:', options: ['105', '35', '15', '21'], answer: 0 },
            { q: 'Find the greatest number that divides 72 and 120 exactly:', options: ['24', '12', '36', '48'], answer: 0 },
            { q: 'HCF of 63 and 84 is:', options: ['21', '7', '42', '63'], answer: 0 },
            { q: 'What is the HCF of 132 and 176?', options: ['44', '22', '11', '88'], answer: 0 },
            { q: 'Find the HCF of 54, 72 and 90:', options: ['18', '9', '6', '12'], answer: 0 },
            { q: 'The HCF of two numbers is 16 and their LCM is 96. If one number is 32, the other is:', options: ['48', '64', '24', '72'], answer: 0 }
          ]
        },
        {
          id: 'hcf-applications-mod3',
          title: 'Module 3',
          questions: [
            { q: 'Greatest number that divides 43, 91, 183 leaving same remainder:', options: ['4', '7', '9', '13'], answer: 0 },
            { q: 'Find the largest number that divides 180 and 270 leaving remainder 0:', options: ['90', '45', '30', '135'], answer: 0 },
            { q: 'What is the HCF of 0.36 and 0.48?', options: ['0.12', '0.24', '0.06', '0.04'], answer: 0 },
            { q: 'Find the greatest number that divides 62, 91 and 115 leaving remainder 2 each time:', options: ['3', '5', '7', '9'], answer: 0 },
            { q: 'HCF of 2³ × 3² and 2² × 3³ is:', options: ['36', '12', '18', '27'], answer: 0 },
            { q: 'Find the largest number dividing 50 and 70 leaving remainder 2:', options: ['4', '8', '12', '6'], answer: 0 },
            { q: 'Three friends run around a track taking 12, 15, 18 min. They meet at starting point after:', options: ['180 min', '90 min', '60 min', '120 min'], answer: 0 },
            { q: 'What is the HCF of 48, 72 and 108?', options: ['12', '24', '36', '6'], answer: 0 },
            { q: 'Find the greatest number that divides 80 and 112 exactly:', options: ['16', '8', '4', '32'], answer: 0 },
            { q: 'The product of two numbers is 1440 and their LCM is 120. Find their HCF:', options: ['12', '10', '8', '6'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
