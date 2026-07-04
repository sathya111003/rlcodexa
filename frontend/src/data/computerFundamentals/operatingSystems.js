export const operatingSystemsModule = {
  id: 'operating-systems',
  title: 'Operating Systems',
  icon: '💻',
  subModules: [
    {
      id: 'os-basics',
      title: 'OS Fundamentals',
      groups: [
        {
          id: 'os-basics-g1',
          title: 'Module 1',
          questions: [
            { q: 'What is an operating system?', options: ['System software managing hardware', 'Application software', 'A programming language', 'A database'], answer: 0 },
            { q: 'Which is NOT an OS?', options: ['Microsoft Word', 'Linux', 'macOS', 'Windows'], answer: 0 },
            { q: 'The kernel is:', options: ['Core of the OS', 'A shell program', 'A file system', 'A device driver'], answer: 0 },
            { q: 'Which OS is open source?', options: ['Linux', 'Windows', 'macOS', 'iOS'], answer: 0 },
            { q: 'GUI stands for:', options: ['Graphical User Interface', 'General User Interface', 'Graphical Unified Interface', 'General Unified Input'], answer: 0 },
            { q: 'CLI stands for:', options: ['Command Line Interface', 'Computer Language Interface', 'Command Language Input', 'Computer Line Interface'], answer: 0 },
            { q: 'Which OS was developed by Microsoft?', options: ['Windows', 'Linux', 'Ubuntu', 'Android'], answer: 0 },
            { q: 'Which OS is based on Unix?', options: ['macOS', 'Windows', 'MS-DOS', 'Palm OS'], answer: 0 },
            { q: 'Android is based on:', options: ['Linux kernel', 'Windows kernel', 'macOS kernel', 'Unix kernel'], answer: 0 },
            { q: 'The shell in OS provides:', options: ['User interface to kernel', 'Memory management', 'File system', 'Device control'], answer: 0 }
          ]
        },
        {
          id: 'os-basics-g2',
          title: 'Module 2',
          questions: [
            { q: 'System calls provide interface between:', options: ['User programs and OS', 'Hardware and software', 'CPU and memory', 'Network and system'], answer: 0 },
            { q: 'API stands for:', options: ['Application Programming Interface', 'Advanced Program Integration', 'Application Process Interface', 'Automated Program Interaction'], answer: 0 },
            { q: '32-bit OS can address max RAM of:', options: ['4 GB', '8 GB', '16 GB', '2 GB'], answer: 0 },
            { q: '64-bit OS can address max RAM of:', options: ['16 EB', '4 GB', '8 GB', '64 GB'], answer: 0 },
            { q: 'Booting is the process of:', options: ['Loading OS into memory', 'Shutting down system', 'Installing software', 'Formatting disk'], answer: 0 },
            { q: 'POST stands for:', options: ['Power-On Self Test', 'Post-Operation System Test', 'Pre-Operating System Test', 'Power-Off System Test'], answer: 0 },
            { q: 'UEFI replaces:', options: ['Traditional BIOS', 'Operating system', 'Device drivers', 'RAM modules'], answer: 0 },
            { q: 'Multitasking allows:', options: ['Running multiple programs', 'Using multiple CPUs', 'Multiple users', 'Multiple monitors'], answer: 0 },
            { q: 'Multiprocessing uses:', options: ['Multiple CPUs', 'Multiple programs', 'Multiple users', 'Multiple monitors'], answer: 0 },
            { q: 'Swap file is used for:', options: ['Virtual memory', 'File storage', 'Network sharing', 'Device drivers'], answer: 0 }
          ]
        },
        {
          id: 'os-basics-g3',
          title: 'Module 3',
          questions: [
            { q: 'POSIX stands for:', options: ['Portable Operating System Interface', 'Post Operating System Interface', 'Portable OS Integration', 'Post OS Standard'], answer: 0 },
            { q: 'Which is a mobile OS?', options: ['iOS', 'Windows 10', 'Ubuntu', 'Fedora'], answer: 0 },
            { q: 'Chrome OS is based on:', options: ['Linux', 'Windows', 'macOS', 'FreeBSD'], answer: 0 },
            { q: 'Systemd is used for:', options: ['Service management in Linux', 'File management', 'Network configuration', 'User management'], answer: 0 },
            { q: 'Virtualization software allows:', options: ['Running multiple OS', 'Faster processing', 'More memory', 'Better graphics'], answer: 0 },
            { q: 'Hypervisor is used in:', options: ['Virtualization', 'File system', 'Network management', 'Device control'], answer: 0 },
            { q: 'Containerization differs from VM by:', options: ['Sharing host kernel', 'Having separate kernel', 'Requiring more resources', 'Being slower'], answer: 0 },
            { q: 'Docker is a:', options: ['Container platform', 'Virtual machine', 'Operating system', 'File system'], answer: 0 },
            { q: 'Unix was developed at:', options: ['Bell Labs', 'Microsoft', 'IBM', 'Apple'], answer: 0 },
            { q: 'Linux was created by:', options: ['Linus Torvalds', 'Richard Stallman', 'Bill Gates', 'Ken Thompson'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'os-functions',
      title: 'OS Functions',
      groups: [
        {
          id: 'os-functions-g1',
          title: 'Module 1',
          questions: [
            { q: 'Memory management handles:', options: ['Allocation of RAM', 'File storage', 'Network connections', 'User accounts'], answer: 0 },
            { q: 'Process scheduling is done by:', options: ['OS', 'BIOS', 'RAM', 'CPU cache'], answer: 0 },
            { q: 'Virtual memory uses:', options: ['Hard disk as RAM', 'RAM as cache', 'CPU as memory', 'Network as storage'], answer: 0 },
            { q: 'File system organizes:', options: ['Files and directories', 'Network packets', 'Memory addresses', 'CPU instructions'], answer: 0 },
            { q: 'Which is a file system?', options: ['NTFS', 'TCP', 'HTTP', 'USB'], answer: 0 },
            { q: 'Paging is a:', options: ['Memory management scheme', 'File system type', 'Network protocol', 'CPU scheduling method'], answer: 0 },
            { q: 'Segmentation divides memory into:', options: ['Logical segments', 'Fixed pages', 'Blocks', 'Sectors'], answer: 0 },
            { q: 'Thrashing occurs when:', options: ['System spends too much time paging', 'CPU is idle', 'Disk is full', 'Network is slow'], answer: 0 },
            { q: 'Page fault means:', options: ['Page not in memory', 'Page is corrupted', 'Page is locked', 'Page is empty'], answer: 0 },
            { q: 'Demand paging loads pages:', options: ['When needed', 'At boot time', 'All at once', 'Never'], answer: 0 }
          ]
        },
        {
          id: 'os-functions-g2',
          title: 'Module 2',
          questions: [
            { q: 'FCFS stands for:', options: ['First Come First Served', 'Fast CPU First Served', 'First Come Fast Service', 'Fastest CPU First Served'], answer: 0 },
            { q: 'SJF stands for:', options: ['Shortest Job First', 'Slow Job First', 'Standard Job First', 'Sequential Job First'], answer: 0 },
            { q: 'Round Robin scheduling uses:', options: ['Time quantum', 'Priority', 'First come basis', 'Shortest job'], answer: 0 },
            { q: 'Priority scheduling selects:', options: ['Highest priority process', 'Shortest process', 'First process', 'Longest process'], answer: 0 },
            { q: 'Context switch saves:', options: ['Process state', 'File data', 'Network connection', 'User input'], answer: 0 },
            { q: 'PCB stands for:', options: ['Process Control Block', 'Program Control Block', 'Process Control Buffer', 'Program Control Buffer'], answer: 0 },
            { q: 'A process state NOT including:', options: ['Compiling', 'Running', 'Ready', 'Blocked'], answer: 0 },
            { q: 'Starvation occurs when:', options: ['Low priority process never runs', 'CPU overheats', 'Memory is full', 'Disk is slow'], answer: 0 },
            { q: 'Deadlock involves:', options: ['Processes waiting indefinitely', 'System crash', 'Memory leak', 'Network timeout'], answer: 0 },
            { q: 'Mutex is used for:', options: ['Mutual exclusion', 'Memory management', 'File I/O', 'Network sync'], answer: 0 }
          ]
        },
        {
          id: 'os-functions-g3',
          title: 'Module 3',
          questions: [
            { q: 'FAT stands for:', options: ['File Allocation Table', 'File Access Table', 'Fast Access Table', 'File Address Table'], answer: 0 },
            { q: 'ext4 is a file system used in:', options: ['Linux', 'Windows', 'macOS', 'iOS'], answer: 0 },
            { q: 'APFS is used by:', options: ['macOS', 'Windows', 'Linux', 'Android'], answer: 0 },
            { q: 'Journaling file system provides:', options: ['Crash recovery', 'Faster access', 'Better compression', 'Encryption'], answer: 0 },
            { q: 'Disk fragmentation occurs when:', options: ['Files are stored non-contiguously', 'Disk is full', 'Disk is empty', 'Disk is slow'], answer: 0 },
            { q: 'Device driver acts as:', options: ['Interface between OS and hardware', 'User interface', 'File manager', 'Network manager'], answer: 0 },
            { q: 'Plug and Play allows:', options: ['Auto-detection of devices', 'Faster processing', 'Better graphics', 'More storage'], answer: 0 },
            { q: 'DMA stands for:', options: ['Direct Memory Access', 'Direct Memory Allocation', 'Digital Memory Access', 'Dynamic Memory Access'], answer: 0 },
            { q: 'Spooling is used for:', options: ['Managing I/O devices', 'Memory management', 'CPU scheduling', 'File management'], answer: 0 },
            { q: 'Buffering temporarily stores:', options: ['Data during transfer', 'Program instructions', 'User settings', 'System logs'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'os-types',
      title: 'Types of OS',
      groups: [
        {
          id: 'os-types-g1',
          title: 'Module 1',
          questions: [
            { q: 'Batch OS processes jobs in:', options: ['Groups without interaction', 'Real time', 'Interactive mode', 'Distributed mode'], answer: 0 },
            { q: 'Time-sharing OS provides:', options: ['CPU time slices to users', 'Dedicated CPU per user', 'No user interaction', 'Batch processing'], answer: 0 },
            { q: 'Real-time OS guarantees:', options: ['Response within fixed time', 'Maximum throughput', 'Batch processing', 'Time sharing'], answer: 0 },
            { q: 'Distributed OS manages:', options: ['Multiple connected computers', 'Single computer', 'Embedded devices', 'Mobile devices'], answer: 0 },
            { q: 'Embedded OS runs on:', options: ['Specialized devices', 'Desktop computers', 'Servers', 'Mainframes'], answer: 0 },
            { q: 'Hard real-time system must meet:', options: ['Strict deadlines', 'Loose deadlines', 'No deadlines', 'Batch targets'], answer: 0 },
            { q: 'Soft real-time system can miss:', options: ['Occasional deadlines', 'All deadlines', 'Only critical deadlines', 'No deadlines'], answer: 0 },
            { q: 'Network OS manages:', options: ['Network resources', 'Single desktop', 'Mobile device', 'Embedded system'], answer: 0 },
            { q: 'Client-server OS has:', options: ['Centralized servers and clients', 'Peer-to-peer nodes', 'No servers', 'Only clients'], answer: 0 },
            { q: 'Peer-to-peer OS has:', options: ['Equal nodes sharing resources', 'Central server', 'No resource sharing', 'Client only'], answer: 0 }
          ]
        },
        {
          id: 'os-types-g2',
          title: 'Module 2',
          questions: [
            { q: 'RTOS stands for:', options: ['Real-Time Operating System', 'Rapid Task Operating System', 'Remote Terminal OS', 'Real Task OS'], answer: 0 },
            { q: 'Which is an example of RTOS?', options: ['VxWorks', 'Windows 10', 'Ubuntu', 'Android'], answer: 0 },
            { q: 'Desktop OS examples:', options: ['Windows, macOS, Linux', 'Android, iOS', 'VxWorks, QNX', 'Embedded Linux'], answer: 0 },
            { q: 'Mobile OS examples:', options: ['Android, iOS', 'Windows 10, Ubuntu', 'macOS, Linux', 'VxWorks, QNX'], answer: 0 },
            { q: 'Server OS examples:', options: ['Windows Server, Ubuntu Server', 'Android, iOS', 'Windows 10, macOS', 'VxWorks, QNX'], answer: 0 },
            { q: 'Mainframe OS handles:', options: ['Large-scale processing', 'Mobile apps', 'Desktop apps', 'Embedded systems'], answer: 0 },
            { q: 'z/OS is used on:', options: ['IBM mainframes', 'Desktop PCs', 'Mobile phones', 'Embedded devices'], answer: 0 },
            { q: 'Single-user OS allows:', options: ['One user at a time', 'Multiple users', 'Network access only', 'Batch processing'], answer: 0 },
            { q: 'Multi-user OS allows:', options: ['Multiple users simultaneously', 'Single user only', 'Only one process', 'No user interaction'], answer: 0 },
            { q: 'Cloud OS runs on:', options: ['Virtualized infrastructure', 'Physical desktop', 'Mobile device', 'Embedded chip'], answer: 0 }
          ]
        },
        {
          id: 'os-types-g3',
          title: 'Module 3',
          questions: [
            { q: 'Kernel types include:', options: ['Monolithic, Micro, Hybrid', 'Large, Small, Medium', 'Fast, Slow, Medium', 'Local, Remote, Distributed'], answer: 0 },
            { q: 'Monolithic kernel runs:', options: ['All OS services in kernel space', 'Most services in user space', 'Only drivers in kernel', 'All in user space'], answer: 0 },
            { q: 'Microkernel keeps:', options: ['Minimal services in kernel', 'All services in kernel', 'No kernel', 'Only file system in kernel'], answer: 0 },
            { q: 'Linux uses which kernel type?', options: ['Monolithic', 'Microkernel', 'Hybrid', 'Exokernel'], answer: 0 },
            { q: 'Windows uses which kernel type?', options: ['Hybrid', 'Monolithic', 'Microkernel', 'Exokernel'], answer: 0 },
            { q: 'Exokernel provides:', options: ['Direct hardware access to apps', 'Virtual machine abstraction', 'Minimal kernel services', 'Full OS services'], answer: 0 },
            { q: 'L4 microkernel is known for:', options: ['High performance and small size', 'Large feature set', 'Built-in GUI', 'File system'], answer: 0 },
            { q: 'Loadable kernel modules allow:', options: ['Dynamic driver loading', 'Static kernel only', 'No drivers', 'User-space drivers'], answer: 0 },
            { q: 'Kernel space has:', options: ['Full hardware access', 'Limited access', 'No access', 'User-level access'], answer: 0 },
            { q: 'User space has:', options: ['Restricted hardware access', 'Full access', 'Kernel access', 'Driver access'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
