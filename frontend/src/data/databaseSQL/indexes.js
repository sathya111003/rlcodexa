export const indexesModule = {
  id: 'indexes-performance',
  title: 'Indexes & Performance',
  icon: '⚡',
  subModules: [
    {
      id: 'index-basics',
      title: 'Index Types',
      groups: [
        {
          id: 'index-basics-g1',
          title: 'Module 1',
          questions: [
            { q: 'Indexes speed up:', options: ['SELECT queries (data retrieval)', 'INSERT operations', 'UPDATE operations', 'DELETE operations'], answer: 0 },
            { q: 'Indexes slow down:', options: ['INSERT/UPDATE/DELETE (maintenance overhead)', 'SELECT queries', 'JOIN operations', 'WHERE clauses'], answer: 0 },
            { q: 'B-tree index is good for:', options: ['Equality and range queries', 'Only equality', 'Full-text search', 'Geospatial queries'], answer: 0 },
            { q: 'Hash index is good for:', options: ['Equality comparisons only', 'Range queries', 'Sort order', 'Pattern matching'], answer: 0 },
            { q: 'Bitmap index is good for:', options: ['Low-cardinality columns (few distinct values)', 'High-cardinality columns', 'Primary key columns', 'Text columns'], answer: 0 },
            { q: 'Full-text index is used for:', options: ['Text search in large text columns', 'Numeric comparisons', 'Date range queries', 'Exact matches'], answer: 0 },
            { q: 'Spatial index is used for:', options: ['Geographic/GIS data queries', 'Regular text search', 'Numeric sorting', 'Date queries'], answer: 0 },
            { q: 'Partial index (PostgreSQL):', options: ['Index on subset of rows (WHERE clause)', 'Incomplete index', 'Broken index', 'Partial column index'], answer: 0 },
            { q: 'Expression index:', options: ['Index on expression/function of column', 'Index on raw column only', 'Index on multiple tables', 'Index on database'], answer: 0 },
            { q: 'Covering index (includes all query columns):', options: ['Eliminates table access (index-only scan)', 'Increases I/O', 'Reduces index size', 'Slows queries'], answer: 0 }
          ]
        },
        {
          id: 'index-basics-g2',
          title: 'Module 2',
          questions: [
            { q: 'Clustered index determines:', options: ['Physical order of data rows on disk', 'Logical order only', 'Index order only', 'No ordering'], answer: 0 },
            { q: 'How many clustered indexes per table?', options: ['Only one (data stored once)', 'Multiple allowed', 'None required', 'Up to ten'], answer: 0 },
            { q: 'Clustered index leaf level contains:', options: ['Actual data rows', 'Pointers to data rows', 'Index entries', 'Page numbers'], answer: 0 },
            { q: 'Primary key often creates:', options: ['Clustered index by default (in SQL Server/MySQL)', 'Non-clustered index', 'No index', 'Hash index'], answer: 0 },
            { q: 'Non-clustered index leaf contains:', options: ['Pointer to data row (or clustered key)', 'Actual data row', 'Full table copy', 'Index metadata'], answer: 0 },
            { q: 'Multiple non-clustered indexes:', options: ['Allowed per table (up to 999 in SQL Server)', 'Only one allowed', 'Not recommended', 'Same as clustered'], answer: 0 },
            { q: 'Non-clustered index on clustered table:', options: ['Stores clustering key as row locator', 'Stores RID (physical address)', 'Stores data directly', 'No pointer needed'], answer: 0 },
            { q: 'Heap table (no clustered index):', options: ['Data stored unordered, RID used for pointer', 'Data ordered by primary key', 'No indexes possible', 'Always slower'], answer: 0 },
            { q: 'Index on heap uses:', options: ['Physical RID (file, page, slot) as pointer', 'Clustering key', 'Primary key value', 'Hash value'], answer: 0 },
            { q: 'Clustered vs non-clustered — clustered is:', options: ['Faster for range queries (physical order)', 'Faster for point queries', 'Smaller size', 'Easier to create'], answer: 0 }
          ]
        },
        {
          id: 'index-basics-g3',
          title: 'Module 3',
          questions: [
            { q: 'Composite index is on:', options: ['Multiple columns ordered by priority', 'Single column only', 'All table columns', 'Random columns'], answer: 0 },
            { q: 'Composite index column order matters:', options: ['Leftmost prefix for index usage', 'No effect', 'Reverse order', 'Alphabetical only'], answer: 0 },
            { q: 'Index with INCLUDE columns (SQL Server):', options: ['Adds non-key columns to leaf level', 'Adds to key columns', 'Creates separate index', 'No effect'], answer: 0 },
            { q: 'Filtered index (SQL Server):', options: ['Index on subset of rows', 'Full table index', 'Index on filtered columns', 'Temporary index'], answer: 0 },
            { q: 'Unique index ensures:', options: ['No duplicate values in indexed columns', 'Faster queries', 'Smaller index', 'No NULLs'], answer: 0 },
            { q: 'Creating index on large table:', options: ['Takes time and blocks writes (in some DBs)', 'Instant operation', 'No blocking', 'Reads only'], answer: 0 },
            { q: 'CREATE INDEX CONCURRENTLY (PostgreSQL):', options: ['Creates index without blocking writes', 'Faster index creation', 'Read-only mode', 'No index created'], answer: 0 },
            { q: 'Index maintenance (rebuild/reorganize):', options: ['Fixes fragmentation over time', 'Creates new index', 'Drops old index', 'No effect'], answer: 0 },
            { q: 'Index fragmentation causes:', options: ['More I/O and slower performance', 'Faster queries', 'Smaller index', 'No effect'], answer: 0 },
            { q: 'Missing index detection:', options: ['Using query execution plan / DMVs', 'Automatic creation', 'Manual checking only', 'Not possible'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'query-opt',
      title: 'Query Optimization',
      groups: [
        {
          id: 'query-opt-g1',
          title: 'Module 1',
          questions: [
            { q: 'EXPLAIN (or EXPLAIN PLAN) shows:', options: ['Query execution plan chosen by optimizer', 'Query results', 'Table definitions', 'Index definitions'], answer: 0 },
            { q: 'EXPLAIN ANALYZE (PostgreSQL):', options: ['Executes query and shows actual vs estimated', 'Only estimates', 'Shows plan without executing', 'Shows errors'], answer: 0 },
            { q: 'Table scan (full scan) reads:', options: ['All rows in table sequentially', 'Indexed rows only', 'Few rows only', 'No rows'], answer: 0 },
            { q: 'Index seek is:', options: ['Efficient direct lookup via B-tree', 'Full index scan', 'Table scan using index', 'Index creation'], answer: 0 },
            { q: 'Index scan is:', options: ['Reading entire index structure', 'Direct row lookup', 'Table scan', 'No scanning'], answer: 0 },
            { q: 'Which is fastest?', options: ['Index seek', 'Index scan', 'Table scan', 'All same speed'], answer: 0 },
            { q: 'SELECT * is discouraged because:', options: ['Retrieves unnecessary columns, increases I/O', 'Syntax is slower', 'Breaks queries', 'Cannot use WHERE'], answer: 0 },
            { q: 'Using functions on indexed column in WHERE:', options: ['Prevents index usage (unless function-based index)', 'Still uses index', 'Faster than without function', 'No effect'], answer: 0 },
            { q: 'OR conditions can cause:', options: ['Index not being used efficiently', 'Faster execution', 'Better optimization', 'No effect'], answer: 0 },
            { q: 'LIKE with leading wildcard (%abc):', options: ['Cannot use index efficiently', 'Uses index normally', 'Faster scan', 'Index-only scan'], answer: 0 }
          ]
        },
        {
          id: 'query-opt-g2',
          title: 'Module 2',
          questions: [
            { q: 'Query optimizer uses:', options: ['Table statistics (row count, distribution)', 'Random guesses', 'Fixed rules only', 'No data'], answer: 0 },
            { q: 'Outdated statistics cause:', options: ['Poor query plans and slow performance', 'Better plans', 'No effect', 'Faster execution'], answer: 0 },
            { q: 'UPDATE STATISTICS (or ANALYZE):', options: ['Refreshes table/index statistics', 'Updates data', 'Rebuilds indexes', 'Optimizes queries'], answer: 0 },
            { q: 'Join order in execution plan:', options: ['Determined by optimizer for efficiency', 'Written query order', 'Table creation order', 'Alphabetical order'], answer: 0 },
            { q: 'Subquery vs JOIN — join is often:', options: ['More efficient for the optimizer', 'Slower than subquery', 'Same as subquery', 'More complex'], answer: 0 },
            { q: 'EXISTS vs IN — EXISTS is often:', options: ['Better for correlated subqueries', 'Always slower', 'Same as IN', 'Cannot be compared'], answer: 0 },
            { q: 'NOT IN vs NOT EXISTS — NOT IN with NULL:', options: ['Returns empty set if subquery has NULL', 'Works fine', 'Ignores NULLs', 'Faster than NOT EXISTS'], answer: 0 },
            { q: 'UNION vs UNION ALL — use UNION ALL when:', options: ['Duplicates are acceptable or impossible', 'Duplicates must be removed', 'Sorting needed', 'All cases'], answer: 0 },
            { q: 'Minimizing result set size:', options: ['Select only needed columns and rows', 'Select all columns', 'No filtering', 'More data is better'], answer: 0 },
            { q: 'Avoiding SELECT DISTINCT when possible:', options: ['Reduces sorting overhead', 'Increases accuracy', 'Slows queries', 'No effect'], answer: 0 }
          ]
        },
        {
          id: 'query-opt-g3',
          title: 'Module 3',
          questions: [
            { q: 'Query plan caching:', options: ['Reuses compiled plan for similar queries', 'Recompiles every time', 'No caching', 'Manual caching only'], answer: 0 },
            { q: 'Parameterized queries help:', options: ['Plan reuse and prevent SQL injection', 'Only prevent injection', 'Only plan reuse', 'No benefit'], answer: 0 },
            { q: 'SQL injection occurs when:', options: ['User input is concatenated into SQL without sanitization', 'Database is offline', 'Index is missing', 'Query is slow'], answer: 0 },
            { q: 'Preventing SQL injection:', options: ['Use parameterized queries / prepared statements', 'Use more indexes', 'Use SELECT only', 'Use ORM only'], answer: 0 },
            { q: 'Prepared statement with placeholders:', options: ['Separates query from data securely', 'Executes query directly', 'Ignores parameters', 'Slower execution'], answer: 0 },
            { q: 'Query optimization is an iterative process:', options: ['Analyze, tune, test, repeat', 'One-time activity', 'Automatic only', 'No tuning needed'], answer: 0 },
            { q: 'Execution plan reading order:', options: ['Right to left, top to bottom (in most tools)', 'Left to right', 'Top to bottom only', 'Random order'], answer: 0 },
            { q: 'Cost percentage in plan:', options: ['Relative cost of each operation', 'Actual money cost', 'Time in seconds', 'CPU percentage'], answer: 0 },
            { q: 'Nested loop, Hash, Merge — which is best?', options: ['Depends on data size and indexes', 'Nested loop always', 'Hash always', 'Merge always'], answer: 0 },
            { q: 'Index hint forces:', options: ['Specific index usage for a query', 'Query optimization off', 'Table scan', 'No index use'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
