export const computerArchitectureModule = {
  id: 'computer-architecture',
  title: 'Computer Architecture',
  icon: '🏗️',
  subModules: [
    {
      id: 'arch-basics',
      title: 'Architecture Basics',
      groups: [
        {
          id: 'arch-basics-g1',
          title: 'Module 1',
          questions: [
            { q: 'Von Neumann architecture uses:', options: ['Single memory for data and instructions', 'Separate memory for data and instructions', 'No memory', 'Only cache memory'], answer: 0 },
            { q: 'Control Unit (CU) role is:', options: ['Directs operations of CPU', 'Performs calculations', 'Stores data', 'Manages files'], answer: 0 },
            { q: 'ALU performs:', options: ['Arithmetic and logical ops', 'Data storage', 'Program control', 'Memory management'], answer: 0 },
            { q: 'Clock speed is measured in:', options: ['Hertz', 'Bytes', 'Bits', 'Watts'], answer: 0 },
            { q: 'Pipeline architecture:', options: ['Processes multiple instructions', 'Processes one instruction', 'Stores multiple programs', 'Connects multiple CPUs'], answer: 0 },
            { q: 'Harvard architecture uses:', options: ['Separate memory for data and instructions', 'Single memory for both', 'No memory', 'Cache only'], answer: 0 },
            { q: 'Modified Harvard architecture:', options: ['Separate caches, shared main memory', 'Completely separate memory', 'Single memory for all', 'No cache'], answer: 0 },
            { q: 'RISC stands for:', options: ['Reduced Instruction Set Computer', 'Random Instruction Set Computer', 'Rapid Instruction Set Computer', 'Reduced Integrated System Computer'], answer: 0 },
            { q: 'CISC stands for:', options: ['Complex Instruction Set Computer', 'Common Instruction Set Computer', 'Central Integrated System Computer', 'Complex Integrated System Computer'], answer: 0 },
            { q: 'RISC typically has:', options: ['Fixed instruction length', 'Variable instruction length', 'No instructions', 'Only complex instructions'], answer: 0 }
          ]
        },
        {
          id: 'arch-basics-g2',
          title: 'Module 2',
          questions: [
            { q: 'CISC typically has:', options: ['Variable instruction length', 'Fixed instruction length', 'No instructions', 'Only simple instructions'], answer: 0 },
            { q: 'Instruction cycle includes:', options: ['Fetch, decode, execute', 'Only fetch', 'Only execute', 'Read, write'], answer: 0 },
            { q: 'Fetch cycle gets:', options: ['Instruction from memory', 'Data from memory', 'Address from register', 'Result from ALU'], answer: 0 },
            { q: 'Execute cycle performs:', options: ['The actual operation', 'Instruction fetch', 'Memory read', 'Register write'], answer: 0 },
            { q: 'Interrupt cycle handles:', options: ['External events', 'Normal processing', 'Memory access', 'Register update'], answer: 0 },
            { q: 'DMA stands for:', options: ['Direct Memory Access', 'Direct Memory Allocation', 'Dynamic Memory Access', 'Digital Memory Access'], answer: 0 },
            { q: 'DMA allows:', options: ['Devices to access memory directly', 'CPU to access devices', 'Memory to access CPU', 'Devices to access devices'], answer: 0 },
            { q: 'Interrupt request (IRQ) is:', options: ['Signal from device to CPU', 'Memory address', 'Data packet', 'Power signal'], answer: 0 },
            { q: 'Vectored interrupt provides:', options: ['Interrupt handler address', 'Data value', 'Memory size', 'Device ID'], answer: 0 },
            { q: 'Polling is:', options: ['CPU checking device status', 'Device asking CPU', 'Memory checking CPU', 'Device interrupting CPU'], answer: 0 }
          ]
        },
        {
          id: 'arch-basics-g3',
          title: 'Module 3',
          questions: [
            { q: 'Superscalar architecture:', options: ['Executes multiple instructions per cycle', 'Executes one instruction per cycle', 'Pipelines instructions', 'Caches instructions'], answer: 0 },
            { q: 'SIMD stands for:', options: ['Single Instruction Multiple Data', 'Single Input Multiple Data', 'Standard Instruction Multiple Data', 'System Integrated Multiple Data'], answer: 0 },
            { q: 'MIMD stands for:', options: ['Multiple Instruction Multiple Data', 'Multiple Input Multiple Data', 'Main Instruction Main Data', 'Multiple Integrated Multiple Data'], answer: 0 },
            { q: 'Parallel processing uses:', options: ['Multiple processors simultaneously', 'Single processor faster', 'More memory', 'Faster clock'], answer: 0 },
            { q: 'Amdahl Law relates to:', options: ['Parallel speedup limit', 'Memory access time', 'Network bandwidth', 'Power consumption'], answer: 0 },
            { q: 'Cache coherence ensures:', options: ['Consistent data in caches', 'Faster cache access', 'More cache space', 'Less power use'], answer: 0 },
            { q: 'MESI protocol is used for:', options: ['Cache coherence', 'Memory allocation', 'Process scheduling', 'Network routing'], answer: 0 },
            { q: 'Write-back cache updates:', options: ['Memory only when block is replaced', 'Memory immediately', 'Cache only', 'Disk only'], answer: 0 },
            { q: 'Write-through cache updates:', options: ['Memory on every write', 'Memory only on replacement', 'Cache only', 'Disk only'], answer: 0 },
            { q: 'Cache hit ratio is:', options: ['Hits / total accesses', 'Misses / total accesses', 'Hits / misses', 'Misses / hits'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'arch-registers',
      title: 'Registers & Buses',
      groups: [
        {
          id: 'arch-registers-g1',
          title: 'Module 1',
          questions: [
            { q: 'Program Counter (PC) holds:', options: ['Address of next instruction', 'Current instruction', 'Computed result', 'Memory data'], answer: 0 },
            { q: 'Memory Address Register (MAR) stores:', options: ['Memory address to access', 'Data from memory', 'Instruction to execute', 'Computed result'], answer: 0 },
            { q: 'System bus consists of:', options: ['Data, address, and control buses', 'Only data bus', 'Only address bus', 'Data and address buses'], answer: 0 },
            { q: 'Data bus is:', options: ['Bidirectional', 'Unidirectional', 'Only input', 'Only output'], answer: 0 },
            { q: 'Address bus is:', options: ['Unidirectional', 'Bidirectional', 'Both ways', 'Not used in modern CPUs'], answer: 0 },
            { q: 'Memory Buffer Register (MBR) stores:', options: ['Data being transferred to/from memory', 'Memory address', 'Instruction to execute', 'Program counter value'], answer: 0 },
            { q: 'Instruction Register (IR) holds:', options: ['Current instruction being executed', 'Next instruction address', 'Data for ALU', 'Memory address'], answer: 0 },
            { q: 'Accumulator (ACC) stores:', options: ['Intermediate ALU results', 'Memory address', 'Next instruction', 'Program status'], answer: 0 },
            { q: 'Status register holds:', options: ['Flag bits (zero, carry, etc.)', 'Program counter', 'Memory data', 'Instruction'], answer: 0 },
            { q: 'Stack Pointer (SP) points to:', options: ['Top of stack', 'Bottom of stack', 'Current instruction', 'Memory base'], answer: 0 }
          ]
        },
        {
          id: 'arch-registers-g2',
          title: 'Module 2',
          questions: [
            { q: 'Control bus carries:', options: ['Control signals from CPU', 'Data between components', 'Memory addresses', 'Power signals'], answer: 0 },
            { q: 'Bus width determines:', options: ['Amount of data transferred at once', 'Bus speed', 'Power consumption', 'Physical length'], answer: 0 },
            { q: 'Address bus width determines:', options: ['Maximum addressable memory', 'Data transfer rate', 'Clock speed', 'Power usage'], answer: 0 },
            { q: '32-bit address bus can address:', options: ['4 GB', '8 GB', '2 GB', '16 GB'], answer: 0 },
            { q: '64-bit address bus can address:', options: ['16 EB', '4 GB', '64 GB', '1 TB'], answer: 0 },
            { q: 'PCI Express uses:', options: ['Serial point-to-point connections', 'Parallel bus', 'Shared bus', 'Wireless'], answer: 0 },
            { q: 'PCIe lanes determine:', options: ['Bandwidth per connection', 'Power delivery', 'Physical size', 'Compatibility'], answer: 0 },
            { q: 'Front Side Bus (FSB) connects:', options: ['CPU to northbridge', 'CPU to southbridge', 'RAM to hard drive', 'GPU to CPU'], answer: 0 },
            { q: 'QPI is used by:', options: ['Intel CPUs for interconnects', 'AMD CPUs', 'Graphics cards', 'Network cards'], answer: 0 },
            { q: 'HyperTransport is used by:', options: ['AMD CPUs for interconnects', 'Intel CPUs', 'Graphics cards', 'Storage devices'], answer: 0 }
          ]
        },
        {
          id: 'arch-registers-g3',
          title: 'Module 3',
          questions: [
            { q: 'Endianness refers to:', options: ['Byte ordering in memory', 'Bus ordering', 'CPU speed', 'Memory size'], answer: 0 },
            { q: 'Little-endian stores:', options: ['LSB at lowest memory address', 'MSB at lowest address', 'Bytes in reverse', 'Words in order'], answer: 0 },
            { q: 'Big-endian stores:', options: ['MSB at lowest memory address', 'LSB at lowest address', 'Bytes in reverse', 'Words in order'], answer: 0 },
            { q: 'Von Neumann bottleneck is:', options: ['Limited bandwidth between CPU and memory', 'CPU speed limit', 'Memory size limit', 'Network delay'], answer: 0 },
            { q: 'Cache prefetching:', options: ['Loads data before needed', 'Removes unused data', 'Increases cache size', 'Slows access'], answer: 0 },
            { q: 'TLB stands for:', options: ['Translation Lookaside Buffer', 'Transfer Lookaside Buffer', 'Table Lookup Buffer', 'Translation Local Buffer'], answer: 0 },
            { q: 'TLB caches:', options: ['Recent page table entries', 'Recent memory values', 'Recent instructions', 'Recent file data'], answer: 0 },
            { q: 'Branch prediction guesses:', options: ['Whether branch will be taken', 'Branch destination address', 'Both target and direction', 'Loop count'], answer: 0 },
            { q: 'Speculative execution runs:', options: ['Instructions before branch outcome known', 'Only correct instructions', 'Only after branch', 'No instructions'], answer: 0 },
            { q: 'Out-of-order execution:', options: ['Executes instructions as operands ready', 'Executes in program order', 'Delays all instructions', 'Cancels pending ops'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
