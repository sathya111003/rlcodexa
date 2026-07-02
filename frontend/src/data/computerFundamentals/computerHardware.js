export const computerHardwareModule = {
  id: 'computer-hardware',
  title: 'Computer Hardware',
  icon: '🖥️',
  subModules: [
    {
      id: 'hw-basics',
      title: 'Basic Hardware Components',
      groups: [
        {
          id: 'hw-basics-g1',
          title: 'Module 1',
          questions: [
            { q: 'Which is the brain of the computer?', options: ['CPU', 'RAM', 'Hard Drive', 'GPU'], answer: 0 },
            { q: 'What does RAM stand for?', options: ['Random Access Memory', 'Read Access Memory', 'Rapid Access Memory', 'Readily Accessible Memory'], answer: 0 },
            { q: 'Which device stores data permanently?', options: ['Hard Drive', 'RAM', 'Cache', 'Register'], answer: 0 },
            { q: 'The motherboard connects:', options: ['All computer components', 'Only CPU and RAM', 'Only storage devices', 'Only peripherals'], answer: 0 },
            { q: 'GPU is primarily used for:', options: ['Graphics processing', 'Data storage', 'Network communication', 'Power supply'], answer: 0 },
            { q: 'What does CPU stand for?', options: ['Central Processing Unit', 'Computer Personal Unit', 'Central Program Utility', 'Core Processing Unit'], answer: 0 },
            { q: 'Cache memory is located:', options: ['Inside the CPU', 'On the motherboard', 'In the hard drive', 'In RAM'], answer: 0 },
            { q: 'ROM stands for:', options: ['Read Only Memory', 'Random Output Memory', 'Rapid Operation Memory', 'Read Output Module'], answer: 0 },
            { q: 'The system clock generates:', options: ['Timing signals', 'Electricity', 'Data', 'Heat'], answer: 0 },
            { q: 'Which component performs arithmetic calculations?', options: ['ALU', 'CU', 'Register', 'Cache'], answer: 0 }
          ]
        },
        {
          id: 'hw-basics-g2',
          title: 'Module 2',
          questions: [
            { q: 'PCIe slots are used for:', options: ['Expansion cards', 'RAM modules', 'Storage drives', 'Power supply'], answer: 0 },
            { q: 'BIOS stands for:', options: ['Basic Input Output System', 'Binary Input Output System', 'Basic Integrated Operating System', 'Binary Integrated Output System'], answer: 0 },
            { q: 'SMPS stands for:', options: ['Switched Mode Power Supply', 'System Mode Power Supply', 'Switched Main Power Source', 'System Main Power Source'], answer: 0 },
            { q: 'The chipset on motherboard manages:', options: ['Data flow between components', 'Only graphics processing', 'Only storage', 'Only network'], answer: 0 },
            { q: 'VRAM is used by:', options: ['Graphics card', 'CPU', 'Sound card', 'Network card'], answer: 0 },
            { q: 'SATA is an interface for:', options: ['Storage devices', 'RAM', 'CPU', 'Power supply'], answer: 0 },
            { q: 'Heat sink is used to:', options: ['Dissipate heat', 'Generate heat', 'Store data', 'Amplify signals'], answer: 0 },
            { q: 'Form factor ATX refers to:', options: ['Motherboard size and layout', 'Power supply wattage', 'CPU socket type', 'RAM speed'], answer: 0 },
            { q: 'Northbridge on chipset handles:', options: ['High-speed components', 'Low-speed peripherals', 'Only storage', 'Only audio'], answer: 0 },
            { q: 'Southbridge on chipset handles:', options: ['Low-speed peripherals', 'High-speed components', 'CPU communication', 'RAM access'], answer: 0 }
          ]
        },
        {
          id: 'hw-basics-g3',
          title: 'Module 3',
          questions: [
            { q: 'EEPROM stands for:', options: ['Electrically Erasable Programmable ROM', 'Extended Erasable Programmable ROM', 'Electrical Erasable Permanent ROM', 'Electronically Erased Permanent ROM'], answer: 0 },
            { q: 'Multi-core processor means:', options: ['Multiple CPU cores on one chip', 'Multiple processors on motherboard', 'Multiple GPUs', 'Multiple RAM modules'], answer: 0 },
            { q: 'Hyper-Threading allows:', options: ['Multiple threads per core', 'Faster RAM access', 'Better graphics', 'More storage'], answer: 0 },
            { q: 'What is clock speed measured in?', options: ['GHz', 'GB', 'Gbps', 'GWh'], answer: 0 },
            { q: 'Register is a type of:', options: ['High-speed memory in CPU', 'Storage device', 'Network device', 'Power component'], answer: 0 },
            { q: 'DDR4 refers to:', options: ['RAM generation', 'CPU generation', 'Hard drive type', 'Motherboard size'], answer: 0 },
            { q: 'CMOS battery maintains:', options: ['BIOS settings', 'RAM data', 'CPU cache', 'Hard drive data'], answer: 0 },
            { q: 'ECC RAM provides:', options: ['Error correction', 'Faster speed', 'More capacity', 'Lower power'], answer: 0 },
            { q: 'USB stands for:', options: ['Universal Serial Bus', 'Universal System Bus', 'Unified Serial Bus', 'United Serial Bus'], answer: 0 },
            { q: 'Thunderbolt interface combines:', options: ['Data, video and power', 'Only data', 'Only video', 'Only power'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'hw-peripherals',
      title: 'Input & Output Devices',
      groups: [
        {
          id: 'hw-peripherals-g1',
          title: 'Module 1',
          questions: [
            { q: 'Which is an input device?', options: ['Keyboard', 'Monitor', 'Printer', 'Speaker'], answer: 0 },
            { q: 'Which is an output device?', options: ['Monitor', 'Mouse', 'Scanner', 'Microphone'], answer: 0 },
            { q: 'A touchscreen is:', options: ['Both input and output', 'Only input', 'Only output', 'Neither'], answer: 0 },
            { q: 'Which device converts analog to digital?', options: ['Scanner', 'Printer', 'Monitor', 'Speaker'], answer: 0 },
            { q: 'Projector is an:', options: ['Output device', 'Input device', 'Storage device', 'Processing device'], answer: 0 },
            { q: 'Which is a pointing device?', options: ['Mouse', 'Keyboard', 'Microphone', 'Speaker'], answer: 0 },
            { q: 'Trackball is a type of:', options: ['Input device', 'Output device', 'Storage device', 'Processing device'], answer: 0 },
            { q: 'Barcode reader is used for:', options: ['Reading barcodes', 'Printing labels', 'Scanning images', 'Playing audio'], answer: 0 },
            { q: 'Joystick is primarily used for:', options: ['Gaming', 'Typing', 'Printing', 'Scanning'], answer: 0 },
            { q: 'MICR is used in:', options: ['Banking', 'Gaming', 'Healthcare', 'Education'], answer: 0 }
          ]
        },
        {
          id: 'hw-peripherals-g2',
          title: 'Module 2',
          questions: [
            { q: 'OCR stands for:', options: ['Optical Character Recognition', 'Optical Code Reader', 'Output Character Recognition', 'Optical Color Recognition'], answer: 0 },
            { q: 'OMR is used for:', options: ['Answer sheet evaluation', 'Barcode reading', 'Image scanning', 'Audio input'], answer: 0 },
            { q: 'Which is a biometric input device?', options: ['Fingerprint scanner', 'Keyboard', 'Mouse', 'Monitor'], answer: 0 },
            { q: 'Light pen is a:', options: ['Pointing input device', 'Output device', 'Storage device', 'Processing device'], answer: 0 },
            { q: 'Digitizer tablet converts:', options: ['Hand-drawn input to digital', 'Audio to digital', 'Text to speech', 'Images to text'], answer: 0 },
            { q: 'Webcam captures:', options: ['Video input', 'Audio input', 'Text input', 'Only images'], answer: 0 },
            { q: 'Touchpad is commonly found on:', options: ['Laptops', 'Desktop monitors', 'Printers', 'Projectors'], answer: 0 },
            { q: 'Stylus is used with:', options: ['Touchscreen devices', 'Printers', 'Scanners', 'Speakers'], answer: 0 },
            { q: 'Voice recognition uses:', options: ['Microphone as input', 'Speaker as output', 'Keyboard as input', 'Scanner as input'], answer: 0 },
            { q: 'Magnetic stripe reader reads:', options: ['Data on cards', 'Barcodes', 'Fingerprints', 'Voice'], answer: 0 }
          ]
        },
        {
          id: 'hw-peripherals-g3',
          title: 'Module 3',
          questions: [
            { q: 'LCD stands for:', options: ['Liquid Crystal Display', 'Light Crystal Display', 'Liquid Crystal Diode', 'Light Crystal Diode'], answer: 0 },
            { q: 'LED monitors use:', options: ['Light Emitting Diodes', 'Liquid Crystals', 'Plasma Gas', 'CRT Tubes'], answer: 0 },
            { q: 'CRT monitors are:', options: ['Bulky and heavy', 'Thin and light', 'Flat panel only', 'Energy efficient'], answer: 0 },
            { q: 'Resolution 1920×1080 is called:', options: ['Full HD', 'HD Ready', '4K', '8K'], answer: 0 },
            { q: 'Refresh rate is measured in:', options: ['Hertz', 'Pixels', 'Inches', 'Watts'], answer: 0 },
            { q: 'Inkjet printer uses:', options: ['Liquid ink', 'Toner powder', 'Heat transfer', 'Ribbon'], answer: 0 },
            { q: 'Laser printer uses:', options: ['Toner powder', 'Liquid ink', 'Thermal paper', 'Ribbon'], answer: 0 },
            { q: 'DPI measures:', options: ['Print resolution', 'Screen size', 'Processing speed', 'Memory capacity'], answer: 0 },
            { q: '3D printer creates:', options: ['Three-dimensional objects', '2D prints', 'Digital models', 'Holograms'], answer: 0 },
            { q: 'Plotter is used for:', options: ['Large format drawings', 'Small documents', 'Photo printing', 'Label printing'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
