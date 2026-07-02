export const averageModule = {
  id: 'average',
  title: 'Average',
  icon: '📈',
  subModules: [
    {
      id: 'avg-basics',
      title: 'Basic Averages',
      groups: [
        {
          id: 'avg-basics-mod1',
          title: 'Module 1',
          questions: [
            { q: 'Average of 15, 20, 25, 30, 35 is:', options: ['25', '20', '30', '35'], answer: 0 },
            { q: 'Average of first 10 natural numbers:', options: ['5.5', '5', '6', '4.5'], answer: 0 },
            { q: 'What is the average of first 20 even numbers?', options: ['21', '20', '22', '19'], answer: 0 },
            { q: 'Average of 25, 35, 45, 55 is:', options: ['40', '45', '35', '50'], answer: 0 },
            { q: 'Average of first 15 natural numbers:', options: ['8', '7.5', '9', '8.5'], answer: 0 },
            { q: 'Average of 5 consecutive odd numbers 1,3,5,7,9:', options: ['5', '6', '4', '7'], answer: 0 },
            { q: 'Average of first 10 prime numbers (2,3,5,7,11,13,17,19,23,29):', options: ['12.9', '13', '12', '14'], answer: 0 },
            { q: 'Average of 3, 5, 7, 9, 11, 13:', options: ['8', '7', '9', '8.5'], answer: 0 },
            { q: 'Average of first 5 even numbers:', options: ['6', '5', '4', '7'], answer: 0 },
            { q: 'What is the average of 100, 200, 300:', options: ['200', '250', '150', '300'], answer: 0 }
          ]
        },
        {
          id: 'avg-basics-mod2',
          title: 'Module 2',
          questions: [
            { q: 'Average age of 5 students is 15. If teacher included, average is 16. Teacher\'s age:', options: ['21', '20', '18', '24'], answer: 0 },
            { q: 'Average of 10 numbers is 25. If each number is doubled, new average:', options: ['50', '25', '75', '100'], answer: 0 },
            { q: 'Average of 5 numbers is 20. If one number is removed, average is 18. Removed number:', options: ['28', '22', '25', '30'], answer: 0 },
            { q: 'Average weight of 6 boys is 60 kg. If one boy of 50 kg leaves and a new boy joins, average becomes 62. New boy\'s weight:', options: ['74 kg', '72 kg', '70 kg', '76 kg'], answer: 0 },
            { q: 'Average of 5 numbers is 30. If each is increased by 4, new average:', options: ['34', '32', '36', '38'], answer: 0 },
            { q: 'The average of 15 students is 18. If the teacher\'s age is added, average becomes 18.5. Teacher\'s age:', options: ['26.5', '25.5', '28', '24'], answer: 0 },
            { q: 'Average of 8 numbers is 14. If each is multiplied by 2, new average:', options: ['28', '24', '30', '16'], answer: 0 },
            { q: 'Average of 3 numbers is 22. First two are 18 and 20. Third number:', options: ['28', '26', '30', '24'], answer: 0 },
            { q: 'If the average of 6 numbers is 25 and average of first 4 is 20, average of last 2:', options: ['35', '30', '40', '45'], answer: 0 },
            { q: 'Average of 12 results is 20. Average of first 5 is 16, last 5 is 22. 6th and 7th:', options: ['24', '22', '26', '20'], answer: 0 }
          ]
        },
        {
          id: 'avg-basics-mod3',
          title: 'Module 3',
          questions: [
            { q: 'The average of first 5 odd numbers is:', options: ['5', '3', '7', '6'], answer: 0 },
            { q: 'Average of 11, 12, 13, 14, 15 is:', options: ['13', '12', '14', '11'], answer: 0 },
            { q: 'The average of 7 consecutive numbers starting from 5 is:', options: ['8', '9', '7', '6'], answer: 0 },
            { q: 'Average of first 20 odd numbers:', options: ['20', '19', '21', '22'], answer: 0 },
            { q: 'The average of 5 multiples of 4 (4,8,12,16,20) is:', options: ['12', '10', '14', '16'], answer: 0 },
            { q: 'If average of 4, 6, 8, x is 7, find x:', options: ['10', '8', '12', '6'], answer: 0 },
            { q: 'Average of 20, 30, 40, 50 is:', options: ['35', '40', '30', '45'], answer: 0 },
            { q: 'If average of 10 numbers is 50 and each number is reduced by 5, new average:', options: ['45', '50', '40', '55'], answer: 0 },
            { q: 'The average of 8 consecutive even numbers starting from 2 is:', options: ['9', '10', '8', '11'], answer: 0 },
            { q: 'Average of 3 consecutive integers is 15. The numbers are:', options: ['14,15,16', '13,15,17', '15,15,15', '12,15,18'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'avg-advanced',
      title: 'Advanced Averages',
      groups: [
        {
          id: 'avg-advanced-mod1',
          title: 'Module 1',
          questions: [
            { q: 'Average of 20 numbers is 0. How many numbers can be > 0 at most?', options: ['19', '18', '20', '10'], answer: 0 },
            { q: 'Average weight of 6 men increases by 2 kg when one (80kg) leaves. New man weight:', options: ['92 kg', '84 kg', '88 kg', '90 kg'], answer: 0 },
            { q: 'Average of 50 numbers is 30. Sum of first 30 is 900. Average of remaining:', options: ['30', '25', '35', '28'], answer: 0 },
            { q: 'Average of 30 students is 45. If 5 students leave, average is 48. Average of those 5:', options: ['30', '35', '28', '42'], answer: 0 },
            { q: 'Average of 5 students is 50. If one student of 40 kg leaves and new student of 60 kg joins, new average:', options: ['54', '52', '56', '50'], answer: 0 },
            { q: 'Average salary of 20 employees is ₹15000. Manager joins with ₹25000. New average:', options: ['₹15500', '₹16000', '₹15000', '₹16500'], answer: 0 },
            { q: 'Average of 10 numbers is 50. First 6 numbers average is 48. Average of last 4:', options: ['53', '55', '50', '52'], answer: 0 },
            { q: 'If average of 20 numbers is 50, each number is decreased by 3. New average:', options: ['47', '53', '50', '44'], answer: 0 },
            { q: 'Average of 30 results is 20. Average of first 10 is 15, last 10 is 25. Middle 10 average:', options: ['20', '18', '22', '15'], answer: 0 },
            { q: 'If a student scores 70, 80, 90 in 3 subjects, how much to score in 4th for average 80:', options: ['80', '75', '85', '70'], answer: 0 }
          ]
        },
        {
          id: 'avg-advanced-mod2',
          title: 'Module 2',
          questions: [
            { q: 'Average speed of a car going at 40 km/h and returning at 60 km/h:', options: ['48 km/h', '50 km/h', '45 km/h', '52 km/h'], answer: 0 },
            { q: 'Average of 4 consecutive numbers starting from 5:', options: ['6.5', '7', '5.5', '8'], answer: 0 },
            { q: 'If 40 students have average 60 marks and 60 students have average 75 marks, combined average:', options: ['69', '70', '68', '72'], answer: 0 },
            { q: 'Average speed for a journey where first half is at 30 km/h and second half at 40 km/h:', options: ['34.28 km/h', '35 km/h', '30 km/h', '40 km/h'], answer: 0 },
            { q: 'Average of 5 consecutive odd numbers starting from 7 is:', options: ['11', '12', '9', '10'], answer: 0 },
            { q: 'Average weight of 15 students is 55 kg. Average weight of girls is 50 kg and boys is 60 kg. Number of girls:', options: ['8', '7', '9', '6'], answer: 0 },
            { q: 'If the average of 10 numbers is 30 and average of 20 numbers is 40, combined average:', options: ['36.67', '35', '37', '38'], answer: 0 },
            { q: 'Average age of 5 members is 20 years. Average age of 4 members is 18. Age of 5th member:', options: ['28 years', '25 years', '30 years', '22 years'], answer: 0 },
            { q: 'If average of 20 numbers is 25, what should be added to each number to make average 35:', options: ['10', '5', '15', '20'], answer: 0 },
            { q: 'Average speed of a train going at 50 km/h and returning at 75 km/h:', options: ['60 km/h', '55 km/h', '65 km/h', '70 km/h'], answer: 0 }
          ]
        },
        {
          id: 'avg-advanced-mod3',
          title: 'Module 3',
          questions: [
            { q: 'If a student scores 80, 75, 85, 90, x with average 82, find x:', options: ['80', '78', '82', '75'], answer: 0 },
            { q: 'Average of 5 numbers is 100. Four are 90, 80, 110, 120. Fifth number:', options: ['100', '90', '110', '80'], answer: 0 },
            { q: 'If the average of 3 consecutive numbers is 19, the numbers are:', options: ['18,19,20', '17,19,21', '16,19,22', '19,19,19'], answer: 0 },
            { q: 'Average marks of 20 students is 65. If top 3 students\' marks are not counted, new average is 62. Sum of top 3:', options: ['201', '195', '210', '189'], answer: 0 },
            { q: 'A batsman in first 15 innings scores average 42. After 16th innings, average becomes 44. Runs in 16th innings:', options: ['76', '70', '80', '72'], answer: 0 },
            { q: 'Average of 25 numbers is 40. If 30 is added to each, new average:', options: ['70', '65', '75', '60'], answer: 0 },
            { q: 'If the average of first 10 even numbers is 11, average of next 10 even numbers is:', options: ['31', '30', '32', '29'], answer: 0 },
            { q: 'A student scores average 75 in 4 subjects. Average increases to 78 by adding 5th subject. Marks in 5th:', options: ['90', '85', '80', '95'], answer: 0 },
            { q: 'Average of 20 numbers is 30. Each number is multiplied by 2, then increased by 5. New average:', options: ['65', '60', '70', '55'], answer: 0 },
            { q: 'If average of 12 results is 40, and sum of first 8 is 300, average of last 4:', options: ['55', '50', '60', '45'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
