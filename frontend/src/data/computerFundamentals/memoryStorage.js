export const memoryStorageModule = {
  id: 'memory-storage',
  title: 'Memory & Storage',
  icon: '💾',
  subModules: [
    {
      id: 'mem-types',
      title: 'Memory Types',
      groups: [
        {
          id: 'mem-types-g1',
          title: 'Module 1',
          questions: [
            { q: 'Volatile memory loses data when:', options: ['Power is off', 'Data is read', 'Data is written', 'System is idle'], answer: 0 },
            { q: 'Which is volatile?', options: ['RAM', 'ROM', 'Flash', 'EEPROM'], answer: 0 },
            { q: 'SRAM is faster than DRAM because:', options: ['Uses flip-flops', 'Needs refresh', 'Has more capacity', 'Uses capacitors'], answer: 0 },
            { q: 'DRAM needs periodic:', options: ['Refresh', 'Defragmentation', 'Formatting', 'Backup'], answer: 0 },
            { q: 'ROM is:', options: ['Non-volatile', 'Volatile', 'Temporary', 'Cache memory'], answer: 0 },
            { q: 'RAM stands for:', options: ['Random Access Memory', 'Read Access Memory', 'Rapid Access Memory', 'Readily Accessible Memory'], answer: 0 },
            { q: 'ROM stands for:', options: ['Read Only Memory', 'Random Output Memory', 'Rapid Operation Memory', 'Read Output Module'], answer: 0 },
            { q: 'Cache memory uses which type?', options: ['SRAM', 'DRAM', 'ROM', 'Flash'], answer: 0 },
            { q: 'Main memory (RAM) uses which type?', options: ['DRAM', 'SRAM', 'ROM', 'Flash'], answer: 0 },
            { q: 'Memory hierarchy is based on:', options: ['Speed, size, cost tradeoff', 'Only speed', 'Only size', 'Only cost'], answer: 0 }
          ]
        },
        {
          id: 'mem-types-g2',
          title: 'Module 2',
          questions: [
            { q: 'L1 cache is located:', options: ['Inside CPU core', 'On motherboard', 'In RAM', 'On hard drive'], answer: 0 },
            { q: 'L3 cache is shared among:', options: ['CPU cores', 'Only one core', 'RAM modules', 'Storage drives'], answer: 0 },
            { q: 'Memory access time is fastest for:', options: ['Registers', 'Cache', 'RAM', 'Hard drive'], answer: 0 },
            { q: 'Memory access time is slowest for:', options: ['Hard drive', 'Cache', 'RAM', 'Registers'], answer: 0 },
            { q: 'DDR4 RAM speed is measured in:', options: ['MHz', 'MB', 'GB', 'RPM'], answer: 0 },
            { q: 'Dual-channel memory provides:', options: ['Increased bandwidth', 'More capacity', 'Lower power', 'Less heat'], answer: 0 },
            { q: 'CAS latency in RAM affects:', options: ['Response time', 'Storage capacity', 'Power consumption', 'Physical size'], answer: 0 },
            { q: 'Registered RAM is used in:', options: ['Servers', 'Desktop PCs', 'Laptops', 'Tablets'], answer: 0 },
            { q: 'Memory bus width typically is:', options: ['64 bits', '32 bits', '128 bits', '8 bits'], answer: 0 },
            { q: 'Virtual memory maps:', options: ['Virtual addresses to physical', 'Files to disk', 'Network to memory', 'CPU to RAM'], answer: 0 }
          ]
        },
        {
          id: 'mem-types-g3',
          title: 'Module 3',
          questions: [
            { q: 'PROM can be programmed:', options: ['Once by user', 'Multiple times', 'By manufacturer only', 'Never'], answer: 0 },
            { q: 'EPROM is erased by:', options: ['UV light', 'Electrical signal', 'Heat', 'Magnetic field'], answer: 0 },
            { q: 'EEPROM is erased by:', options: ['Electrical signal', 'UV light', 'Heat', 'Magnetic field'], answer: 0 },
            { q: 'Flash memory is a type of:', options: ['EEPROM', 'SRAM', 'DRAM', 'PROM'], answer: 0 },
            { q: 'NAND flash is used in:', options: ['SSDs and USB drives', 'CPU cache', 'RAM modules', 'ROM chips'], answer: 0 },
            { q: 'NOR flash allows:', options: ['Random access reads', 'Only sequential reads', 'Block-only access', 'No reads'], answer: 0 },
            { q: 'Memory wear leveling is used in:', options: ['SSDs', 'HDDs', 'RAM', 'Cache'], answer: 0 },
            { q: 'SDRAM is synchronized with:', options: ['System clock', 'CPU cache', 'Hard drive', 'Network'], answer: 0 },
            { q: 'HBM stands for:', options: ['High Bandwidth Memory', 'High Byte Memory', 'Hybrid Buffer Memory', 'Hardware Buffer Mode'], answer: 0 },
            { q: 'GDDR memory is used in:', options: ['Graphics cards', 'System RAM', 'Storage drives', 'Network cards'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'storage-dev',
      title: 'Storage Devices',
      groups: [
        {
          id: 'storage-dev-g1',
          title: 'Module 1',
          questions: [
            { q: 'HDD uses:', options: ['Magnetic platters', 'Flash memory', 'Optical discs', 'Paper tape'], answer: 0 },
            { q: 'SSD uses:', options: ['Flash memory', 'Magnetic platters', 'Optical discs', 'Tape'], answer: 0 },
            { q: 'Data access in SSD is:', options: ['Faster than HDD', 'Slower than HDD', 'Same as HDD', 'Not comparable'], answer: 0 },
            { q: 'Which has moving parts?', options: ['HDD', 'SSD', 'USB flash', 'NVMe'], answer: 0 },
            { q: 'NVMe uses:', options: ['PCIe interface', 'SATA interface', 'USB interface', 'Parallel port'], answer: 0 },
            { q: 'HDD RPM 7200 means:', options: ['7200 rotations per minute', '7200 MB per second', '7200 files per minute', '7200 sectors per track'], answer: 0 },
            { q: 'SSD controller manages:', options: ['Data distribution across flash chips', 'Rotation speed', 'Head movement', 'Spindle motor'], answer: 0 },
            { q: 'SATA III speed is:', options: ['6 Gbps', '3 Gbps', '12 Gbps', '1.5 Gbps'], answer: 0 },
            { q: 'M.2 is a:', options: ['Form factor for SSDs', 'Type of RAM', 'CPU socket', 'Power connector'], answer: 0 },
            { q: 'TRIM command in SSD:', options: ['Improves write performance', 'Increases capacity', 'Reduces power', 'Speeds up reads'], answer: 0 }
          ]
        },
        {
          id: 'storage-dev-g2',
          title: 'Module 2',
          questions: [
            { q: 'Optical disc CD-ROM capacity is about:', options: ['700 MB', '4.7 GB', '25 GB', '100 GB'], answer: 0 },
            { q: 'DVD single layer capacity is about:', options: ['4.7 GB', '700 MB', '25 GB', '50 GB'], answer: 0 },
            { q: 'Blu-ray single layer capacity is about:', options: ['25 GB', '4.7 GB', '700 MB', '50 GB'], answer: 0 },
            { q: 'CD-RW allows:', options: ['Multiple rewrites', 'One-time write', 'Read only', 'No writing'], answer: 0 },
            { q: 'Dual-layer DVD capacity is about:', options: ['8.5 GB', '4.7 GB', '17 GB', '25 GB'], answer: 0 },
            { q: 'BDXL supports up to:', options: ['128 GB', '50 GB', '25 GB', '100 GB'], answer: 0 },
            { q: 'Tape drive is used for:', options: ['Backup and archiving', 'Daily computing', 'Gaming', 'Video editing'], answer: 0 },
            { q: 'Magnetic tape access is:', options: ['Sequential', 'Random', 'Direct', 'Instant'], answer: 0 },
            { q: 'LTO stands for:', options: ['Linear Tape-Open', 'Long Term Optical', 'Large Tape Output', 'Local Tape Operation'], answer: 0 },
            { q: 'Write once optical disc is:', options: ['CD-R', 'CD-RW', 'DVD-RAM', 'BD-RE'], answer: 0 }
          ]
        },
        {
          id: 'storage-dev-g3',
          title: 'Module 3',
          questions: [
            { q: 'RAID 0 provides:', options: ['Striping for performance', 'Mirroring for safety', 'Parity for redundancy', 'No benefit'], answer: 0 },
            { q: 'RAID 1 provides:', options: ['Mirroring for redundancy', 'Striping for speed', 'Parity for efficiency', 'Spanning for capacity'], answer: 0 },
            { q: 'RAID 5 uses:', options: ['Striping with parity', 'Mirroring only', 'Striping only', 'Spanning only'], answer: 0 },
            { q: 'RAID 0 minimum drives needed:', options: ['2', '1', '3', '4'], answer: 0 },
            { q: 'RAID 1 minimum drives needed:', options: ['2', '1', '3', '4'], answer: 0 },
            { q: 'NAS stands for:', options: ['Network Attached Storage', 'Non-Volatile Access Storage', 'Network Access System', 'Native Attached Storage'], answer: 0 },
            { q: 'SAN stands for:', options: ['Storage Area Network', 'System Access Network', 'Serial Area Network', 'Storage Attached Network'], answer: 0 },
            { q: 'Cloud storage example:', options: ['Google Drive', 'Local HDD', 'USB drive', 'DVD'], answer: 0 },
            { q: 'DAS stands for:', options: ['Direct Attached Storage', 'Distributed Access Storage', 'Dynamic Attached System', 'Dedicated Access Storage'], answer: 0 },
            { q: 'iSCSI is used for:', options: ['Storage over IP network', 'Local disk access', 'Optical media', 'Floppy disks'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
