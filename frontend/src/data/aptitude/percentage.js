export const percentageModule = {
  id: 'percentage',
  title: 'Percentage',
  icon: '💯',
  subModules: [
    {
      id: 'pct-basics',
      title: 'Basic Percentage',
      groups: [
        {
          id: 'pct-basics-mod1',
          title: 'Module 1',
          questions: [
            { q: '25% of 240 is:', options: ['60', '50', '70', '40'], answer: 0 },
            { q: 'What % of 80 is 20?', options: ['25%', '20%', '30%', '15%'], answer: 0 },
            { q: 'What is 20% of 150?', options: ['30', '25', '20', '35'], answer: 0 },
            { q: 'Find 15% of 200:', options: ['30', '25', '35', '40'], answer: 0 },
            { q: 'What is 12.5% of 800?', options: ['100', '80', '120', '90'], answer: 0 },
            { q: 'Express 1/4 as a percentage:', options: ['25%', '50%', '75%', '20%'], answer: 0 },
            { q: 'What percent of 60 is 15?', options: ['25%', '20%', '30%', '15%'], answer: 0 },
            { q: 'Find 8% of 625:', options: ['50', '40', '60', '55'], answer: 0 },
            { q: 'What is 40% of 450?', options: ['180', '160', '200', '140'], answer: 0 },
            { q: 'Express 0.05 as a percentage:', options: ['5%', '0.5%', '50%', '0.05%'], answer: 0 }
          ]
        },
        {
          id: 'pct-basics-mod2',
          title: 'Module 2',
          questions: [
            { q: 'If 75% of a number is 300, the number is:', options: ['400', '350', '450', '500'], answer: 0 },
            { q: '0.01% of 10,000 is:', options: ['1', '10', '0.1', '100'], answer: 0 },
            { q: 'What is 125% of 80?', options: ['100', '90', '120', '110'], answer: 0 },
            { q: 'If 30% of a number is 90, the number is:', options: ['300', '270', '600', '450'], answer: 0 },
            { q: 'What percent of 200 is 50?', options: ['25%', '20%', '30%', '40%'], answer: 0 },
            { q: 'Find 150% of 60:', options: ['90', '80', '120', '100'], answer: 0 },
            { q: 'What is 33.33% of 900?', options: ['300', '250', '350', '400'], answer: 0 },
            { q: 'If x% of 400 = 60, find x:', options: ['15', '12', '18', '20'], answer: 0 },
            { q: 'What is 7.5% of 400?', options: ['30', '35', '20', '25'], answer: 0 },
            { q: 'Express 3/8 as a percentage:', options: ['37.5%', '35%', '40%', '32.5%'], answer: 0 }
          ]
        },
        {
          id: 'pct-basics-mod3',
          title: 'Module 3',
          questions: [
            { q: 'Express 3/5 as percentage:', options: ['60%', '75%', '40%', '80%'], answer: 0 },
            { q: 'What is 10% of 10% of 400?', options: ['4', '40', '16', '8'], answer: 0 },
            { q: 'If A is 20% more than B, what percent is B less than A?', options: ['16.67%', '20%', '25%', '33.33%'], answer: 0 },
            { q: 'What percent of 5 is 0.5?', options: ['10%', '5%', '15%', '20%'], answer: 0 },
            { q: 'Find the value of 60% of 120% of 50:', options: ['36', '42', '48', '54'], answer: 0 },
            { q: 'If a number increases from 80 to 100, the percentage increase is:', options: ['25%', '20%', '30%', '15%'], answer: 0 },
            { q: 'What is 0.2% of 5000?', options: ['10', '20', '100', '50'], answer: 0 },
            { q: 'Express 1.2 as a percentage:', options: ['120%', '12%', '0.12%', '1.2%'], answer: 0 },
            { q: 'If x is 10% of 500 and y is 15% of 300, find x + y:', options: ['95', '85', '105', '90'], answer: 0 },
            { q: 'What percentage of 1 hour is 36 minutes?', options: ['60%', '40%', '50%', '65%'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'pct-profit-loss',
      title: 'Profit, Loss & Discount',
      groups: [
        {
          id: 'pct-profit-loss-mod1',
          title: 'Module 1',
          questions: [
            { q: 'A shirt costing ₹500 is sold at ₹400. Loss % is:', options: ['20%', '25%', '15%', '10%'], answer: 0 },
            { q: 'If SP = ₹180 and profit = 20%, CP is:', options: ['₹150', '₹144', '₹160', '₹120'], answer: 0 },
            { q: 'A TV costing ₹8000 is sold at ₹9200. Profit % is:', options: ['15%', '20%', '12%', '10%'], answer: 0 },
            { q: 'If CP = ₹250 and SP = ₹200, loss % is:', options: ['20%', '25%', '15%', '10%'], answer: 0 },
            { q: 'A vendor sells at a profit of 8%. If CP is ₹500, SP is:', options: ['₹540', '₹580', '₹520', '₹560'], answer: 0 },
            { q: 'Find profit % when CP = ₹200 and SP = ₹260:', options: ['30%', '25%', '20%', '35%'], answer: 0 },
            { q: 'An article costing ₹600 is sold at 10% profit. SP is:', options: ['₹660', '₹650', '₹680', '₹640'], answer: 0 },
            { q: 'If loss = 12% and CP = ₹1200, SP is:', options: ['₹1056', '₹1080', '₹1100', '₹1020'], answer: 0 },
            { q: 'By selling a book at ₹144, a man loses 10%. CP is:', options: ['₹160', '₹158', '₹150', '₹155'], answer: 0 },
            { q: 'A trader gains 15% on an item. If CP is ₹400, SP is:', options: ['₹460', '₹450', '₹480', '₹440'], answer: 0 }
          ]
        },
        {
          id: 'pct-profit-loss-mod2',
          title: 'Module 2',
          questions: [
            { q: 'A 20% discount on ₹1500 gives sale price of:', options: ['₹1200', '₹1350', '₹1250', '₹1300'], answer: 0 },
            { q: 'Two successive discounts of 10% and 20% are equal to a single discount of:', options: ['28%', '30%', '25%', '32%'], answer: 0 },
            { q: 'A shop offers 15% discount. If MP is ₹600, SP is:', options: ['₹510', '₹520', '₹530', '₹490'], answer: 0 },
            { q: 'What is a single discount equivalent to 20% and 10%?', options: ['28%', '30%', '25%', '18%'], answer: 0 },
            { q: 'After a 25% discount, an item sells for ₹375. MP is:', options: ['₹500', '₹400', '₹550', '₹450'], answer: 0 },
            { q: 'MP = ₹1200, discount = 30%. SP is:', options: ['₹840', '₹850', '₹800', '₹860'], answer: 0 },
            { q: 'Two discounts of 15% and 10% are equal to a single discount of:', options: ['23.5%', '25%', '20%', '24%'], answer: 0 },
            { q: 'A dealer allows 12% discount. If MP is ₹2500, SP is:', options: ['₹2200', '₹2250', '₹2400', '₹2150'], answer: 0 },
            { q: 'Find a single discount equivalent to 30% and 10%:', options: ['37%', '40%', '35%', '33%'], answer: 0 },
            { q: 'After discount of 20%, a fan is sold at ₹1600. MP is:', options: ['₹2000', '₹1800', '₹2200', '₹2500'], answer: 0 }
          ]
        },
        {
          id: 'pct-profit-loss-mod3',
          title: 'Module 3',
          questions: [
            { q: 'If CP = ₹80 and gain = 12.5%, SP is:', options: ['₹90', '₹85', '₹95', '₹100'], answer: 0 },
            { q: 'A man buys 2 items for ₹400 each. Sells one at 10% profit, other at 10% loss. Overall:', options: ['No profit no loss', 'Profit ₹10', 'Loss ₹10', 'Profit ₹20'], answer: 0 },
            { q: 'If CP of 12 items equals SP of 10 items, profit % is:', options: ['20%', '16.67%', '25%', '15%'], answer: 0 },
            { q: 'A shopkeeper marks goods 40% above CP and gives 10% discount. Profit % is:', options: ['26%', '30%', '28%', '24%'], answer: 0 },
            { q: 'By selling an item at ₹450, a trader loses 10%. Find CP:', options: ['₹500', '₹480', '₹550', '₹495'], answer: 0 },
            { q: 'A merchant sells at 15% profit. If he had bought at 10% less and sold at ₹30 more, profit would be 30%. Find CP:', options: ['₹200', '₹250', '₹180', '₹220'], answer: 0 },
            { q: 'If SP = ₹300 and loss = 25%, CP is:', options: ['₹400', '₹375', '₹350', '₹425'], answer: 0 },
            { q: 'A man sold two articles for ₹1250 each. One at 20% profit, other at 20% loss. Overall profit/loss:', options: ['Loss ₹104.17', 'Profit ₹100', 'No loss', 'Loss ₹50'], answer: 0 },
            { q: 'A dealer sells a TV for ₹18000 at a profit of 20%. Find CP:', options: ['₹15000', '₹16000', '₹14400', '₹15500'], answer: 0 },
            { q: 'If CP = ₹500 and overheads = ₹50 and SP = ₹660, profit % is:', options: ['20%', '15%', '25%', '18%'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
