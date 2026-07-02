export const algorithmsModule = {
  id: 'algorithms',
  title: 'Algorithms',
  icon: '⚡',
  subModules: [
    {
      id: 'algo-sorting',
      title: 'Sorting Algorithms',
      groups: [
        {
          id: 'algo-sorting-g1',
          title: 'Module 1',
          questions: [
            { q: 'Best time complexity of Quick Sort:', options: ['O(n log n)', 'O(n²)', 'O(n)', 'O(log n)'], answer: 0 },
            { q: 'Which sort is NOT comparison-based?', options: ['Counting Sort', 'Merge Sort', 'Quick Sort', 'Heap Sort'], answer: 0 },
            { q: 'Merge Sort has space complexity of:', options: ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], answer: 0 },
            { q: 'Insertion Sort best case time:', options: ['O(n)', 'O(n²)', 'O(log n)', 'O(n log n)'], answer: 0 },
            { q: 'Which algorithm is used in Arrays.sort() in Java?', options: ['Dual-Pivot QuickSort', 'Merge Sort', 'Heap Sort', 'Tim Sort'], answer: 0 },
            { q: 'Bubble Sort worst case time:', options: ['O(n²)', 'O(n log n)', 'O(n)', 'O(log n)'], answer: 0 },
            { q: 'Selection Sort selects:', options: ['Minimum element each pass', 'Maximum element', 'Median element', 'Random element'], answer: 0 },
            { q: 'Stable sort preserves:', options: ['Relative order of equal elements', 'Element values', 'Array size', 'Memory layout'], answer: 0 },
            { q: 'Which is NOT stable?', options: ['Quick Sort', 'Merge Sort', 'Insertion Sort', 'Bubble Sort'], answer: 0 },
            { q: 'In-place sort uses:', options: ['O(1) extra space', 'O(n) extra space', 'O(log n) extra space', 'O(n²) extra space'], answer: 0 }
          ]
        },
        {
          id: 'algo-sorting-g2',
          title: 'Module 2',
          questions: [
            { q: 'Counting Sort works with:', options: ['Integer keys in a range', 'Any data type', 'Strings only', 'Floating points'], answer: 0 },
            { q: 'Radix Sort sorts by:', options: ['Individual digit positions', 'Comparing elements', 'Random order', 'Reverse order'], answer: 0 },
            { q: 'Bucket Sort distributes elements into:', options: ['Buckets then sorts each', 'One bucket', 'Two halves', 'Sorted order'], answer: 0 },
            { q: 'Counting Sort time complexity:', options: ['O(n + k)', 'O(n log n)', 'O(n²)', 'O(2ⁿ)'], answer: 0 },
            { q: 'Tim Sort is used in:', options: ['Python and Java', 'C++ only', 'JavaScript only', 'Ruby only'], answer: 0 },
            { q: 'Shell Sort is an optimization of:', options: ['Insertion Sort', 'Bubble Sort', 'Selection Sort', 'Merge Sort'], answer: 0 },
            { q: 'Comb Sort improves upon:', options: ['Bubble Sort', 'Quick Sort', 'Merge Sort', 'Heap Sort'], answer: 0 },
            { q: 'Heap Sort uses which data structure?', options: ['Heap', 'Stack', 'Queue', 'Tree'], answer: 0 },
            { q: 'Quick Sort worst case time:', options: ['O(n²)', 'O(n log n)', 'O(n)', 'O(log n)'], answer: 0 },
            { q: 'Which sort has the best worst-case time?', options: ['Merge Sort', 'Quick Sort', 'Insertion Sort', 'Bubble Sort'], answer: 0 }
          ]
        },
        {
          id: 'algo-sorting-g3',
          title: 'Module 3',
          questions: [
            { q: 'Divide and conquer sorting examples:', options: ['Merge Sort, Quick Sort', 'Bubble Sort, Selection Sort', 'Insertion Sort, Shell Sort', 'Counting Sort, Radix Sort'], answer: 0 },
            { q: 'Comparison-based sort lower bound is:', options: ['Ω(n log n)', 'Ω(n)', 'Ω(n²)', 'Ω(2ⁿ)'], answer: 0 },
            { q: 'Adaptive sort performs better on:', options: ['Nearly sorted data', 'Reverse sorted data', 'Random data', 'Duplicate data'], answer: 0 },
            { q: 'External sort is used when:', options: ['Data exceeds RAM', 'Data is small', 'Data is sorted', 'Data is unsorted'], answer: 0 },
            { q: 'Which sort is best for nearly sorted data?', options: ['Insertion Sort', 'Merge Sort', 'Quick Sort', 'Heap Sort'], answer: 0 },
            { q: 'Sort stability matters when:', options: ['Sorting by multiple keys', 'Sorting integers', 'Sorting floats', 'Sorting strings'], answer: 0 },
            { q: 'Dutch national flag problem sorts:', options: ['Three distinct values', 'Two values', 'Any values', 'Binary values'], answer: 0 },
            { q: 'Bead sort is:', options: ['A natural number sort', 'Comparison sort', 'Stable sort', 'In-place sort'], answer: 0 },
            { q: 'Pancake sorting uses:', options: ['Prefix reversals', 'Adjacent swaps', 'Comparisons only', 'Counting'], answer: 0 },
            { q: 'Bitonic sort is a:', options: ['Parallel sorting algorithm', 'Sequential sort', 'In-place sort', 'Stable sort'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'algo-search',
      title: 'Searching & Recursion',
      groups: [
        {
          id: 'algo-search-g1',
          title: 'Module 1',
          questions: [
            { q: 'Binary search requires the array to be:', options: ['Sorted', 'Unsorted', 'Any order', 'Random'], answer: 0 },
            { q: 'Time complexity of binary search:', options: ['O(log n)', 'O(n)', 'O(n log n)', 'O(1)'], answer: 0 },
            { q: 'Fibonacci series uses which paradigm?', options: ['Both Recursion & Iteration', 'Recursion', 'Iteration only', 'Neither'], answer: 0 },
            { q: 'Which is NOT an algorithmic paradigm?', options: ['Backward Tracking', 'Divide & Conquer', 'Greedy', 'Dynamic Programming'], answer: 0 },
            { q: 'Tower of Hanoi has time complexity:', options: ['O(2ⁿ)', 'O(n²)', 'O(n log n)', 'O(n)'], answer: 0 },
            { q: 'Linear search time complexity:', options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'], answer: 0 },
            { q: 'Ternary search divides array into:', options: ['3 parts', '2 parts', '4 parts', 'n parts'], answer: 0 },
            { q: 'Exponential search is useful for:', options: ['Unbounded/infinite arrays', 'Small arrays', 'Sorted arrays only', 'Reverse arrays'], answer: 0 },
            { q: 'Interpolation search works best on:', options: ['Uniformly distributed data', 'Random data', 'Sorted data only', 'String data'], answer: 0 },
            { q: 'Jump search jumps by:', options: ['√n steps', 'n/2 steps', 'log n steps', 'n steps'], answer: 0 }
          ]
        },
        {
          id: 'algo-search-g2',
          title: 'Module 2',
          questions: [
            { q: 'Recursion requires:', options: ['Base case and recursive case', 'Only base case', 'Only recursive case', 'Loop'], answer: 0 },
            { q: 'Stack overflow in recursion occurs when:', options: ['Too many recursive calls', 'Base case is missing', 'Recursion is too deep', 'Both missing base and too deep'], answer: 3 },
            { q: 'Tail recursion optimization:', options: ['Reuses stack frame', 'Creates new stack', 'Uses heap', 'Uses registers'], answer: 0 },
            { q: 'Factorial of n using recursion has complexity:', options: ['O(n)', 'O(n²)', 'O(2ⁿ)', 'O(log n)'], answer: 0 },
            { q: 'Memoization stores:', options: ['Results of expensive function calls', 'Function definitions', 'Variable values', 'Memory addresses'], answer: 0 },
            { q: 'Divide and conquer has how many steps?', options: ['Divide, Conquer, Combine', 'Divide, Conquer', 'Divide only', 'Conquer only'], answer: 0 },
            { q: 'Which is NOT a divide and conquer algorithm?', options: ['Insertion Sort', 'Merge Sort', 'Quick Sort', 'Binary Search'], answer: 0 },
            { q: 'Strassen algorithm multiplies matrices in:', options: ['O(n²·⁸¹)', 'O(n³)', 'O(n²)', 'O(n log n)'], answer: 0 },
            { q: 'Master theorem solves:', options: ['Recurrence relations', 'Sorting problems', 'Search problems', 'Graph problems'], answer: 0 },
            { q: 'Recurrence for binary search: T(n) =', options: ['T(n/2) + O(1)', '2T(n/2) + O(n)', 'T(n-1) + O(1)', 'T(n/2) + O(n)'], answer: 0 }
          ]
        },
        {
          id: 'algo-search-g3',
          title: 'Module 3',
          questions: [
            { q: 'Backtracking explores:', options: ['All solutions and backtracks on failure', 'Only one path', 'Only optimal path', 'Random paths'], answer: 0 },
            { q: 'N-Queens problem uses:', options: ['Backtracking', 'Dynamic programming', 'Greedy', 'Divide and conquer'], answer: 0 },
            { q: 'Greedy algorithm makes:', options: ['Locally optimal choice each step', 'Globally optimal choice', 'Random choice', 'All choices'], answer: 0 },
            { q: 'Dijkstra is:', options: ['A greedy algorithm', 'A dynamic programming algorithm', 'A backtracking algorithm', 'A divide and conquer algorithm'], answer: 0 },
            { q: 'Dynamic programming uses:', options: ['Overlapping subproblems and optimal substructure', 'Only recursion', 'Only iteration', 'Only memoization'], answer: 0 },
            { q: '0/1 Knapsack is solved using:', options: ['Dynamic programming', 'Greedy', 'Backtracking', 'Divide and conquer'], answer: 0 },
            { q: 'Fractional Knapsack is solved using:', options: ['Greedy', 'Dynamic programming', 'Backtracking', 'Divide and conquer'], answer: 0 },
            { q: 'Longest Common Subsequence uses:', options: ['Dynamic programming', 'Greedy', 'Backtracking', 'DFS'], answer: 0 },
            { q: 'Huffman coding uses which approach?', options: ['Greedy', 'Dynamic programming', 'Backtracking', 'Divide and conquer'], answer: 0 },
            { q: 'Branch and bound is used for:', options: ['Optimization problems', 'Sorting', 'Searching', 'Traversal'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
