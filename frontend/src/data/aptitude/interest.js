export const interestModule = {
  id: 'interest',
  title: 'Simple & Compound Interest',
  icon: '📊',
  subModules: [
    {
      id: 'si-basics',
      title: 'Simple Interest',
      groups: [
        {
          id: 'si-basics-mod1',
          title: 'Module 1',
          questions: [
            { q: 'SI on ₹1000 at 10% for 2 years is:', options: ['₹200', '₹100', '₹150', '₹250'], answer: 0 },
            { q: 'Rate when ₹600 gives ₹120 SI in 2 years:', options: ['10%', '12%', '8%', '15%'], answer: 0 },
            { q: 'Find SI on ₹2000 at 5% for 3 years:', options: ['₹300', '₹250', '₹350', '₹400'], answer: 0 },
            { q: 'SI on ₹800 at 12% for 2 years:', options: ['₹192', '₹200', '₹180', '₹210'], answer: 0 },
            { q: 'At what rate will ₹500 earn ₹75 SI in 3 years?', options: ['5%', '6%', '4%', '7%'], answer: 0 },
            { q: 'Find SI on ₹1500 at 6% for 4 years:', options: ['₹360', '₹300', '₹400', '₹350'], answer: 0 },
            { q: 'Principal that gives ₹240 as SI at 8% for 3 years:', options: ['₹1000', '₹1200', '₹800', '₹900'], answer: 0 },
            { q: 'SI on ₹2500 at 10% for 2 years:', options: ['₹500', '₹400', '₹550', '₹600'], answer: 0 },
            { q: 'Time for ₹900 at 5% to earn ₹135 SI:', options: ['3 years', '2 years', '4 years', '5 years'], answer: 0 },
            { q: 'Find rate when ₹1200 gives ₹288 SI in 3 years:', options: ['8%', '10%', '6%', '12%'], answer: 0 }
          ]
        },
        {
          id: 'si-basics-mod2',
          title: 'Module 2',
          questions: [
            { q: 'Time for ₹800 at 5% to become ₹1000:', options: ['5 years', '4 years', '6 years', '3 years'], answer: 0 },
            { q: 'Sum that yields ₹450 SI at 9% in 2 years:', options: ['₹2500', '₹2000', '₹3000', '₹3500'], answer: 0 },
            { q: 'A sum doubles itself in 8 years at SI. Rate is:', options: ['12.5%', '10%', '15%', '8%'], answer: 0 },
            { q: 'How long will ₹600 take to earn ₹180 at 5% SI?', options: ['6 years', '5 years', '4 years', '7 years'], answer: 0 },
            { q: 'What sum gives ₹600 as SI at 8% in 5 years?', options: ['₹1500', '₹1200', '₹2000', '₹1000'], answer: 0 },
            { q: 'Find rate when ₹2000 becomes ₹2600 in 3 years at SI:', options: ['10%', '8%', '12%', '6%'], answer: 0 },
            { q: 'If ₹1500 amounts to ₹1950 in 3 years at SI, rate is:', options: ['10%', '8%', '12%', '15%'], answer: 0 },
            { q: 'At what rate will a sum treble itself in 20 years at SI?', options: ['10%', '5%', '15%', '20%'], answer: 0 },
            { q: 'Find time for ₹900 to become ₹1170 at 6% SI:', options: ['5 years', '4 years', '6 years', '3 years'], answer: 0 },
            { q: 'A sum of money at SI amounts to ₹720 in 2 years and ₹840 in 5 years. Sum is:', options: ['₹600', '₹550', '₹650', '₹500'], answer: 0 }
          ]
        },
        {
          id: 'si-basics-mod3',
          title: 'Module 3',
          questions: [
            { q: 'At what rate does a sum double in 10 years at SI?', options: ['10%', '5%', '12%', '8%'], answer: 0 },
            { q: 'If SI on a sum for 3 years at 8% is ₹360, the sum is:', options: ['₹1500', '₹1200', '₹1800', '₹2000'], answer: 0 },
            { q: 'A sum doubles in 6 years at SI. In how many years will it treble?', options: ['12 years', '9 years', '15 years', '18 years'], answer: 0 },
            { q: 'Find the difference between SI at 6% and 8% on ₹2000 for 3 years:', options: ['₹120', '₹100', '₹80', '₹140'], answer: 0 },
            { q: 'A money lender lends ₹4000 at 5% SI. Find annual income:', options: ['₹200', '₹250', '₹150', '₹300'], answer: 0 },
            { q: 'SI on a sum for 2 years at 12% is ₹480. Find the sum:', options: ['₹2000', '₹2500', '₹1800', '₹2200'], answer: 0 },
            { q: 'Find the rate if ₹3000 amounts to ₹4500 in 5 years at SI:', options: ['10%', '8%', '12%', '6%'], answer: 0 },
            { q: 'In what time will ₹6000 amount to ₹7800 at 5% SI?', options: ['6 years', '5 years', '7 years', '4 years'], answer: 0 },
            { q: 'A sum triples in 16 years at SI. Find rate:', options: ['12.5%', '10%', '15%', '8%'], answer: 0 },
            { q: 'Find SI on ₹1800 at 7.5% for 2 years:', options: ['₹270', '₹250', '₹300', '₹290'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'ci-basics',
      title: 'Compound Interest',
      groups: [
        {
          id: 'ci-basics-mod1',
          title: 'Module 1',
          questions: [
            { q: 'CI on ₹1000 at 10% for 2 years is:', options: ['₹210', '₹200', '₹220', '₹190'], answer: 0 },
            { q: 'Amount on ₹5000 at 8% for 2 years compounded annually:', options: ['₹5832', '₹5400', '₹5800', '₹5600'], answer: 0 },
            { q: 'Find CI on ₹2000 at 5% for 2 years:', options: ['₹205', '₹200', '₹210', '₹195'], answer: 0 },
            { q: 'Amount on ₹8000 at 10% for 2 years compounded annually:', options: ['₹9680', '₹9600', '₹9800', '₹9500'], answer: 0 },
            { q: 'CI on ₹1500 at 8% for 2 years:', options: ['₹249.60', '₹240', '₹260', '₹230'], answer: 0 },
            { q: 'Find amount on ₹6000 at 12% for 2 years compounded annually:', options: ['₹7526.40', '₹7440', '₹7600', '₹7200'], answer: 0 },
            { q: 'CI on ₹10000 at 10% for 2 years:', options: ['₹2100', '₹2000', '₹2200', '₹1900'], answer: 0 },
            { q: 'Amount on ₹4000 at 6% for 2 years compounded annually:', options: ['₹4494.40', '₹4480', '₹4500', '₹4400'], answer: 0 },
            { q: 'Find CI when P = ₹5000, R = 10%, T = 2 years:', options: ['₹1050', '₹1000', '₹1100', '₹950'], answer: 0 },
            { q: 'Amount on ₹7500 at 8% for 2 years:', options: ['₹8748', '₹8700', '₹8800', '₹8600'], answer: 0 }
          ]
        },
        {
          id: 'ci-basics-mod2',
          title: 'Module 2',
          questions: [
            { q: 'CI - SI for ₹1000 at 10% for 2 years:', options: ['₹10', '₹20', '₹5', '₹15'], answer: 0 },
            { q: 'If CI for 2 years is ₹410 and rate is 5%, the principal is:', options: ['₹4000', '₹3500', '₹4500', '₹5000'], answer: 0 },
            { q: 'Find the difference between CI and SI on ₹2000 at 10% for 2 years:', options: ['₹20', '₹10', '₹25', '₹15'], answer: 0 },
            { q: 'If CI for 2 years at 8% is ₹832, find principal:', options: ['₹5000', '₹4800', '₹5200', '₹6000'], answer: 0 },
            { q: 'Difference between CI and SI on ₹5000 at 12% for 2 years:', options: ['₹72', '₹60', '₹84', '₹96'], answer: 0 },
            { q: 'Find CI - SI on ₹8000 at 5% for 3 years:', options: ['₹61', '₹50', '₹70', '₹55'], answer: 0 },
            { q: 'The difference between CI and SI on a sum at 10% for 2 years is ₹100. Sum is:', options: ['₹10000', '₹8000', '₹12000', '₹15000'], answer: 0 },
            { q: 'CI - SI for ₹6000 at 8% for 2 years:', options: ['₹38.40', '₹45', '₹30', '₹50'], answer: 0 },
            { q: 'Find CI - SI on ₹12000 at 6% for 2 years:', options: ['₹43.20', '₹50', '₹35', '₹55'], answer: 0 },
            { q: 'If the difference between CI and SI for 2 years at 4% is ₹20, principal is:', options: ['₹12500', '₹10000', '₹15000', '₹8000'], answer: 0 }
          ]
        },
        {
          id: 'ci-basics-mod3',
          title: 'Module 3',
          questions: [
            { q: 'A sum triples in 5 years at SI. Rate % is:', options: ['40%', '30%', '50%', '20%'], answer: 0 },
            { q: 'Find the amount on ₹10000 at 10% for 3 years compounded annually:', options: ['₹13310', '¥13000', '₹13100', '₹13500'], answer: 0 },
            { q: 'CI on ₹8000 at 10% for 3 years:', options: ['₹2648', '₹2400', '₹2800', '₹2500'], answer: 0 },
            { q: 'If rate is 20% per annum compounded half-yearly, effective annual rate is:', options: ['21%', '20%', '22%', '19%'], answer: 0 },
            { q: 'Find principal if CI for 2 years at 10% is ₹630:', options: ['₹3000', '₹3500', '₹2500', '₹4000'], answer: 0 },
            { q: 'What sum becomes ₹6655 at 10% for 3 years compounded annually?', options: ['₹5000', '₹5500', '₹6000', '₹4500'], answer: 0 },
            { q: 'Find the CI on ₹10000 at 8% for 2 years compounded half-yearly:', options: ['₹1698.56', '₹1600', '₹1700', '₹1750'], answer: 0 },
            { q: 'Amount on ₹20000 at 20% for 1 year compounded half-yearly:', options: ['₹24200', '₹24000', '₹24400', '₹23800'], answer: 0 },
            { q: 'Find the compound interest on ₹12000 at 10% for 2 years:', options: ['₹2520', '₹2400', '₹2600', '₹2450'], answer: 0 },
            { q: 'A sum doubles in 5 years at CI. In 15 years it becomes:', options: ['8 times', '6 times', '10 times', '16 times'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
