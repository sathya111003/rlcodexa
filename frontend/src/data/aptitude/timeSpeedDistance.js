export const timeSpeedDistanceModule = {
  id: 'time-speed-distance',
  title: 'Time, Speed & Distance',
  icon: '🚄',
  subModules: [
    {
      id: 'tsd-basics',
      title: 'Basic TSD',
      groups: [
        {
          id: 'tsd-basics-mod1',
          title: 'Module 1',
          questions: [
            { q: 'Speed of 60 km/h in m/s is:', options: ['16.67', '18', '20', '15'], answer: 0 },
            { q: 'Time to cover 150 km at 30 km/h:', options: ['5 h', '4 h', '6 h', '3 h'], answer: 0 },
            { q: 'Convert 72 km/h to m/s:', options: ['20 m/s', '18 m/s', '22 m/s', '15 m/s'], answer: 0 },
            { q: 'How long to cover 200 km at 50 km/h?', options: ['4 h', '5 h', '3 h', '6 h'], answer: 0 },
            { q: 'A car travels 240 km in 4 hours. Speed is:', options: ['60 km/h', '50 km/h', '70 km/h', '65 km/h'], answer: 0 },
            { q: 'Distance covered at 80 km/h in 3 hours:', options: ['240 km', '200 km', '260 km', '220 km'], answer: 0 },
            { q: 'Speed of 90 km/h in m/s is:', options: ['25 m/s', '20 m/s', '30 m/s', '22 m/s'], answer: 0 },
            { q: 'A cyclist covers 15 km in 45 minutes. Speed is:', options: ['20 km/h', '15 km/h', '18 km/h', '25 km/h'], answer: 0 },
            { q: 'Time taken to cover 360 km at 60 km/h:', options: ['6 h', '5 h', '7 h', '4 h'], answer: 0 },
            { q: 'An athlete runs 400 m in 50 s. Speed in km/h:', options: ['28.8', '30', '25', '32'], answer: 0 }
          ]
        },
        {
          id: 'tsd-basics-mod2',
          title: 'Module 2',
          questions: [
            { q: 'Distance covered at 20 m/s for 2 hours:', options: ['144 km', '120 km', '160 km', '100 km'], answer: 0 },
            { q: 'A train 200m long passes a pole in 10s. Speed is:', options: ['20 m/s', '18 m/s', '22 m/s', '15 m/s'], answer: 0 },
            { q: 'A person walks 5 km in 1 hour and cycles 15 km in 30 min. Average speed:', options: ['13.33 km/h', '15 km/h', '12 km/h', '14 km/h'], answer: 0 },
            { q: 'A man drives 60 km at 30 km/h and returns at 20 km/h. Average speed:', options: ['24 km/h', '25 km/h', '22 km/h', '20 km/h'], answer: 0 },
            { q: 'Distance covered by a train at 54 km/h in 30 min:', options: ['27 km', '25 km', '30 km', '32 km'], answer: 0 },
            { q: 'A bus travels 120 km at 40 km/h and then 80 km at 60 km/h. Average speed:', options: ['45 km/h', '48 km/h', '50 km/h', '42 km/h'], answer: 0 },
            { q: 'A car travels at 30 km/h for first 2 h and at 50 km/h for next 3 h. Average speed:', options: ['42 km/h', '40 km/h', '45 km/h', '38 km/h'], answer: 0 },
            { q: 'A person covers half distance at 40 km/h and other half at 60 km/h. Average speed:', options: ['48 km/h', '50 km/h', '45 km/h', '52 km/h'], answer: 0 },
            { q: 'A train 150m long crosses a signal pole in 7.5s. Speed in km/h:', options: ['72', '60', '80', '90'], answer: 0 },
            { q: 'How far does a car go at 45 km/h in 2 hours 40 minutes?', options: ['120 km', '130 km', '110 km', '140 km'], answer: 0 }
          ]
        },
        {
          id: 'tsd-basics-mod3',
          title: 'Module 3',
          questions: [
            { q: 'Walking at 3/4 of usual speed, a person is 20 min late. Usual time is:', options: ['60 min', '45 min', '30 min', '50 min'], answer: 0 },
            { q: 'A man walks at 5 km/h and reaches school 5 min late. At 6 km/h, reaches 5 min early. Distance:', options: ['5 km', '4 km', '6 km', '3 km'], answer: 0 },
            { q: 'A train travels at 45 km/h. How far in 36 minutes?', options: ['27 km', '30 km', '25 km', '32 km'], answer: 0 },
            { q: 'A car covers 300 km in 5 hours first half and 4 hours second half. Average speed:', options: ['33.33 km/h', '35 km/h', '30 km/h', '40 km/h'], answer: 0 },
            { q: 'A bus covers 180 km in 3 hours. If speed increased by 15 km/h, time saved:', options: ['40 min', '30 min', '45 min', '36 min'], answer: 0 },
            { q: 'Walking at 6 km/h, a man reaches his office in 2 h 15 min. Distance:', options: ['13.5 km', '12 km', '15 km', '14 km'], answer: 0 },
            { q: 'A man runs 500 m in 1 min 40 s. Speed in km/h:', options: ['18', '20', '15', '22'], answer: 0 },
            { q: 'A person covers 72 km at a speed of 48 km/h. Time taken:', options: ['1.5 h', '1 h', '2 h', '1.25 h'], answer: 0 },
            { q: 'By increasing speed by 20%, a person saves 20 min. Find original time:', options: ['120 min', '100 min', '90 min', '110 min'], answer: 0 },
            { q: 'A train takes 3 h to cover a distance at 60 km/h. If speed reduced by 20 km/h, time taken:', options: ['4.5 h', '4 h', '5 h', '3.5 h'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'tsd-trains',
      title: 'Trains & Platforms',
      groups: [
        {
          id: 'tsd-trains-mod1',
          title: 'Module 1',
          questions: [
            { q: 'Train 300m long at 72 km/h crosses a platform 200m in:', options: ['25 s', '20 s', '30 s', '35 s'], answer: 0 },
            { q: 'Two trains 200m and 300m run at 60 and 40 km/h towards each other. Time to cross:', options: ['18 s', '20 s', '15 s', '25 s'], answer: 0 },
            { q: 'A train 250m long at 54 km/h crosses a platform 350m long in:', options: ['40 s', '35 s', '45 s', '30 s'], answer: 0 },
            { q: 'A 240m train at 60 km/h crosses a pole in:', options: ['14.4 s', '15 s', '12 s', '16 s'], answer: 0 },
            { q: 'Two trains 150m and 200m run at 50 and 40 km/h in opposite directions. Time to cross:', options: ['14 s', '12 s', '16 s', '18 s'], answer: 0 },
            { q: 'A train 180m long at 90 km/h crosses a bridge 120m in:', options: ['12 s', '10 s', '15 s', '18 s'], answer: 0 },
            { q: 'A 120m train at 36 km/h crosses a signal in:', options: ['12 s', '10 s', '15 s', '8 s'], answer: 0 },
            { q: 'Train A 200m at 72 km/h overtakes Train B 160m at 54 km/h. Time to overtake:', options: ['72 s', '60 s', '80 s', '90 s'], answer: 0 },
            { q: 'A 300m train at 81 km/h crosses a tunnel in 30s. Tunnel length:', options: ['375 m', '400 m', '350 m', '425 m'], answer: 0 },
            { q: 'Two trains running opposite directions at 48 and 42 km/h cross each other in 12s. Sum of lengths:', options: ['300 m', '280 m', '320 m', '350 m'], answer: 0 }
          ]
        },
        {
          id: 'tsd-trains-mod2',
          title: 'Module 2',
          questions: [
            { q: 'A train crosses a man in 12s and a platform 150m in 27s. Train length is:', options: ['120 m', '150 m', '100 m', '180 m'], answer: 0 },
            { q: 'Two trains running same direction at 50 and 30 km/h. Faster crosses slower in 36s. Length of faster:', options: ['200 m', '180 m', '250 m', '150 m'], answer: 0 },
            { q: 'A train 220m long at 72 km/h crosses a bridge in 20s. Bridge length:', options: ['180 m', '200 m', '150 m', '220 m'], answer: 0 },
            { q: 'A man sitting in train A (72 km/h) sees train B (54 km/h opposite) pass in 10s. Length of train B:', options: ['350 m', '300 m', '400 m', '320 m'], answer: 0 },
            { q: 'Two trains 250m and 150m run at 72 and 36 km/h towards each other. Time to cross:', options: ['13.33 s', '15 s', '12 s', '14 s'], answer: 0 },
            { q: 'A 160m train at 54 km/h passes a platform in 24s. Platform length:', options: ['200 m', '180 m', '220 m', '240 m'], answer: 0 },
            { q: 'A 200m train running at 36 km/h overtakes another 300m train at 18 km/h. Time:', options: ['100 s', '80 s', '90 s', '110 s'], answer: 0 },
            { q: 'A train crosses a 400m platform in 30s and a signal in 15s. Train length:', options: ['400 m', '350 m', '450 m', '300 m'], answer: 0 },
            { q: 'Two trains 180m and 240m run at 40 and 50 km/h in opposite directions. Time to cross:', options: ['16.8 s', '18 s', '15 s', '20 s'], answer: 0 },
            { q: 'A train 150m long passes a bridge in 18s at 60 km/h. Bridge length:', options: ['150 m', '120 m', '180 m', '200 m'], answer: 0 }
          ]
        },
        {
          id: 'tsd-trains-mod3',
          title: 'Module 3',
          questions: [
            { q: 'A train passes a bridge 500m long in 30s and a signal in 10s. Train length:', options: ['250 m', '200 m', '300 m', '350 m'], answer: 0 },
            { q: 'A train 275m long at 60 km/h crosses a platform in 30s. Platform length:', options: ['225 m', '200 m', '250 m', '275 m'], answer: 0 },
            { q: 'Two trains of same length moving at 54 and 36 km/h cross each other in 30s. Length of each:', options: ['375 m', '350 m', '400 m', '300 m'], answer: 0 },
            { q: 'A train running at 72 km/h crosses a 250m platform in 25s. Train length:', options: ['250 m', '200 m', '300 m', '225 m'], answer: 0 },
            { q: 'A man in a 180m train sees another train pass in 9s. If trains run at 60 and 40 km/h in same direction, length of other:', options: ['50 m', '100 m', '80 m', '120 m'], answer: 0 },
            { q: 'A train passes a 600m long station in 40s and a signal in 15s. Train length:', options: ['360 m', '300 m', '400 m', '340 m'], answer: 0 },
            { q: 'Two trains 200m each run at 72 and 54 km/h towards each other. Time to cross:', options: ['11.43 s', '10 s', '12 s', '13 s'], answer: 0 },
            { q: 'A 240m train at 45 km/h crosses a bridge in 36s. Bridge length:', options: ['210 m', '250 m', '200 m', '225 m'], answer: 0 },
            { q: '100m train at 54 km/h overtakes 150m train at 36 km/h. Time:', options: ['50 s', '45 s', '55 s', '60 s'], answer: 0 },
            { q: 'A train 175m long crosses a 325m bridge at 60 km/h. Time taken:', options: ['30 s', '25 s', '35 s', '28 s'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'tsd-boats',
      title: 'Boats & Streams',
      groups: [
        {
          id: 'tsd-boats-mod1',
          title: 'Module 1',
          questions: [
            { q: 'Speed of boat in still water is 10 km/h and stream is 2 km/h. Downstream speed:', options: ['12 km/h', '8 km/h', '10 km/h', '14 km/h'], answer: 0 },
            { q: 'Upstream speed = 6 km/h, downstream = 10 km/h. Speed of boat in still water:', options: ['8 km/h', '7 km/h', '9 km/h', '6 km/h'], answer: 0 },
            { q: 'A boat goes 18 km downstream in 2 hours. Downstream speed:', options: ['9 km/h', '8 km/h', '10 km/h', '12 km/h'], answer: 0 },
            { q: 'Speed of boat in still water is 15 km/h. If stream speed is 3 km/h, downstream speed:', options: ['18 km/h', '12 km/h', '15 km/h', '20 km/h'], answer: 0 },
            { q: 'If upstream speed = 8 km/h and stream speed = 2 km/h, boat speed in still water:', options: ['10 km/h', '6 km/h', '8 km/h', '12 km/h'], answer: 0 },
            { q: 'A boat covers 20 km downstream in 2 h. If stream is 2 km/h, boat speed:', options: ['8 km/h', '10 km/h', '6 km/h', '12 km/h'], answer: 0 },
            { q: 'Downstream speed = 14 km/h, stream = 3 km/h. Upstream speed:', options: ['8 km/h', '11 km/h', '10 km/h', '9 km/h'], answer: 0 },
            { q: 'Boat speed = 12 km/h, upstream = 9 km/h. Stream speed:', options: ['3 km/h', '4 km/h', '2 km/h', '5 km/h'], answer: 0 },
            { q: 'A boat takes 3 h to go 30 km downstream. Downstream speed:', options: ['10 km/h', '12 km/h', '8 km/h', '15 km/h'], answer: 0 },
            { q: 'Stream speed is 1 km/h. Boat downstream speed is 11 km/h. Boat speed in still water:', options: ['10 km/h', '12 km/h', '9 km/h', '11 km/h'], answer: 0 }
          ]
        },
        {
          id: 'tsd-boats-mod2',
          title: 'Module 2',
          questions: [
            { q: 'A boat travels 24 km upstream in 4h and 36 km downstream in 3h. Speed of stream:', options: ['2 km/h', '3 km/h', '1 km/h', '4 km/h'], answer: 1 },
            { q: 'Speed of stream is 3 km/h. Downstream speed is 15 km/h. Speed upstream:', options: ['9 km/h', '12 km/h', '10 km/h', '8 km/h'], answer: 0 },
            { q: 'A boat goes 30 km upstream in 5 h and 44 km downstream in 4 h. Speed of boat:', options: ['8.5 km/h', '9 km/h', '8 km/h', '10 km/h'], answer: 0 },
            { q: 'Find stream speed if boat speed in still water = 15 km/h and upstream = 12 km/h:', options: ['3 km/h', '4 km/h', '2 km/h', '5 km/h'], answer: 0 },
            { q: 'A boat covers 48 km downstream in 4 h and 48 km upstream in 6 h. Boat speed:', options: ['10 km/h', '12 km/h', '8 km/h', '14 km/h'], answer: 0 },
            { q: 'If downstream speed is 3 times upstream, stream speed is what fraction of boat speed?', options: ['1/2', '1/3', '1/4', '2/3'], answer: 0 },
            { q: 'A boat takes 6 h to go 36 km upstream and 4 h for 36 km downstream. Find boat speed:', options: ['7.5 km/h', '8 km/h', '7 km/h', '6 km/h'], answer: 0 },
            { q: 'A man can row 10 km/h in still water. Stream speed is 2 km/h. Time to row 24 km downstream and back:', options: ['5 h', '6 h', '4 h', '7 h'], answer: 0 },
            { q: 'Boat speed in still water = 12 km/h, stream = 4 km/h. Time for 32 km downstream and 24 km upstream:', options: ['5 h', '6 h', '4 h', '7 h'], answer: 0 },
            { q: 'A boat takes total 10 h for 40 km downstream and 40 km upstream. If speed of boat is 9 km/h, stream speed:', options: ['3 km/h', '4 km/h', '2 km/h', '5 km/h'], answer: 0 }
          ]
        },
        {
          id: 'tsd-boats-mod3',
          title: 'Module 3',
          questions: [
            { q: 'A boat covers 12 km upstream in 3h and 20 km downstream in 2h. Boat speed:', options: ['7 km/h', '6 km/h', '8 km/h', '5 km/h'], answer: 0 },
            { q: 'A swimmer swims 12 km downstream in 2 h and 8 km upstream in 4 h. Find speed of stream:', options: ['2 km/h', '1 km/h', '3 km/h', '4 km/h'], answer: 0 },
            { q: 'A boat rows 16 km upstream in 4 h and 24 km downstream in 3 h. Speed of boat in still water:', options: ['6 km/h', '5 km/h', '7 km/h', '4 km/h'], answer: 0 },
            { q: 'If a man rows at 8 km/h in still water and stream is 2 km/h, time for 30 km downstream:', options: ['3 h', '4 h', '5 h', '2.5 h'], answer: 0 },
            { q: 'A boat goes 45 km downstream in 5 h. Same distance upstream takes 9 h. Stream speed:', options: ['2 km/h', '3 km/h', '4 km/h', '1 km/h'], answer: 0 },
            { q: 'A motorboat takes 6 h to go 48 km downstream and 8 h for the same distance upstream. Speed of boat:', options: ['7 km/h', '8 km/h', '6 km/h', '10 km/h'], answer: 0 },
            { q: 'The speed of a boat upstream is 8 km/h and downstream is 14 km/h. Speed of stream:', options: ['3 km/h', '2 km/h', '4 km/h', '5 km/h'], answer: 0 },
            { q: 'A man can row 6 km/h in still water. If stream speed is 2 km/h, how long for 12 km downstream and 12 km back?', options: ['4.5 h', '5 h', '6 h', '4 h'], answer: 0 },
            { q: 'A boat goes 12 km upstream in 2 h and 28 km downstream in 2 h. Boat speed:', options: ['10 km/h', '8 km/h', '12 km/h', '6 km/h'], answer: 0 },
            { q: 'Stream speed = 2 km/h. A boat takes 3 h to go 24 km downstream. Upstream speed:', options: ['4 km/h', '6 km/h', '5 km/h', '3 km/h'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
