export const timeWorkModule = {
  id: 'time-work',
  title: 'Time & Work',
  icon: '⚙️',
  subModules: [
    {
      id: 'tw-basics',
      title: 'Basic Time & Work',
      groups: [
        {
          id: 'tw-basics-mod1',
          title: 'Module 1',
          questions: [
            { q: 'A does a work in 10 days, B in 15 days. Together they finish in:', options: ['6 days', '5 days', '7 days', '8 days'], answer: 0 },
            { q: 'A is twice as efficient as B. A takes 20 days less. Days taken by A:', options: ['20', '15', '25', '30'], answer: 0 },
            { q: 'A can do work in 12 days, B in 8 days. Together in how many days:', options: ['4.8', '5', '6', '7'], answer: 0 },
            { q: 'A finishes work in 15 days and B in 20 days. Together in:', options: ['60/7 days', '8 days', '10 days', '12 days'], answer: 0 },
            { q: 'A can complete work in 18 days, B in 12 days. Together in:', options: ['7.2 days', '8 days', '6 days', '9 days'], answer: 0 },
            { q: 'If A does 1/3 of work in 4 days, A takes how many days for full work:', options: ['12', '10', '15', '16'], answer: 0 },
            { q: 'A can do work in 25 days and B in 20 days. Together in:', options: ['100/9 days', '12 days', '15 days', '11 days'], answer: 0 },
            { q: 'A takes 30 days and B takes 20 days to finish a task. Together in:', options: ['12 days', '15 days', '10 days', '14 days'], answer: 0 },
            { q: 'A can do work in 8 days. He works for 2 days and then B joins. They finish in 4 more days. B alone:', options: ['16 days', '12 days', '20 days', '24 days'], answer: 0 },
            { q: 'A is 3 times as efficient as B. B takes 20 days. Together in:', options: ['5 days', '6 days', '8 days', '4 days'], answer: 0 }
          ]
        },
        {
          id: 'tw-basics-mod2',
          title: 'Module 2',
          questions: [
            { q: 'Pipes A and B fill a tank in 6 and 8 hours. Together they fill in:', options: ['24/7 h', '7 h', '5 h', '10/3 h'], answer: 0 },
            { q: '4 men or 6 women can do a work in 12 days. 6 men and 6 women in:', options: ['4.8 days', '5 days', '6 days', '7.2 days'], answer: 0 },
            { q: 'Pipe A fills in 5 hours, B in 10 hours. Together:', options: ['10/3 h', '4 h', '7.5 h', '6 h'], answer: 0 },
            { q: 'A tank is filled by pipe A in 12 hours and emptied by pipe B in 8 hours. Both open, emptying time:', options: ['24 h', '16 h', '20 h', '12 h'], answer: 0 },
            { q: 'Pipe A fills in 15 min, B in 20 min, C empties in 60 min. Together fill time:', options: ['10 min', '12 min', '15 min', '8 min'], answer: 0 },
            { q: '3 pipes fill tank in 6, 8, 12 hours. All together:', options: ['26/6 h', '4 h', '3 h', '5 h'], answer: 0 },
            { q: 'A and B fill a tank in 10 and 15 hours. C empties in 12 hours. All open:', options: ['40 h', '30 h', '25 h', '36 h'], answer: 0 },
            { q: 'Pipe A fills in 6 hours, B in 8 hours, C empties in 12 hours. Together fill:', options: ['8 h', '6 h', '10 h', '12 h'], answer: 0 },
            { q: '30 workers can do work in 20 days. 5 workers leave after 10 days. Remaining work:', options: ['14 days', '15 days', '12 days', '16 days'], answer: 0 },
            { q: 'Pipe A fills 1/4 tank in 1 hour. Pipe B fills 1/5 tank in 1 hour. Together fill:', options: ['20/9 h', '4 h', '5 h', '3 h'], answer: 0 }
          ]
        },
        {
          id: 'tw-basics-mod3',
          title: 'Module 3',
          questions: [
            { q: 'A can do 1/3 of work in 5 days. B can do 2/5 in 10 days. Together in:', options: ['9.375 days', '8 days', '10 days', '7.5 days'], answer: 0 },
            { q: 'A can do work in 10 days. He works for 4 days and B joins. They finish in 2 more days. B alone:', options: ['12 days', '10 days', '15 days', '8 days'], answer: 0 },
            { q: 'A and B do work in 8 days. B alone takes 12 days. A alone in:', options: ['24 days', '20 days', '16 days', '18 days'], answer: 0 },
            { q: 'A is 4 times more efficient than B. A takes 12 days. B takes:', options: ['48 days', '36 days', '40 days', '44 days'], answer: 0 },
            { q: 'A and B can do work in 6 days. A takes 10 days alone. B alone in:', options: ['15 days', '12 days', '18 days', '20 days'], answer: 0 },
            { q: '15 men can do work in 20 days. 20 men in:', options: ['15 days', '10 days', '12 days', '16 days'], answer: 0 },
            { q: 'If 8 workers can build a wall in 10 days, 16 workers in:', options: ['5 days', '4 days', '6 days', '8 days'], answer: 0 },
            { q: 'A can do work in 20 days, B in 30 days, C in 60 days. All together in:', options: ['10 days', '12 days', '15 days', '8 days'], answer: 0 },
            { q: 'A and B together can complete work in 20 days. B and C in 24 days. A and C in 30 days. All three in:', options: ['16 days', '12 days', '20 days', '15 days'], answer: 0 },
            { q: '20 men finish work in 30 days. After 15 days, 10 more join. Total days:', options: ['20 days', '18 days', '22 days', '24 days'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'tw-wages',
      title: 'Work & Wages',
      groups: [
        {
          id: 'tw-wages-mod1',
          title: 'Module 1',
          questions: [
            { q: 'A, B, C together earn ₹600 in 5 days. A and B earn ₹200 in 5 days. C\'s daily wage:', options: ['₹80', '₹60', '₹100', '₹120'], answer: 0 },
            { q: 'A and B together do work in 12 days, B and C in 15, A and C in 20. All together in:', options: ['10 days', '8 days', '12 days', '9 days'], answer: 0 },
            { q: 'If total wages ₹5000 for 10 days. A and B together earn ₹2000 in 10 days. C\'s share:', options: ['₹3000', '₹2500', '₹2000', '₹3500'], answer: 0 },
            { q: 'A does work in 8 days, B in 12 days. Total wages ₹5200. A\'s share:', options: ['₹3120', '₹2080', '₹2600', '₹3500'], answer: 0 },
            { q: 'A and B complete work for ₹600. A can do it in 8 days, B in 12 days. A\'s share:', options: ['₹360', '₹240', '₹300', '₹400'], answer: 0 },
            { q: '3 workers A, B, C complete work for ₹5400. A takes 10 days, B in 12, C in 15. C\'s share:', options: ['₹1200', '₹1500', '₹1800', '₹900'], answer: 0 },
            { q: 'A and B earn ₹1680 for work in 7 days. A alone takes 14 days. B\'s daily wage:', options: ['₹120', '₹100', '₹80', '₹140'], answer: 0 },
            { q: 'A can finish work in 10 days, B in 15 days. They finish together and earn ₹3500. A gets:', options: ['₹2100', '₹1400', '₹1750', '₹2500'], answer: 0 },
            { q: 'Wages ₹4800. A and B together finish in 8 days. B alone takes 24 days. A\'s share:', options: ['₹3600', '₹1200', '₹2400', '₹2800'], answer: 0 },
            { q: 'If A earns ₹200/day and B earns ₹150/day. They work for 4 days. Total wages:', options: ['₹1400', '₹1200', '₹1600', '₹1000'], answer: 0 }
          ]
        },
        {
          id: 'tw-wages-mod2',
          title: 'Module 2',
          questions: [
            { q: 'If 5 men or 7 women earn ₹1050 in 6 days, 7 men and 5 women earn in 8 days:', options: ['₹3080', '₹2800', '₹3500', '₹3200'], answer: 0 },
            { q: 'A is thrice as good as B. Together they finish in 15 days. B alone takes:', options: ['60 days', '45 days', '30 days', '50 days'], answer: 0 },
            { q: 'A can do work in 10 days at ₹150/day. If work is done in 5 days, find daily wage needed:', options: ['₹300', '₹250', '₹200', '₹350'], answer: 0 },
            { q: '10 men earn ₹2000 in 10 days. How much will 20 men earn in 5 days:', options: ['₹2000', '₹2500', '₹1500', '₹3000'], answer: 0 },
            { q: 'A earns ₹80/day, B ₹60/day. They do work in 12 days. Total wages ₹1680. C joins. Find C\'s share:', options: ['₹240', '₹360', '₹480', '₹200'], answer: 0 },
            { q: 'If 8 workers earn ₹4800 in 6 days, how much do 6 workers earn in 8 days:', options: ['₹4800', '₹4000', '₹3600', '₹5400'], answer: 0 },
            { q: 'A takes 20 days, B takes 30 days. They work together. If total wages ₹5000, A\'s share:', options: ['₹3000', '₹2000', '₹2500', '₹3500'], answer: 0 },
            { q: 'A and B complete work for ₹1200. A takes 6 days, B takes 12 days. Difference in shares:', options: ['₹400', '₹300', '₹500', '₹200'], answer: 0 },
            { q: 'A can do work in 5 days, B in 7 days. C helps and they finish in 3 days. If C earns ₹180/day, total wages:', options: ['₹1500', '₹1800', '₹2100', '₹1200'], answer: 0 },
            { q: '5 men earn ₹1500 in 6 days. How much do 10 men earn in 4 days:', options: ['₹2000', '₹2500', '₹3000', '₹1500'], answer: 0 }
          ]
        },
        {
          id: 'tw-wages-mod3',
          title: 'Module 3',
          questions: [
            { q: 'Pipe A fills in 20 min, B empties in 30 min. If both open, tank fills in:', options: ['60 min', '50 min', '40 min', '30 min'], answer: 0 },
            { q: 'Pipe A fills in 12 min, B in 18 min, C empties in 36 min. All open fill time:', options: ['12 min', '8 min', '15 min', '18 min'], answer: 0 },
            { q: 'A fills tank in 10 hours. B fills in 15 hours. C empties in 12 hours. Together:', options: ['60/7 h', '8 h', '10 h', '12 h'], answer: 0 },
            { q: 'Pipe A can fill a tank in 8 hours. B fills in 12 hours. C empties in 24 hours. Time to fill:', options: ['8 h', '6 h', '10 h', '12 h'], answer: 0 },
            { q: 'Inlet pipe fills in 6 hours. Outlet pipe empties in 10 hours. Tank empty. Both open, fill time:', options: ['15 hours', '12 hours', '18 hours', '20 hours'], answer: 0 },
            { q: 'Pipe A fills 1/3 tank in 1 hour, B fills 1/4 in 1 hour. Together time to fill:', options: ['12/7 h', '3 h', '4 h', '7/2 h'], answer: 0 },
            { q: 'A takes 6 days, B takes 8 days. C gets ₹560 for 2 days work. Total wages:', options: ['₹1680', '₹1400', '₹1960', '₹1200'], answer: 0 },
            { q: 'A can do work in 20 days. He works alone for 5 days, then B joins. They finish in 5 more days. B alone:', options: ['20 days', '15 days', '25 days', '30 days'], answer: 0 },
            { q: 'A and B together earn ₹2200 for 10 days work. A earns ₹50 more per day than B. B\'s daily wage:', options: ['₹97.50', '₹100', '₹150', '₹80'], answer: 0 },
            { q: 'Pipe A fills in 5 hours, B empties in 10 hours, C empties in 15 hours. All open, fill time:', options: ['30 hours', '20 hours', '25 hours', '35 hours'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
