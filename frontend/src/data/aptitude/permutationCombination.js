export const permutationCombinationModule = {
  id: 'permutation-combination',
  title: 'Permutation & Combination',
  icon: '🎲',
  subModules: [
    {
      id: 'pc-permutations',
      title: 'Permutations',
      groups: [
        {
          id: 'pc-permutations-mod1',
          title: 'Module 1',
          questions: [
            { q: 'Number of ways to arrange 5 books on a shelf:', options: ['120', '60', '240', '25'], answer: 0 },
            { q: 'How many 3-digit numbers can be formed from 1,2,3,4,5 without repetition?', options: ['60', '125', '120', '100'], answer: 0 },
            { q: 'P(7,3) = ?', options: ['210', '35', '840', '70'], answer: 0 },
            { q: 'Number of ways to arrange letters of "APPLE":', options: ['60', '120', '30', '240'], answer: 0 },
            { q: 'In how many ways can 4 people sit in 6 chairs?', options: ['360', '120', '720', '180'], answer: 0 },
            { q: 'Find P(6,2):', options: ['30', '120', '360', '15'], answer: 0 },
            { q: 'Number of ways to arrange 3 flags in a signal:', options: ['6', '24', '12', '18'], answer: 0 },
            { q: 'How many 4-digit numbers can be formed from 1,2,3,4,5,6 (no repetition):', options: ['360', '1296', '120', '720'], answer: 0 },
            { q: 'P(5,3) = ?', options: ['60', '120', '20', '10'], answer: 0 },
            { q: 'Number of arrangements of 4 different books:', options: ['24', '12', '48', '8'], answer: 0 }
          ]
        },
        {
          id: 'pc-permutations-mod2',
          title: 'Module 2',
          questions: [
            { q: 'Number of ways to arrange letters of "SCHOOL":', options: ['360', '720', '120', '240'], answer: 0 },
            { q: 'How many words can be formed from "JAPAN" (no repetition):', options: ['24', '120', '60', '48'], answer: 0 },
            { q: 'In how many ways can 5 people stand in a line:', options: ['120', '60', '24', '720'], answer: 0 },
            { q: 'How many 5-letter words from "BANANA" (all letters used):', options: ['60', '120', '240', '360'], answer: 0 },
            { q: 'Arrangements of letters in "MISSISSIPPI":', options: ['34650', '11!/(4!4!2!)', '39916800', '55440'], answer: 1 },
            { q: 'How many ways to arrange 6 people around a circular table:', options: ['120', '720', '360', '6'], answer: 0 },
            { q: 'Number of 3-digit numbers using 1,2,3,4,5 with repetition:', options: ['125', '60', '15', '240'], answer: 0 },
            { q: 'P(8,3) = ?', options: ['336', '56', '5040', '168'], answer: 0 },
            { q: 'Ways to arrange 7 people in a row:', options: ['5040', '720', '40320', '2520'], answer: 0 },
            { q: 'How many words from "SUNSHINE" (all different letters used):', options: ['40320', '5040', '8!', 'Both A and C'], answer: 3 }
          ]
        },
        {
          id: 'pc-permutations-mod3',
          title: 'Module 3',
          questions: [
            { q: 'How many words can be formed from "MISSISSIPPI":', options: ['34650', '11!/(4!4!2!)', '39916800', '55440'], answer: 1 },
            { q: 'Number of ways to arrange 5 people around a circular table:', options: ['24', '120', '6', '60'], answer: 0 },
            { q: 'In how many ways can 7 letters be posted in 4 letter boxes:', options: ['4^7', '7^4', '28', '11'], answer: 0 },
            { q: 'How many 4-digit numbers using digits 1,2,3,4,5,6,7,8 (no repetition) are divisible by 4:', options: ['1008', '1344', '672', '504'], answer: 0 },
            { q: 'Number of circular permutations of 8 people:', options: ['5040', '40320', '7!', 'Both A and C'], answer: 3 },
            { q: 'Ways to arrange 4 boys and 3 girls in a row such that no two girls sit together:', options: ['144', '288', '720', '120'], answer: 0 },
            { q: 'How many 3-letter codes from A-Z with no repetition:', options: ['15600', '26^3', '26*25', '17576'], answer: 0 },
            { q: 'Arrangements of "BANANA" where all A\'s are together:', options: ['20', '120', '60', '40'], answer: 0 },
            { q: 'Number of ways 5 men and 3 women can sit in 8 seats:', options: ['40320', '5040', '120', '720'], answer: 0 },
            { q: 'How many ways to arrange the letters of "BANANA":', options: ['60', '120', '240', '360'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'pc-combinations',
      title: 'Combinations',
      groups: [
        {
          id: 'pc-combinations-mod1',
          title: 'Module 1',
          questions: [
            { q: 'C(8,3) = ?', options: ['56', '336', '28', '112'], answer: 0 },
            { q: 'Number of ways to choose 2 from 5 fruits:', options: ['10', '20', '5', '15'], answer: 0 },
            { q: 'A committee of 3 from 10 members. Ways:', options: ['120', '720', '240', '60'], answer: 0 },
            { q: 'If C(n,3) = 35, n = ?', options: ['7', '6', '8', '5'], answer: 0 },
            { q: 'Number of diagonals in a hexagon:', options: ['9', '6', '12', '15'], answer: 0 },
            { q: 'C(6,2) = ?', options: ['15', '30', '12', '20'], answer: 0 },
            { q: 'Number of ways to choose 4 from 10:', options: ['210', '5040', '10', '24'], answer: 0 },
            { q: 'C(7,4) = ?', options: ['35', '70', '840', '210'], answer: 0 },
            { q: 'How many 2-digit numbers can be formed from 1,2,3,4,5:', options: ['20', '25', '10', '30'], answer: 0 },
            { q: 'Number of lines from 8 points (no 3 collinear):', options: ['28', '56', '168', '8'], answer: 0 }
          ]
        },
        {
          id: 'pc-combinations-mod2',
          title: 'Module 2',
          questions: [
            { q: 'Ways to choose a committee of 5 from 12 people:', options: ['792', '120', '252', '10'], answer: 0 },
            { q: 'C(10,4) = ?', options: ['210', '5040', '30240', '35'], answer: 0 },
            { q: 'Number of triangles from 6 points:', options: ['20', '30', '15', '12'], answer: 0 },
            { q: 'C(5,2) = ?', options: ['10', '20', '25', '5'], answer: 0 },
            { q: 'Ways to select 3 from 7 (C(7,3)):', options: ['35', '70', '343', '21'], answer: 0 },
            { q: 'If C(6,r) = 15, r = ?', options: ['2', '4', '3', '5'], answer: 0 },
            { q: 'Number of ways to choose 2 teams of 11 from 22:', options: ['C(22,11)/2', 'C(22,11)', '22!', '22^11'], answer: 0 },
            { q: 'C(9,2) = ?', options: ['36', '18', '72', '9'], answer: 0 },
            { q: 'Ways to select 4 questions from 10:', options: ['210', '5040', '24', '3628800'], answer: 0 },
            { q: 'If C(n,2) = 21, find n:', options: ['7', '6', '8', '9'], answer: 0 }
          ]
        },
        {
          id: 'pc-combinations-mod3',
          title: 'Module 3',
          questions: [
            { q: 'A committee of 3 men and 2 women from 6 men and 5 women:', options: ['200', '300', '150', '250'], answer: 0 },
            { q: 'C(12,5) = ?', options: ['792', '95040', '120', '11'], answer: 0 },
            { q: 'Number of ways to form a group of 4 from 8 people:', options: ['70', '1680', '40320', '35'], answer: 0 },
            { q: 'C(7,0) = ?', options: ['1', '7', '0', '49'], answer: 0 },
            { q: 'Ways to select 5 from 15:', options: ['3003', '15015', '5', '360360'], answer: 0 },
            { q: 'C(n,n) = ?', options: ['1', 'n', 'n!', '0'], answer: 0 },
            { q: 'Number of ways to divide 12 people into 3 groups of 4:', options: ['5775', '495', '2310', '34650'], answer: 0 },
            { q: 'C(20,18) = ?', options: ['190', '380', '20', '400'], answer: 0 },
            { q: 'If C(n,5) = C(n,3), n = ?', options: ['8', '10', '6', '12'], answer: 0 },
            { q: 'Number of ways to select a team of 6 from 9:', options: ['84', '50400', '54', '60'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
