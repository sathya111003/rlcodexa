export const profitLossModule = {
  id: 'profit-loss',
  title: 'Profit & Loss',
  icon: '💰',
  subModules: [
    {
      id: 'pl-basics',
      title: 'Basic P&L',
      groups: [
        {
          id: 'pl-basics-mod1',
          title: 'Module 1',
          questions: [
            { q: 'A vendor buys ₹1000 worth of goods and sells at ₹1200. Profit % is:', options: ['20%', '25%', '15%', '10%'], answer: 0 },
            { q: 'If SP = ₹250 and loss = 10%, CP is:', options: ['₹277.78', '₹275', '₹225', '₹300'], answer: 0 },
            { q: 'An article is bought for ₹400 and sold for ₹500. Profit %:', options: ['25%', '20%', '30%', '15%'], answer: 0 },
            { q: 'If CP = ₹800 and SP = ₹720, loss % is:', options: ['10%', '12%', '8%', '15%'], answer: 0 },
            { q: 'By selling for ₹600, a man gains 20%. CP is:', options: ['₹500', '₹480', '₹550', '₹520'], answer: 0 },
            { q: 'A shopkeeper buys for ₹50 and sells at ₹60. Gain %:', options: ['20%', '10%', '25%', '15%'], answer: 0 },
            { q: 'If CP = ₹1500 and loss = 5%, SP is:', options: ['₹1425', '₹1400', '₹1450', '₹1350'], answer: 0 },
            { q: 'A man sold a watch at ₹580 and lost 5%. CP is:', options: ['₹610.53', '₹600', '₹590', '₹605'], answer: 0 },
            { q: 'Find profit % if CP = ₹250 and SP = ₹325:', options: ['30%', '25%', '20%', '35%'], answer: 0 },
            { q: 'If SP = ₹1350 and profit = 8%, CP is:', options: ['₹1250', '₹1280', '₹1200', '₹1300'], answer: 0 }
          ]
        },
        {
          id: 'pl-basics-mod2',
          title: 'Module 2',
          questions: [
            { q: 'An item marked at ₹500 is sold for ₹425. Discount % is:', options: ['15%', '20%', '12%', '18%'], answer: 0 },
            { q: 'When CP = SP, there is:', options: ['No profit no loss', 'Profit', 'Loss', 'Cannot determine'], answer: 0 },
            { q: 'A trader marks goods 25% above CP and gives 10% discount. Profit %:', options: ['12.5%', '15%', '10%', '18%'], answer: 0 },
            { q: 'A discount of 15% is allowed on MP of ₹800. SP is:', options: ['₹680', '₹720', '₹650', '₹700'], answer: 0 },
            { q: 'MP = ₹2000, discount = 20%. SP is:', options: ['₹1600', '₹1800', '₹1500', '₹1400'], answer: 0 },
            { q: 'A shopkeeper gives a discount of 10% and still gains 20%. If CP is ₹500, MP is:', options: ['₹666.67', '₹650', '₹700', '₹625'], answer: 0 },
            { q: 'Find the discount % when MP = ₹400 and SP = ₹340:', options: ['15%', '20%', '12%', '18%'], answer: 0 },
            { q: 'If MP = ₹2500 and SP = ₹2000, discount % is:', options: ['20%', '25%', '15%', '30%'], answer: 0 },
            { q: 'A trader allows 12% discount on MP and still makes 10% profit. If CP is ₹440, MP is:', options: ['₹550', '₹500', '₹600', '₹525'], answer: 0 },
            { q: 'What is the discount amount on MP ₹1500 at 18% discount?', options: ['₹270', '₹300', '₹250', '₹320'], answer: 0 }
          ]
        },
        {
          id: 'pl-basics-mod3',
          title: 'Module 3',
          questions: [
            { q: 'A trader sells at 20% profit. If CP is ₹200, SP is:', options: ['₹240', '₹250', '₹220', '₹260'], answer: 0 },
            { q: 'If 20% profit is earned, the ratio of CP to SP is:', options: ['5:6', '6:5', '4:5', '5:4'], answer: 0 },
            { q: 'A man loses 10% by selling at ₹450. To gain 10%, SP should be:', options: ['₹550', '₹500', '₹600', '₹525'], answer: 0 },
            { q: 'If profit% = 25% and SP = ₹500, CP is:', options: ['₹400', '₹380', '₹420', '₹350'], answer: 0 },
            { q: 'By selling 20 items, a trader gains CP of 5 items. Gain %:', options: ['25%', '20%', '33.33%', '15%'], answer: 0 },
            { q: 'A dealer gains 25% by selling an item. If CP increases by 20%, what gain % to keep SP same?', options: ['4.17%', '5%', '10%', '6.25%'], answer: 0 },
            { q: 'If CP = ₹300 and profit = 12.5%, SP is:', options: ['₹337.50', '₹350', '₹325', '₹340'], answer: 0 },
            { q: 'A man sells an item at 15% profit. If he had sold at ₹60 more, profit would be 20%. Find CP:', options: ['₹1200', '₹1000', '₹1500', '₹800'], answer: 0 },
            { q: 'Find SP when CP = ₹250, profit = 8%:', options: ['₹270', '₹265', '₹260', '₹280'], answer: 0 },
            { q: 'If loss% = 8% and CP = ₹450, SP is:', options: ['₹414', '₹420', '₹410', '₹416'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'pl-advanced',
      title: 'Advanced P&L',
      groups: [
        {
          id: 'pl-advanced-mod1',
          title: 'Module 1',
          questions: [
            { q: 'A sells to B at 10% profit, B sells to C at 5% profit. If C pays ₹231, A\'s cost is:', options: ['₹200', '₹210', '₹220', '₹190'], answer: 0 },
            { q: 'By selling 8 articles, a trader gains CP of 2 articles. Gain % is:', options: ['25%', '20%', '16.67%', '30%'], answer: 0 },
            { q: 'A sells to B at 15% profit, B sells to C at 10% loss. If C pays ₹103.50, A\'s CP is:', options: ['₹100', '₹110', '₹105', '₹95'], answer: 0 },
            { q: 'If CP of 15 articles equals SP of 12 articles, profit %:', options: ['25%', '20%', '30%', '15%'], answer: 0 },
            { q: 'A shopkeeper marks goods 30% above CP and gives 10% discount. Profit %:', options: ['17%', '20%', '15%', '18%'], answer: 0 },
            { q: 'If SP of 16 items equals CP of 20 items, gain %:', options: ['25%', '20%', '30%', '15%'], answer: 0 },
            { q: 'A trader marks items 20% above CP and allows 10% discount. Find profit %:', options: ['8%', '10%', '12%', '15%'], answer: 0 },
            { q: 'If CP of 5 items equals SP of 4 items, find profit/loss %:', options: ['25% profit', '20% profit', '20% loss', '25% loss'], answer: 0 },
            { q: 'A dealer sells at 20% profit. Had he bought at 10% less and sold at ₹36 less, he would still gain 20%. Find CP:', options: ['₹300', '₹250', '₹200', '₹350'], answer: 0 },
            { q: 'A man sells two items at ₹800 each. One at 12% profit, other at 12% loss. Overall:', options: ['Loss ₹14.40', 'Profit ₹14.40', 'No gain', 'Loss ₹24'], answer: 0 }
          ]
        },
        {
          id: 'pl-advanced-mod2',
          title: 'Module 2',
          questions: [
            { q: 'A dishonest dealer sells goods at CP but uses 900g instead of 1kg. Profit % is:', options: ['11.11%', '10%', '12.5%', '9.09%'], answer: 0 },
            { q: 'If % profit = % of CP = % of SP, find the %:', options: ['0%', '50%', '100%', '25%'], answer: 0 },
            { q: 'A dishonest shopkeeper uses 800g weight instead of 1kg. His profit %:', options: ['25%', '20%', '30%', '22.5%'], answer: 0 },
            { q: 'A seller uses 750g instead of 1kg and claims to sell at CP. Profit %:', options: ['33.33%', '25%', '30%', '40%'], answer: 0 },
            { q: 'A dealer mixes 20% water in milk and sells at CP. Profit %:', options: ['25%', '20%', '16.67%', '30%'], answer: 0 },
            { q: 'If a dishonest trader uses 950g instead of 1kg, his profit% is:', options: ['5.26%', '5%', '6%', '4.76%'], answer: 0 },
            { q: 'A shopkeeper marks an item at 40% above CP and gives 10% discount. Profit %:', options: ['26%', '30%', '28%', '24%'], answer: 0 },
            { q: 'A trader marks goods 25% above CP and allows 15% discount. Find profit %:', options: ['6.25%', '10%', '8%', '12%'], answer: 0 },
            { q: 'By selling 18 items, a vendor gains CP of 3 items. Gain %:', options: ['16.67%', '20%', '15%', '18%'], answer: 0 },
            { q: 'A dishonest dealer uses 950gm for 1kg and claims to sell at CP. His profit is:', options: ['5.26%', '4.76%', '5%', '6.25%'], answer: 0 }
          ]
        },
        {
          id: 'pl-advanced-mod3',
          title: 'Module 3',
          questions: [
            { q: 'A man sold two articles for ₹500 each. One at 20% profit, other at 20% loss. Overall:', options: ['Loss ₹41.67', 'Profit ₹41.67', 'No loss no profit', 'Loss ₹50'], answer: 0 },
            { q: 'If a seller makes 20% profit on cost, his profit on SP is:', options: ['16.67%', '20%', '25%', '15%'], answer: 0 },
            { q: 'If profit is 25% of SP, profit % on CP is:', options: ['33.33%', '25%', '30%', '20%'], answer: 0 },
            { q: 'A person sells an article at 15% loss. If he had sold it at ₹150 more, he would gain 10%. Find CP:', options: ['₹600', '₹500', '₹750', '₹650'], answer: 0 },
            { q: 'If loss is 20% of SP, loss % on CP is:', options: ['16.67%', '20%', '25%', '12.5%'], answer: 0 },
            { q: 'A trader bought 150 kg of rice at ₹20/kg and sold at ₹25/kg. Profit %:', options: ['25%', '20%', '30%', '15%'], answer: 0 },
            { q: 'If a shopkeeper gives 2 items free on purchase of 10, discount % is:', options: ['16.67%', '20%', '15%', '18%'], answer: 0 },
            { q: 'A person buys 120 oranges at ₹6 each and sells at ₹7.50 each. Profit %:', options: ['25%', '20%', '30%', '15%'], answer: 0 },
            { q: 'If selling price is doubled, profit triples. Find profit %:', options: ['100%', '50%', '75%', '150%'], answer: 0 },
            { q: 'A man sells at 8% profit. If he had bought at 4% less and sold at ₹40 more, profit would be 20%. CP is:', options: ['₹500', '₹400', '₹600', '₹550'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
