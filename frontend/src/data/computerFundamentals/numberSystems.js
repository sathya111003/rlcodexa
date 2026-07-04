export const numberSystemsModule = {
  id: 'number-systems',
  title: 'Number Systems',
  icon: '🔢',
  subModules: [
    {
      id: 'binary-decimal',
      title: 'Binary & Decimal',
      groups: [
        {
          id: 'binary-decimal-g1',
          title: 'Module 1',
          questions: [
            { q: 'Binary system base is:', options: ['2', '8', '10', '16'], answer: 0 },
            { q: 'Decimal system base is:', options: ['10', '2', '8', '16'], answer: 0 },
            { q: 'Binary 1010 in decimal is:', options: ['10', '8', '12', '5'], answer: 0 },
            { q: 'Decimal 15 in binary is:', options: ['1111', '1010', '1100', '1001'], answer: 0 },
            { q: 'Bit stands for:', options: ['Binary digit', 'Byte digit', 'Basic unit', 'Big integer'], answer: 0 },
            { q: 'Byte consists of:', options: ['8 bits', '4 bits', '16 bits', '2 bits'], answer: 0 },
            { q: 'Nibble consists of:', options: ['4 bits', '8 bits', '2 bits', '16 bits'], answer: 0 },
            { q: 'Binary 1111 in decimal is:', options: ['15', '7', '8', '16'], answer: 0 },
            { q: 'Decimal 7 in binary is:', options: ['111', '101', '110', '1000'], answer: 0 },
            { q: 'Binary 1001 in decimal is:', options: ['9', '8', '10', '5'], answer: 0 }
          ]
        },
        {
          id: 'binary-decimal-g2',
          title: 'Module 2',
          questions: [
            { q: 'Decimal 255 in binary is:', options: ['11111111', '11111110', '100000000', '1111111'], answer: 0 },
            { q: 'Binary 1100 in decimal is:', options: ['12', '10', '14', '6'], answer: 0 },
            { q: 'Binary addition 1 + 1 equals:', options: ['10', '2', '11', '0'], answer: 0 },
            { q: '1s complement of 1010 is:', options: ['0101', '1101', '0010', '1011'], answer: 0 },
            { q: '2s complement of 1010 is:', options: ['0110', '0101', '1101', '0010'], answer: 0 },
            { q: 'Signed binary uses MSB as:', options: ['Sign bit', 'Data bit', 'Parity bit', 'Stop bit'], answer: 0 },
            { q: 'Binary 101 in decimal is:', options: ['5', '4', '6', '7'], answer: 0 },
            { q: 'Decimal 20 in binary is:', options: ['10100', '10010', '11000', '11100'], answer: 0 },
            { q: 'Binary 11111111 in decimal is:', options: ['255', '256', '128', '127'], answer: 0 },
            { q: 'LSB stands for:', options: ['Least Significant Bit', 'Large System Bus', 'Low Signal Bit', 'Last Significant Byte'], answer: 0 }
          ]
        },
        {
          id: 'binary-decimal-g3',
          title: 'Module 3',
          questions: [
            { q: 'MSB stands for:', options: ['Most Significant Bit', 'Main System Bus', 'Medium Signal Bit', 'Most Significant Byte'], answer: 0 },
            { q: 'Decimal 128 in binary is:', options: ['10000000', '11111111', '1000000', '11000000'], answer: 0 },
            { q: 'Convert binary 10101 to decimal:', options: ['21', '17', '19', '23'], answer: 0 },
            { q: 'Convert decimal 31 to binary:', options: ['11111', '10101', '11001', '10011'], answer: 0 },
            { q: 'Binary 10000000 represents:', options: ['128', '64', '256', '127'], answer: 0 },
            { q: 'Number of bits in 1 KB is:', options: ['8192', '1024', '8000', '1000'], answer: 0 },
            { q: 'Convert decimal 0 to binary:', options: ['0', '1', '00', '01'], answer: 0 },
            { q: 'Binary 11101 in decimal is:', options: ['29', '27', '25', '31'], answer: 0 },
            { q: 'Decimal 100 in binary is:', options: ['1100100', '110010', '1111100', '100100'], answer: 0 },
            { q: 'Binary 1100011 in decimal is:', options: ['99', '98', '100', '97'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'hex-octal',
      title: 'Hexadecimal & Octal',
      groups: [
        {
          id: 'hex-octal-g1',
          title: 'Module 1',
          questions: [
            { q: 'Hexadecimal base is:', options: ['16', '8', '10', '2'], answer: 0 },
            { q: 'Hex digit A represents:', options: ['10', '11', '9', '15'], answer: 0 },
            { q: 'Octal base is:', options: ['8', '16', '10', '2'], answer: 0 },
            { q: 'Hex FF in decimal is:', options: ['255', '256', '240', '15'], answer: 0 },
            { q: 'Octal 17 in decimal is:', options: ['15', '14', '16', '13'], answer: 0 },
            { q: 'Hex digit F represents:', options: ['15', '16', '14', '10'], answer: 0 },
            { q: 'Convert hex 1A to decimal:', options: ['26', '16', '20', '30'], answer: 0 },
            { q: 'Convert octal 10 to decimal:', options: ['8', '10', '9', '16'], answer: 0 },
            { q: 'Hex digits 0-9 represent:', options: ['Values 0 to 9', 'Values 0 to 15', 'Values 0 to 7', 'Values 10 to 15'], answer: 0 },
            { q: 'Octal digits range from:', options: ['0 to 7', '0 to 9', '0 to 15', '1 to 8'], answer: 0 }
          ]
        },
        {
          id: 'hex-octal-g2',
          title: 'Module 2',
          questions: [
            { q: 'Convert hex 2F to decimal:', options: ['47', '43', '31', '59'], answer: 0 },
            { q: 'Convert decimal 255 to hex:', options: ['FF', 'FE', 'EF', 'F0'], answer: 0 },
            { q: 'Convert binary 1111 to hex:', options: ['F', 'E', '7', '1F'], answer: 0 },
            { q: 'Each hex digit represents:', options: ['4 bits', '8 bits', '2 bits', '3 bits'], answer: 0 },
            { q: 'Each octal digit represents:', options: ['3 bits', '4 bits', '2 bits', '8 bits'], answer: 0 },
            { q: 'Convert hex 100 to decimal:', options: ['256', '100', '16', '4096'], answer: 0 },
            { q: 'Convert octal 77 to decimal:', options: ['63', '56', '49', '70'], answer: 0 },
            { q: 'Convert hex ABC to decimal:', options: ['2748', '2747', '2749', '2750'], answer: 0 },
            { q: 'Hex B represents decimal:', options: ['11', '12', '10', '13'], answer: 0 },
            { q: 'Hex D represents decimal:', options: ['13', '14', '12', '11'], answer: 0 }
          ]
        },
        {
          id: 'hex-octal-g3',
          title: 'Module 3',
          questions: [
            { q: 'Convert octal 100 to decimal:', options: ['64', '100', '36', '128'], answer: 0 },
            { q: 'Convert hex 10 to decimal:', options: ['16', '10', '8', '32'], answer: 0 },
            { q: 'Octal 777 in decimal is:', options: ['511', '512', '255', '1023'], answer: 0 },
            { q: 'Hex E represents decimal:', options: ['14', '15', '13', '12'], answer: 0 },
            { q: 'Convert decimal 4095 to hex:', options: ['FFF', 'F0F', 'FF0', '0FF'], answer: 0 },
            { q: 'Convert binary 110101 to hex:', options: ['35', '2D', '3A', '2F'], answer: 0 },
            { q: 'Convert octal 23 to decimal:', options: ['19', '17', '21', '20'], answer: 0 },
            { q: 'Convert hex DE to decimal:', options: ['222', '223', '221', '224'], answer: 0 },
            { q: 'Octal 77 to binary is:', options: ['111111', '111', '101010', '111000'], answer: 0 },
            { q: 'Hex ABCD to decimal is:', options: ['43981', '43980', '43982', '43979'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
