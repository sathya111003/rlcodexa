export const osModule = {
  id: 'os',
  title: 'Operating Systems',
  icon: '💻',
  subModules: [
    {
      id: 'os-process',
      title: 'Process Management',
      groups: [
        {
          id: 'os-process-g1',
          title: 'Module 1',
          questions: [
            { q: 'A process is:', options: ['Program in execution', 'Program on disk', 'Thread', 'File'], answer: 0 },
            { q: 'Round Robin scheduling uses:', options: ['Time quantum', 'Priority', 'FCFS', 'SJF'], answer: 0 },
            { q: 'Deadlock prevention ensures:', options: ['At least one condition never holds', 'All conditions hold', 'No circular wait', 'Preemption'], answer: 0 },
            { q: 'Semaphore is used for:', options: ['Process synchronization', 'Memory management', 'File management', 'I/O management'], answer: 0 },
            { q: 'Which is NOT a process state?', options: ['Compiling', 'Running', 'Ready', 'Waiting'], answer: 0 },
            { q: 'Process states include all EXCEPT:', options: ['Terminated', 'Running', 'Ready', 'Waiting'], answer: 0 },
            { q: 'PCB stands for:', options: ['Process Control Block', 'Program Control Block', 'Process Control Buffer', 'Program Control Buffer'], answer: 0 },
            { q: 'PCB contains:', options: ['Process state, PC, registers, etc.', 'Only process ID', 'Only program code', 'File data'], answer: 0 },
            { q: 'Context switch involves:', options: ['Saving and loading process state', 'Switching CPU mode', 'Changing memory', 'Updating files'], answer: 0 },
            { q: 'Degree of multiprogramming means:', options: ['Number of processes in memory', 'Number of CPU cores', 'Number of users', 'Number of programs on disk'], answer: 0 }
          ]
        },
        {
          id: 'os-process-g2',
          title: 'Module 2',
          questions: [
            { q: 'FCFS scheduling is:', options: ['Non-preemptive', 'Preemptive', 'Both', 'Neither'], answer: 0 },
            { q: 'SJF is optimal for minimizing:', options: ['Average waiting time', 'Response time', 'Throughput', 'Turnaround time'], answer: 0 },
            { q: 'Priority scheduling can cause:', options: ['Starvation', 'Deadlock', 'Thrashing', 'Fragmentation'], answer: 0 },
            { q: 'Aging solves:', options: ['Starvation in priority scheduling', 'Deadlock', 'Fragmentation', 'Thrashing'], answer: 0 },
            { q: 'Multilevel queue scheduling has:', options: ['Multiple queues with different priorities', 'Single queue', 'No queues', 'Priority inversion'], answer: 0 },
            { q: 'Multilevel feedback queue allows:', options: ['Processes to move between queues', 'Only fixed queues', 'No queue changes', 'One queue only'], answer: 0 },
            { q: 'Response time is:', options: ['Time from submission to first response', 'Total execution time', 'Time in waiting queue', 'CPU burst time'], answer: 0 },
            { q: 'Turnaround time is:', options: ['Completion time - arrival time', 'CPU burst time', 'Waiting time', 'Response time'], answer: 0 },
            { q: 'Throughput measures:', options: ['Processes completed per unit time', 'CPU utilization', 'Response time', 'Waiting time'], answer: 0 },
            { q: 'CPU burst vs I/O burst — CPU burst is:', options: ['Time process uses CPU', 'Time process uses I/O', 'Total process time', 'Waiting time'], answer: 0 }
          ]
        },
        {
          id: 'os-process-g3',
          title: 'Module 3',
          questions: [
            { q: 'Mutual exclusion means:', options: ['Only one process in critical section', 'Multiple processes in CS', 'No process in CS', 'Shared access'], answer: 0 },
            { q: 'Critical section is:', options: ['Code segment accessing shared resources', 'Main program loop', 'Process creation code', 'Kernel code'], answer: 0 },
            { q: 'Peterson solution requires:', options: ['Two processes only', 'Any number of processes', 'Hardware support', 'No waiting'], answer: 0 },
            { q: 'Mutex vs Semaphore — mutex allows:', options: ['One thread to access resource', 'Multiple threads', 'No threads', 'Only kernel threads'], answer: 0 },
            { q: 'Counting semaphore can have:', options: ['Any non-negative integer value', 'Only 0 or 1', 'Only positive values', 'Negative values only'], answer: 0 },
            { q: 'Deadlock requires all EXCEPT:', options: ['Preemption', 'Mutual exclusion', 'Hold and wait', 'Circular wait'], answer: 0 },
            { q: 'Deadlock avoidance uses:', options: ['Bankers algorithm', 'Dijkstra algorithm', 'Round Robin', 'FCFS'], answer: 0 },
            { q: 'Deadlock detection uses:', options: ['Wait-for graph', 'Resource allocation graph', 'Both graphs', 'Neither'], answer: 2 },
            { q: 'Monitor is:', options: ['High-level synchronization construct', 'Hardware device', 'Process state', 'Memory region'], answer: 0 },
            { q: 'Condition variable is used with:', options: ['Monitor', 'Semaphore', 'Mutex', 'Spinlock'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'os-memory',
      title: 'Memory Management',
      groups: [
        {
          id: 'os-memory-g1',
          title: 'Module 1',
          questions: [
            { q: 'Paging eliminates:', options: ['External fragmentation', 'Internal fragmentation', 'Both', 'Neither'], answer: 0 },
            { q: 'LRU is a:', options: ['Page replacement algorithm', 'CPU scheduler', 'Disk scheduler', 'Memory allocator'], answer: 0 },
            { q: 'Virtual memory uses:', options: ['Paging + Swapping', 'Only Paging', 'Only Swapping', 'Segmentation'], answer: 0 },
            { q: 'TLB stands for:', options: ['Translation Lookaside Buffer', 'Table Lookup Buffer', 'Translation Local Buffer', 'Transfer Lookup Buffer'], answer: 0 },
            { q: 'Thrashing occurs when:', options: ['High page fault rate', 'Low CPU utilization', 'Enough memory', 'Fast disk'], answer: 0 },
            { q: 'Contiguous memory allocation has:', options: ['Fixed or dynamic partitions', 'Pages', 'Segments', 'Virtual pages'], answer: 0 },
            { q: 'Fixed partition size leads to:', options: ['Internal fragmentation', 'External fragmentation', 'No fragmentation', 'Compaction'], answer: 0 },
            { q: 'Dynamic partition leads to:', options: ['External fragmentation', 'Internal fragmentation', 'No fragmentation', 'Paging'], answer: 0 },
            { q: 'Compaction solves:', options: ['External fragmentation', 'Internal fragmentation', 'Both', 'Neither'], answer: 0 },
            { q: 'First-fit allocation selects:', options: ['First available hole large enough', 'Smallest sufficient hole', 'Largest hole', 'Random hole'], answer: 0 }
          ]
        },
        {
          id: 'os-memory-g2',
          title: 'Module 2',
          questions: [
            { q: 'Page size is typically:', options: ['Power of 2 (e.g., 4 KB)', 'Any size', 'Always 1 KB', 'Variable size'], answer: 0 },
            { q: 'Page table maps:', options: ['Virtual page to physical frame', 'Process to memory', 'File to disk', 'User to kernel'], answer: 0 },
            { q: 'Multilevel page table reduces:', options: ['Page table memory overhead', 'Page fault rate', 'TLB misses', 'Context switch time'], answer: 0 },
            { q: 'Inverted page table has:', options: ['One entry per physical frame', 'One entry per virtual page', 'No entries', 'Multiple entries per frame'], answer: 0 },
            { q: 'Segmentation divides memory into:', options: ['Logical segments (code, data, stack)', 'Fixed-size pages', 'Variable frames', 'Blocks'], answer: 0 },
            { q: 'Segment table has:', options: ['Base and limit for each segment', 'Page number', 'Frame number', 'Offset only'], answer: 0 },
            { q: 'Segmentation vs paging — segmentation is:', options: ['Visible to programmer', 'Transparent to programmer', 'Faster', 'More efficient'], answer: 0 },
            { q: 'Segmented paging combines:', options: ['Segmentation and paging', 'Only segmentation', 'Only paging', 'Allocation methods'], answer: 0 },
            { q: 'Logical address consists of:', options: ['Page number + offset', 'Segment only', 'Frame number + offset', 'Physical address'], answer: 0 },
            { q: 'Physical address is obtained from:', options: ['Page table lookup', 'Direct conversion', 'CPU register', 'Disk'], answer: 0 }
          ]
        },
        {
          id: 'os-memory-g3',
          title: 'Module 3',
          questions: [
            { q: 'Demand paging loads pages:', options: ['Only when accessed', 'At program start', 'All at once', 'Never'], answer: 0 },
            { q: 'Valid-invalid bit in page table indicates:', options: ['If page is in memory', 'If page is writable', 'If page is executable', 'If page is cached'], answer: 0 },
            { q: 'Page fault causes:', options: ['OS loads page from disk', 'Process terminates', 'Memory allocation', 'TLB update'], answer: 0 },
            { q: 'Page replacement selects:', options: ['Victim page to evict', 'New page to load', 'Process to run', 'Memory to allocate'], answer: 0 },
            { q: 'FIFO may suffer from:', options: ["Beladys anomaly", 'Starvation', 'Deadlock', 'Thrashing'], answer: 0 },
            { q: 'Optimal page replacement replaces:', options: ['Page used farthest in future', 'Oldest page', 'Least recently used', 'Most recently used'], answer: 0 },
            { q: 'LRU approximation uses:', options: ['Reference bit', 'Counter', 'Queue', 'Stack'], answer: 0 },
            { q: 'Working set model controls:', options: ['Degree of multiprogramming', 'Page size', 'CPU scheduling', 'I/O operations'], answer: 0 },
            { q: 'Page fault frequency (PFF) adjusts:', options: ['Memory allocation per process', 'Page size', 'CPU quantum', 'Swap space'], answer: 0 },
            { q: 'Copy-on-write optimization:', options: ['Shares pages until write occurs', 'Copies pages immediately', 'No sharing', 'Always writes'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
