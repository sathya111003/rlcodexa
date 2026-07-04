export const dataInterpretationModule = {
  id: 'data-interpretation',
  title: 'Data Interpretation',
  icon: '📊',
  subModules: [
    {
      id: 'di-tables',
      title: 'Tables & Charts',
      groups: [
        {
          id: 'di-tables-mod1',
          title: 'Module 1',
          questions: [
            { q: 'A table shows 2018: 120, 2019: 150, 2020: 180. 2019-2020 growth %:', options: ['20%', '25%', '15%', '30%'], answer: 0 },
            { q: 'In a pie chart, angle of 25% is:', options: ['90°', '45°', '60°', '120°'], answer: 0 },
            { q: 'A table shows Sales: Jan=100, Feb=120, Mar=110. Average monthly sales:', options: ['110', '115', '120', '105'], answer: 0 },
            { q: 'From 2018(100) to 2020(150), 2-year growth %:', options: ['50%', '33.3%', '66.7%', '40%'], answer: 0 },
            { q: 'A pie chart has sectors 30%, 25%, 20%, 25%. Angle of smallest sector:', options: ['72°', '90°', '108°', '60°'], answer: 0 },
            { q: 'Table: A=50, B=75, C=60, D=90. What fraction is C of total:', options: ['20%', '15%', '25%', '30%'], answer: 0 },
            { q: 'If 2019 sales are ₹150L and 2020 sales are ₹180L, absolute increase:', options: ['₹30L', '₹25L', '₹35L', '₹20L'], answer: 0 },
            { q: 'A pie chart has 5 equal sectors. Each sector angle:', options: ['72°', '60°', '90°', '45°'], answer: 0 },
            { q: 'Table: Q1=200, Q2=250, Q3=300. Q2 as % of Q3:', options: ['83.33%', '80%', '75%', '90%'], answer: 0 },
            { q: 'From 2019(120) to 2020(150), percentage increase:', options: ['25%', '20%', '30%', '15%'], answer: 0 }
          ]
        },
        {
          id: 'di-tables-mod2',
          title: 'Module 2',
          questions: [
            { q: 'A bar graph shows sales: 40, 60, 80, 100. Average sales:', options: ['70', '60', '80', '75'], answer: 0 },
            { q: 'Number of students: 2018(200), 2019(250), 2020(300). % increase 2018-2020:', options: ['50%', '33.3%', '40%', '25%'], answer: 0 },
            { q: 'A table: Jan=200, Feb=240, Mar=180. Which month shows highest decline:', options: ['Feb-Mar', 'Jan-Feb', 'No decline', 'Jan-Mar'], answer: 0 },
            { q: 'Pie chart: 30% on food, 20% on rent, 50% on other. If total income ₹60000, food expense:', options: ['₹18000', '₹12000', '₹24000', '₹30000'], answer: 0 },
            { q: 'Bar graph: A=100, B=150, C=200, D=50. Ratio A:B:', options: ['2:3', '3:2', '1:2', '4:3'], answer: 0 },
            { q: 'If production increased from 400 to 500, growth rate:', options: ['25%', '20%', '30%', '35%'], answer: 0 },
            { q: 'Table shows employees: Dept1=40, Dept2=60, Dept3=80. Total:', options: ['180', '150', '160', '200'], answer: 0 },
            { q: 'From a bar graph, values are 10, 20, 30, 40. Median value:', options: ['25', '20', '30', '35'], answer: 0 },
            { q: 'Pie chart: IT=40%, HR=20%, Sales=30%, Admin=10%. Angle of IT:', options: ['144°', '120°', '180°', '90°'], answer: 0 },
            { q: 'A shows 2019: 180, 2020: 210. Growth rate:', options: ['16.67%', '15%', '20%', '12%'], answer: 0 }
          ]
        },
        {
          id: 'di-tables-mod3',
          title: 'Module 3',
          questions: [
            { q: 'Table: 2018=100, 2019=130, 2020=120. Overall 2-year change:', options: ['20%', '25%', '15%', '30%'], answer: 0 },
            { q: 'Pie chart: A=120°, B=90°, C=150°. Percentage of B:', options: ['25%', '20%', '33.3%', '30%'], answer: 0 },
            { q: 'Bar graph: P1=50, P2=75, P3=100, P4=125. Average:', options: ['87.5', '80', '90', '95'], answer: 0 },
            { q: 'If budget is ₹50000 and chart shows 40% food, 30% rent, 30% other, rent amount:', options: ['₹15000', '₹20000', '₹10000', '₹12000'], answer: 0 },
            { q: 'Sales: A=200, B=300. A is what % of B:', options: ['66.67%', '60%', '75%', '70%'], answer: 0 },
            { q: 'From bar graph values 80, 90, 100, 110, range:', options: ['30', '40', '20', '50'], answer: 0 },
            { q: 'Pie chart sectors: 90°, 120°, 150°. Largest sector %:', options: ['41.67%', '33.33%', '25%', '50%'], answer: 0 },
            { q: 'Table: Income Q1=500, Q2=600, Q3=450, Q4=550. Total annual:', options: ['2100', '2000', '2200', '1900'], answer: 0 },
            { q: 'A table: 2018=200, 2019=260. Growth %:', options: ['30%', '25%', '20%', '35%'], answer: 0 },
            { q: 'Pie chart: Total=₹40000. Marketing=15%, R&D=25%. Difference:', options: ['₹4000', '₹5000', '₹3000', '₹6000'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'di-graphs',
      title: 'Graph Analysis',
      groups: [
        {
          id: 'di-graphs-mod1',
          title: 'Module 1',
          questions: [
            { q: 'Production: Jan(500), Feb(600), Mar(550). Feb-Mar change %:', options: ['-8.33%', '8.33%', '-9.09%', '9.09%'], answer: 0 },
            { q: 'If imports are 20% of exports, export:import = ?', options: ['5:1', '1:5', '4:1', '1:4'], answer: 0 },
            { q: 'Revenue Q1=200, Q2=250, Q3=300, Q4=350. Quarter with 20% growth:', options: ['Q2', 'Q3', 'Q4', 'None'], answer: 0 },
            { q: 'Production: A=100, B=120, C=150. B as % of C:', options: ['80%', '75%', '85%', '70%'], answer: 0 },
            { q: 'From a line graph, values: Jan=100, Feb=120, Mar=150. Average:', options: ['123.33', '120', '130', '140'], answer: 0 },
            { q: 'Production increased from 200 to 250 then to 300. Overall growth %:', options: ['50%', '40%', '60%', '30%'], answer: 0 },
            { q: 'If profit margin is 15% and revenue is ₹20000, profit:', options: ['₹3000', '₹2500', '₹3500', '₹2000'], answer: 0 },
            { q: 'Sales: Mon=50, Tue=70, Wed=60, Thu=80, Fri=90. Average daily sales:', options: ['70', '60', '75', '65'], answer: 0 },
            { q: 'Expenses: A=40%, B=30%, C=30%. If total ₹60000, C expense:', options: ['₹18000', '₹24000', '₹12000', '₹20000'], answer: 0 },
            { q: 'From graph: 2018=300, 2019=360, 2020=390. Growth 2019-2020:', options: ['8.33%', '10%', '12%', '15%'], answer: 0 }
          ]
        },
        {
          id: 'di-graphs-mod2',
          title: 'Module 2',
          questions: [
            { q: 'Line chart shows profit: 10, 20, 15, 25. Highest profit year exceeds lowest by:', options: ['150%', '100%', '200%', '50%'], answer: 0 },
            { q: 'Production: A=150, B=200. B exceeds A by what %:', options: ['33.33%', '25%', '40%', '50%'], answer: 0 },
            { q: 'Sales: Jan=100, Feb=130, Mar=120, Apr=150. Month with max increase:', options: ['Jan-Feb', 'Feb-Mar', 'Mar-Apr', 'Feb-Apr'], answer: 0 },
            { q: 'If total expenses ₹80000 and chart shows salary 50%, rent 20%, other 30%. Salary amount:', options: ['₹40000', '₹30000', '₹50000', '₹35000'], answer: 0 },
            { q: 'Stock: Mon=100, Tue=120, Wed=90, Thu=110, Fri=130. Range:', options: ['40', '30', '50', '20'], answer: 0 },
            { q: 'Revenue 2019=₹500L, 2020=₹600L. Growth rate:', options: ['20%', '15%', '25%', '30%'], answer: 0 },
            { q: 'From line graph: Jan=200, Feb=180, Mar=220, Apr=250. Jan to Apr growth:', options: ['25%', '20%', '30%', '15%'], answer: 0 },
            { q: 'If pie chart shows profit distribution: A=40%, B=35%, C=25%. A gets ₹4000. Total:', options: ['₹10000', '₹12000', '₹8000', '₹15000'], answer: 0 },
            { q: 'Production: Q1=100, Q2=120, Q3=90, Q4=150. Best quarter:', options: ['Q4', 'Q2', 'Q3', 'Q1'], answer: 0 },
            { q: 'If exports=₹200L and imports=₹150L, trade balance:', options: ['₹50L surplus', '₹50L deficit', '₹30L surplus', '₹30L deficit'], answer: 0 }
          ]
        },
        {
          id: 'di-graphs-mod3',
          title: 'Module 3',
          questions: [
            { q: 'A pie chart has 4 sectors with angles 90°, 120°, 80°, 70°. Largest sector %:', options: ['33.33%', '30%', '35%', '40%'], answer: 0 },
            { q: 'Sales 2019=₹400L, 2020=₹500L, 2021=₹550L. CAGR approximately:', options: ['17.08%', '15%', '20%', '25%'], answer: 0 },
            { q: 'Bar graph: A=100, B=200, C=150, D=50. B is what % of total:', options: ['40%', '35%', '45%', '50%'], answer: 0 },
            { q: 'If chart shows spending: Food=35%, Transport=15%, Others=50%. If total ₹60000, Transport:', options: ['₹9000', '₹12000', '₹21000', '₹15000'], answer: 0 },
            { q: 'Production: Jan(1000), Feb(1200), Mar(1100), Apr(1300). Overall average:', options: ['1150', '1100', '1200', '1250'], answer: 0 },
            { q: 'From pie chart: Sector A=126°, B=144°. B:A ratio:', options: ['4:5', '5:4', '3:4', '4:3'], answer: 0 },
            { q: 'If total ₹100000, pie chart shows 25% tax. Tax amount:', options: ['₹25000', '₹30000', '₹20000', '₹15000'], answer: 0 },
            { q: 'Stock: Jan=100, Feb=110, Mar=121. Compounded monthly growth:', options: ['10%', '11%', '9%', '12%'], answer: 0 },
            { q: 'Bar graph shows A=150, B=180, C=210, D=240. D exceeds A by:', options: ['60%', '50%', '40%', '70%'], answer: 0 },
            { q: 'Pie chart: 3 sectors with angles 100°, 120°, 140°. Middle sector %:', options: ['33.33%', '27.78%', '38.89%', '30%'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
