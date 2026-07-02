export const dataStructuresModule = {
  id: 'data-structures',
  title: 'Data Structures',
  icon: '🗃️',
  subModules: [
    {
      id: 'ds-arrays',
      title: 'Arrays & Strings',
      groups: [
        {
          id: 'ds-arrays-g1',
          title: 'Module 1',
          questions: [
            { q: 'Array index in most languages starts from:', options: ['0', '1', '-1', 'Depends'], answer: 0 },
            { q: 'Time complexity of accessing an array element by index:', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], answer: 0 },
            { q: 'Which is NOT a type of array operation?', options: ['Transposition', 'Traversal', 'Insertion', 'Deletion'], answer: 0 },
            { q: 'String in C is terminated by:', options: ['\\0', '\\n', '\\t', '\\r'], answer: 0 },
            { q: 'What does strlen("hello") return?', options: ['5', '6', '4', '7'], answer: 0 },
            { q: 'An array stores elements in:', options: ['Contiguous memory', 'Random memory', 'Linked memory', 'Stack memory'], answer: 0 },
            { q: 'What is the time complexity for inserting at the end of a dynamic array?', options: ['O(1) amortized', 'O(n)', 'O(log n)', 'O(n²)'], answer: 0 },
            { q: 'What is a sparse array?', options: ['Most elements are empty', 'All elements are filled', 'Array of strings', 'Multidimensional array'], answer: 0 },
            { q: 'Which operation has O(n) time for an array?', options: ['Searching an element', 'Access by index', 'Getting length', 'Updating a known index'], answer: 0 },
            { q: 'Array vs Linked List — array advantage:', options: ['Random access O(1)', 'Dynamic size', 'Easy insertion', 'No memory waste'], answer: 0 }
          ]
        },
        {
          id: 'ds-arrays-g2',
          title: 'Module 2',
          questions: [
            { q: 'strcat() function is used for:', options: ['String concatenation', 'String comparison', 'String copy', 'String length'], answer: 0 },
            { q: 'strcmp() returns 0 when strings are:', options: ['Equal', 'Different', 'First is larger', 'First is smaller'], answer: 0 },
            { q: 'String immutability means:', options: ['String cannot be changed after creation', 'String is stored in ROM', 'String has fixed length', 'String is constant'], answer: 0 },
            { q: 'What does strcpy(dest, src) do?', options: ['Copies src to dest', 'Compares src and dest', 'Concatenates src to dest', 'Finds src in dest'], answer: 0 },
            { q: 'Palindrome string reads:', options: ['Same forwards and backwards', 'Only forwards', 'Only backwards', 'In reverse order'], answer: 0 },
            { q: 'Anagram strings have:', options: ['Same characters in different order', 'Same length', 'Same first character', 'Same last character'], answer: 0 },
            { q: 'Substring is:', options: ['Contiguous sequence within a string', 'Any sequence within string', 'A single character', 'The full string'], answer: 0 },
            { q: 'KMP algorithm is used for:', options: ['Pattern matching in strings', 'String sorting', 'String reversal', 'String concatenation'], answer: 0 },
            { q: 'Trie data structure is used for:', options: ['Efficient string search and prefix matching', 'String sorting', 'String compression', 'String encryption'], answer: 0 },
            { q: 'Rabin-Karp algorithm uses:', options: ['Hashing for pattern matching', 'Recursion', 'Divide and conquer', 'Greedy approach'], answer: 0 }
          ]
        },
        {
          id: 'ds-arrays-g3',
          title: 'Module 3',
          questions: [
            { q: 'A 2D array is stored in memory as:', options: ['Row-major or column-major', 'Only row-major', 'Only column-major', 'Random order'], answer: 0 },
            { q: 'Time to access element arr[i][j] is:', options: ['O(1)', 'O(n)', 'O(m+n)', 'O(log n)'], answer: 0 },
            { q: 'Jagged array has:', options: ['Rows of different lengths', 'Equal row lengths', 'Only one row', 'No columns'], answer: 0 },
            { q: 'Dynamic array resizing typically doubles:', options: ['Capacity when full', 'Size by 1', 'Size by half', 'Capacity by 10%'], answer: 0 },
            { q: 'Array rotation shifts elements:', options: ['Cyclically to left or right', 'Only to left', 'Only to right', 'Randomly'], answer: 0 },
            { q: 'Matrix multiplication complexity is:', options: ['O(n³) for naive', 'O(n²)', 'O(n log n)', 'O(n)'], answer: 0 },
            { q: 'Transpose of a matrix swaps:', options: ['Rows and columns', 'Row values', 'Column values', 'Diagonal elements'], answer: 0 },
            { q: 'Spiral traversal of matrix follows:', options: ['Clockwise spiral order', 'Row-wise order', 'Column-wise order', 'Diagonal order'], answer: 0 },
            { q: 'Subarray vs subsequence — subarray is:', options: ['Contiguous', 'Non-contiguous', 'Any order', 'Sorted'], answer: 0 },
            { q: 'Maximum subarray sum is solved by:', options: ["Kadane's algorithm", 'Binary search', 'Merge sort', 'Quick sort'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'ds-linkedlist',
      title: 'Linked Lists',
      groups: [
        {
          id: 'ds-linkedlist-g1',
          title: 'Module 1',
          questions: [
            { q: 'A linked list node contains:', options: ['Data + pointer', 'Data only', 'Pointer only', 'Index + data'], answer: 0 },
            { q: 'Singly linked list vs array — advantage:', options: ['Dynamic size', 'Faster access', 'Less memory', 'Cache friendly'], answer: 0 },
            { q: 'To reverse a linked list iteratively, how many pointers needed?', options: ['3', '2', '1', '4'], answer: 0 },
            { q: 'In doubly linked list, each node has:', options: ['2 pointers', '1 pointer', '3 pointers', '0 pointers'], answer: 0 },
            { q: 'Detecting a cycle in linked list uses which algorithm?', options: ["Floyd's Cycle", 'Binary Search', 'Merge Sort', 'Dijkstra'], answer: 0 },
            { q: 'Head pointer of empty linked list points to:', options: ['NULL', 'Itself', 'Random address', 'Last node'], answer: 0 },
            { q: 'Insertion at beginning of singly linked list takes:', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], answer: 0 },
            { q: 'Deletion at end of singly linked list takes:', options: ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], answer: 0 },
            { q: 'Traversal of linked list takes:', options: ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], answer: 0 },
            { q: 'Linked list uses which type of memory allocation?', options: ['Dynamic', 'Static', 'Stack', 'Register'], answer: 0 }
          ]
        },
        {
          id: 'ds-linkedlist-g2',
          title: 'Module 2',
          questions: [
            { q: 'Doubly linked list reverse traversal uses:', options: ['Previous pointer', 'Next pointer', 'Head pointer', 'Tail pointer'], answer: 0 },
            { q: 'Circular linked list last node points to:', options: ['Head', 'NULL', 'Itself', 'Second node'], answer: 0 },
            { q: 'Circular linked list advantage over singly:', options: ['No null reference', 'Less memory', 'Faster access', 'Easy sorting'], answer: 0 },
            { q: 'Memory overhead of doubly vs singly LL:', options: ['Doubly uses more memory', 'Singly uses more', 'Same memory', 'No overhead'], answer: 0 },
            { q: 'Header linked list contains:', options: ['A dummy header node', 'No nodes', 'Only one node', 'Circular links'], answer: 0 },
            { q: 'Doubly linked list deletion at known node takes:', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], answer: 0 },
            { q: 'Circular linked list traversal stops when:', options: ['We reach back to start', 'We hit NULL', 'We hit the end', 'Count reaches 0'], answer: 0 },
            { q: 'Which list is best for implementing LRU cache?', options: ['Doubly linked list with hashmap', 'Singly linked list', 'Circular linked list', 'Array'], answer: 0 },
            { q: 'Doubly linked list insertion before head requires:', options: ['Updating 2 pointers', 'Updating 1 pointer', 'Updating 3 pointers', 'No pointers'], answer: 0 },
            { q: 'Josephus problem uses which structure?', options: ['Circular linked list', 'Array', 'Stack', 'Queue'], answer: 0 }
          ]
        },
        {
          id: 'ds-linkedlist-g3',
          title: 'Module 3',
          questions: [
            { q: 'Merging two sorted linked lists takes:', options: ['O(n + m)', 'O(n × m)', 'O(log n)', 'O(n²)'], answer: 0 },
            { q: 'Middle of linked list is found using:', options: ['Slow and fast pointer', 'Count and access', 'Binary search', 'Random access'], answer: 0 },
            { q: 'Nth node from end of LL uses:', options: ['Two pointers with gap', 'Single traversal', 'Recursion only', 'Stack'], answer: 0 },
            { q: 'Skip list is an extension of:', options: ['Linked list with multiple levels', 'Array', 'Stack', 'Queue'], answer: 0 },
            { q: 'Unrolled linked list stores:', options: ['Multiple elements per node', 'One element per node', 'Only strings', 'Only numbers'], answer: 0 },
            { q: 'XOR linked list uses:', options: ['XOR of previous and next addresses', 'Two pointers', 'One pointer', 'Three pointers'], answer: 0 },
            { q: 'Self-organizing list moves:', options: ['Accessed element to front', 'New element to end', 'Old element to front', 'Random element'], answer: 0 },
            { q: 'Palindrome check on linked list uses:', options: ['Reverse second half and compare', 'Stack only', 'Queue only', 'Hash table'], answer: 0 },
            { q: 'Intersection point of two LL is found by:', options: ['Aligning from same distance from end', 'Sorting', 'Hash table only', 'Binary search'], answer: 0 },
            { q: 'Clone a linked list with random pointer uses:', options: ['Interleaving nodes', 'Hashmap only', 'Array', 'Stack'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'ds-trees',
      title: 'Trees & Graphs',
      groups: [
        {
          id: 'ds-trees-g1',
          title: 'Module 1',
          questions: [
            { q: 'A binary tree node can have at most how many children?', options: ['2', '1', '3', 'Unlimited'], answer: 0 },
            { q: 'In-order traversal of BST gives:', options: ['Sorted order', 'Reverse order', 'Random', 'Level order'], answer: 0 },
            { q: 'Max nodes in a binary tree of height h:', options: ['2ʰ⁺¹ - 1', '2ʰ - 1', '2ʰ⁺¹', '2ʰ'], answer: 0 },
            { q: 'DFS uses which data structure?', options: ['Stack', 'Queue', 'Array', 'Linked list'], answer: 0 },
            { q: 'BFS uses which data structure?', options: ['Queue', 'Stack', 'Tree', 'Heap'], answer: 0 },
            { q: 'Leaf node has:', options: ['No children', 'One child', 'Two children', 'No parent'], answer: 0 },
            { q: 'Root node has:', options: ['No parent', 'No children', 'Two children', 'No sibling'], answer: 0 },
            { q: 'Height of tree with one node is:', options: ['0', '1', '-1', '2'], answer: 0 },
            { q: 'Strict binary tree has nodes with:', options: ['0 or 2 children', '0 or 1 child', 'Exactly 2 children', 'Any number'], answer: 0 },
            { q: 'Complete binary tree has all levels:', options: ['Filled except possibly last', 'Exactly filled', 'Half filled', 'Randomly filled'], answer: 0 }
          ]
        },
        {
          id: 'ds-trees-g2',
          title: 'Module 2',
          questions: [
            { q: 'Pre-order traversal visits:', options: ['Root, Left, Right', 'Left, Root, Right', 'Left, Right, Root', 'Root, Right, Left'], answer: 0 },
            { q: 'Post-order traversal visits:', options: ['Left, Right, Root', 'Root, Left, Right', 'Left, Root, Right', 'Right, Left, Root'], answer: 0 },
            { q: 'Level-order traversal is also called:', options: ['BFS traversal', 'DFS traversal', 'In-order', 'Pre-order'], answer: 0 },
            { q: 'BST property: left subtree has:', options: ['Smaller values', 'Larger values', 'Equal values', 'Any values'], answer: 0 },
            { q: 'BST search time complexity average:', options: ['O(log n)', 'O(n)', 'O(1)', 'O(n²)'], answer: 0 },
            { q: 'BST search worst case occurs when:', options: ['Tree is skewed', 'Tree is balanced', 'Tree is full', 'Tree is complete'], answer: 0 },
            { q: 'AVL tree balancing factor can be:', options: ['-1, 0, or 1', '-2 to 2', 'Only 0', 'Any integer'], answer: 0 },
            { q: 'Red-Black tree root is always:', options: ['Black', 'Red', 'Either color', 'No color'], answer: 0 },
            { q: 'Heap is a:', options: ['Complete binary tree', 'BST', 'AVL tree', 'B-tree'], answer: 0 },
            { q: 'Max-heap property: parent is:', options: ['Greater than or equal to children', 'Smaller than children', 'Equal to children', 'Unrelated'], answer: 0 }
          ]
        },
        {
          id: 'ds-trees-g3',
          title: 'Module 3',
          questions: [
            { q: 'Graph with V vertices has at most ___ edges (directed):', options: ['V(V-1)', 'V-1', 'V²', '2V'], answer: 0 },
            { q: 'Adjacency matrix space complexity:', options: ['O(V²)', 'O(V+E)', 'O(V)', 'O(E²)'], answer: 0 },
            { q: 'Adjacency list space complexity:', options: ['O(V+E)', 'O(V²)', 'O(V)', 'O(E²)'], answer: 0 },
            { q: 'Dijkstra algorithm finds:', options: ['Shortest path', 'Minimum spanning tree', 'Connected components', 'Topological order'], answer: 0 },
            { q: 'Prims algorithm finds:', options: ['Minimum spanning tree', 'Shortest path', 'All paths', 'Cycle detection'], answer: 0 },
            { q: 'Topological sort applies to:', options: ['Directed acyclic graph', 'Undirected graph', 'Cyclic graph', 'Tree only'], answer: 0 },
            { q: 'Strongly connected component means:', options: ['Every vertex reachable from every other', 'Graph is connected', 'Graph is acyclic', 'Graph is directed'], answer: 0 },
            { q: 'Kruskals algorithm uses:', options: ['Disjoint set union', 'Priority queue', 'Stack', 'Queue'], answer: 0 },
            { q: 'Bellman-Ford handles:', options: ['Negative edge weights', 'Only positive edges', 'Only unweighted', 'Only DAG'], answer: 0 },
            { q: 'Floyd-Warshall finds:', options: ['All-pairs shortest path', 'Single source shortest', 'MST', 'Maximum flow'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
