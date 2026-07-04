export const sqlBasicsModule = {
  id: 'sql-basics',
  title: 'SQL Basics',
  icon: '📝',
  subModules: [
    {
      id: 'sql-select',
      title: 'SELECT & WHERE',
      groups: [
        {
          id: 'sql-select-g1',
          title: 'Module 1',
          questions: [
            { q: 'Which clause retrieves all columns from a table?', options: ['SELECT *', 'SELECT ALL', 'GET *', 'FETCH *'], answer: 0 },
            { q: 'WHERE clause is used to:', options: ['Filter rows based on condition', 'Sort results', 'Group rows', 'Join tables'], answer: 0 },
            { q: 'Which operator checks equality in SQL?', options: ['=', '==', '===', 'EQ'], answer: 0 },
            { q: 'What does SELECT DISTINCT do?', options: ['Removes duplicate rows from result', 'Selects distinct columns', 'Filters distinct tables', 'Orders by distinct values'], answer: 0 },
            { q: 'LIKE operator with % matches:', options: ['Any sequence of characters', 'Single character', 'Exact match', 'No match'], answer: 0 },
            { q: 'IN operator checks if value is:', options: ['In a list of values', 'Between two values', 'NULL', 'Unique'], answer: 0 },
            { q: 'BETWEEN operator is:', options: ['Inclusive of boundaries', 'Exclusive of boundaries', 'Only lower bound', 'Only upper bound'], answer: 0 },
            { q: 'IS NULL checks for:', options: ['NULL values in a column', 'Empty strings', 'Zero values', 'Spaces'], answer: 0 },
            { q: 'AND vs OR — AND returns true when:', options: ['Both conditions are true', 'Either condition is true', 'Neither is true', 'One is false'], answer: 0 },
            { q: 'NOT operator:', options: ['Negates a boolean condition', 'Inverts sorting', 'Removes rows', 'Adds condition'], answer: 0 }
          ]
        },
        {
          id: 'sql-select-g2',
          title: 'Module 2',
          questions: [
            { q: 'ORDER BY sorts results by:', options: ['Specified column(s)', 'Primary key', 'Insertion order', 'Random order'], answer: 0 },
            { q: 'ORDER BY DESC sorts:', options: ['Descending (largest to smallest)', 'Ascending (smallest to largest)', 'Alphabetical order', 'Reverse alphabetical'], answer: 0 },
            { q: 'LIMIT clause restricts:', options: ['Number of rows returned', 'Number of columns', 'Query execution time', 'Memory usage'], answer: 0 },
            { q: 'OFFSET with LIMIT:', options: ['Skips specified rows before returning', 'Limits offset columns', 'Offsets the table', 'Changes sort order'], answer: 0 },
            { q: 'Alias with AS keyword:', options: ['Renames column or table in query', 'Creates new table', 'Drops column', 'Inserts data'], answer: 0 },
            { q: 'SELECT CONCAT(first, " ", last) does:', options: ['Combines strings together', 'Compares strings', 'Counts characters', 'Converts case'], answer: 0 },
            { q: 'UPPER() function converts to:', options: ['Uppercase letters', 'Lowercase letters', 'Proper case', 'Numbers'], answer: 0 },
            { q: 'LENGTH() returns:', options: ['Number of characters in string', 'Number of words', 'Column width', 'Table size'], answer: 0 },
            { q: 'SUBSTRING(str, start, len) extracts:', options: ['Part of a string', 'Whole string', 'Number from string', 'Date part'], answer: 0 },
            { q: 'COALESCE returns:', options: ['First non-NULL value', 'Last non-NULL value', 'NULL if any NULL', 'Concatenated values'], answer: 0 }
          ]
        },
        {
          id: 'sql-select-g3',
          title: 'Module 3',
          questions: [
            { q: 'CASE expression provides:', options: ['Conditional logic in queries', 'Loop iteration', 'Error handling', 'Table creation'], answer: 0 },
            { q: 'CAST function converts:', options: ['Data type to another type', 'Table structure', 'Database type', 'Query type'], answer: 0 },
            { q: 'SELECT INTO creates:', options: ['New table from query results', 'New database', 'New index', 'New view'], answer: 0 },
            { q: 'TOP (n) in SQL Server limits:', options: ['Number of rows returned (non-standard)', 'Query cost', 'Table size', 'Index depth'], answer: 0 },
            { q: 'FETCH NEXT in SQL standard:', options: ['Retrieves next N rows after OFFSET', 'Fetches next table', 'Gets next value', 'Loads next database'], answer: 0 },
            { q: 'Qualified column name like t.col:', options: ['Specifies table for column', 'Creates column alias', 'Drops column', 'Renames table'], answer: 0 },
            { q: 'SELECT without FROM is valid:', options: ['In some databases for expressions', 'Never valid', 'Always valid', 'Only for SELECT *'], answer: 0 },
            { q: 'EXISTS with subquery checks:', options: ['If subquery returns any rows', 'If subquery returns NULL', 'If value is NULL', 'If table exists'], answer: 0 },
            { q: 'WHERE 1=1 is used to:', options: ['Simplify adding dynamic conditions', 'Always return false', 'Optimize query', 'Create infinite loop'], answer: 0 },
            { q: 'Comparison with NULL yields:', options: ['Unknown (not TRUE or FALSE)', 'TRUE', 'FALSE', 'Zero'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'sql-aggregate',
      title: 'Aggregate Functions',
      groups: [
        {
          id: 'sql-aggregate-g1',
          title: 'Module 1',
          questions: [
            { q: 'COUNT(*) counts:', options: ['All rows including NULLs', 'Non-NULL rows only', 'Unique values only', 'Distinct columns'], answer: 0 },
            { q: 'COUNT(column) counts:', options: ['Non-NULL values in column', 'All rows', 'NULL values', 'Distinct values'], answer: 0 },
            { q: 'COUNT(DISTINCT col) counts:', options: ['Unique non-NULL values', 'All values', 'NULL values', 'Duplicate values'], answer: 0 },
            { q: 'SUM function works with:', options: ['Numeric columns', 'Text columns', 'Date columns', 'Any data type'], answer: 0 },
            { q: 'AVG function returns:', options: ['Arithmetic mean of values', 'Median of values', 'Mode of values', 'Sum of values'], answer: 0 },
            { q: 'AVG ignores:', options: ['NULL values in calculation', 'Zero values', 'Negative values', 'Large values'], answer: 0 },
            { q: 'MIN function returns:', options: ['Smallest value in column', 'Largest value', 'Average value', 'Total count'], answer: 0 },
            { q: 'MAX function returns:', options: ['Largest value in column', 'Smallest value', 'Average value', 'Total count'], answer: 0 },
            { q: 'Can aggregate functions be used in WHERE?', options: ['No, use HAVING instead', 'Yes, directly', 'Only COUNT', 'Only SUM'], answer: 0 },
            { q: 'Aggregate functions operate on:', options: ['Set of rows', 'Single row', 'Single column value', 'Entire table'], answer: 0 }
          ]
        },
        {
          id: 'sql-aggregate-g2',
          title: 'Module 2',
          questions: [
            { q: 'GROUP BY groups rows with:', options: ['Same values in specified columns', 'Different values', 'NULL values only', 'Unique values'], answer: 0 },
            { q: 'GROUP BY is placed:', options: ['After WHERE, before ORDER BY', 'Before WHERE', 'After ORDER BY', 'At end of query'], answer: 0 },
            { q: 'Columns in SELECT must be in:', options: ['GROUP BY or aggregate functions', 'ORDER BY clause', 'WHERE clause', 'No restriction'], answer: 0 },
            { q: 'GROUP BY 1 means:', options: ['Group by first column in SELECT', 'Group by one column', 'No grouping', 'Group by primary key'], answer: 0 },
            { q: 'Multiple columns in GROUP BY:', options: ['Groups by combination of values', 'Groups by first column only', 'Errors', 'Groups by last column only'], answer: 0 },
            { q: 'GROUP BY NULL groups:', options: ['NULLs together in one group', 'NULLs as separate groups', 'NULLs excluded', 'Errors'], answer: 0 },
            { q: 'SELECT dept, COUNT(*) FROM emp GROUP BY dept:', options: ['Count of employees per department', 'Total employees', 'Department list', 'All employees'], answer: 0 },
            { q: 'SELECT year, SUM(sales) FROM data GROUP BY year:', options: ['Total sales per year', 'Sales per month', 'Year list', 'Total rows'], answer: 0 },
            { q: 'GROUP BY without aggregate is:', options: ['Same as SELECT DISTINCT', 'Invalid syntax', 'Slower than DISTINCT', 'Not allowed'], answer: 0 },
            { q: 'GROUP BY column alias is:', options: ['Not allowed in standard SQL', 'Allowed in all databases', 'Only in MySQL', 'Only in PostgreSQL'], answer: 0 }
          ]
        },
        {
          id: 'sql-aggregate-g3',
          title: 'Module 3',
          questions: [
            { q: 'HAVING filters:', options: ['Groups after aggregation', 'Rows before grouping', 'Both rows and groups', 'Tables in join'], answer: 0 },
            { q: 'HAVING vs WHERE — WHERE filters:', options: ['Rows before grouping', 'Groups after grouping', 'Aggregated results', 'Join results'], answer: 0 },
            { q: 'HAVING SUM(amount) > 1000 filters:', options: ['Groups with total amount over 1000', 'Rows with amount over 1000', 'Tables with amount', 'Columns with amount'], answer: 0 },
            { q: 'Can HAVING be used without GROUP BY?', options: ['Yes, treats whole table as one group', 'No, requires GROUP BY', 'Only with WHERE', 'Only with ORDER BY'], answer: 0 },
            { q: 'HAVING COUNT(*) > 5 means:', options: ['Groups with more than 5 rows', 'Rows with count > 5', 'Columns with count > 5', 'Tables with 5 rows'], answer: 0 },
            { q: 'WHERE + GROUP BY + HAVING + ORDER BY order:', options: ['WHERE → GROUP BY → HAVING → ORDER BY', 'GROUP BY → WHERE → HAVING → ORDER BY', 'ORDER BY → GROUP BY → HAVING → WHERE', 'HAVING → WHERE → GROUP BY → ORDER BY'], answer: 0 },
            { q: 'HAVING can use:', options: ['Aggregate functions and grouped columns', 'Only aggregate functions', 'Only non-aggregated columns', 'No expressions'], answer: 0 },
            { q: 'HAVING SUM(col) > AVG(col) is:', options: ['Valid if both aggregates allowed', 'Invalid syntax', 'Only in ORDER BY', 'Only in WHERE'], answer: 0 },
            { q: 'Can HAVING reference column alias?', options: ['Yes in most databases', 'Never allowed', 'Only in WHERE', 'Only in ORDER BY'], answer: 0 },
            { q: 'Performace: WHERE vs HAVING — WHERE is:', options: ['More efficient (filters before grouping)', 'Less efficient', 'Same performance', 'Slower than HAVING'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'sql-grouping',
      title: 'GROUP BY & HAVING',
      groups: [
        {
          id: 'sql-grouping-g1',
          title: 'Module 1',
          questions: [
            { q: 'ROLLUP generates:', options: ['Subtotal and grand total rows', 'Only grand total', 'Only subtotals', 'No totals'], answer: 0 },
            { q: 'CUBE generates:', options: ['All possible grouping combinations', 'Only ROLLUP totals', 'Only one level', 'No subtotals'], answer: 0 },
            { q: 'GROUPING SETS allows:', options: ['Multiple custom groupings in one query', 'Only one grouping', 'No grouping', 'Subqueries'], answer: 0 },
            { q: 'GROUPING() function identifies:', options: ['NULL from rollup vs NULL in data', 'Group by column', 'Group size', 'Group name'], answer: 0 },
            { q: 'GROUP_CONCAT in MySQL:', options: ['Concatenates values within a group', 'Counts group rows', 'Sums group values', 'Averages group values'], answer: 0 },
            { q: 'STRING_AGG in PostgreSQL:', options: ['Aggregates strings with separator', 'Counts strings', 'Sums strings', 'Orders strings'], answer: 0 },
            { q: 'FILTER clause in PostgreSQL:', options: ['Conditional aggregation within aggregate', 'Filters rows after GROUP BY', 'Filters columns', 'Filters tables'], answer: 0 },
            { q: 'HAVING vs WHERE performance — HAVING is:', options: ['Applied after grouping, potentially slower', 'Applied before grouping', 'Always faster', 'Same as WHERE'], answer: 0 },
            { q: 'Can you use column ordinal in GROUP BY?', options: ['Yes in some databases (e.g., MySQL)', 'Never allowed', 'Only in ORDER BY', 'Only in standard SQL'], answer: 0 },
            { q: 'GROUP BY with expression:', options: ['Allowed in most databases', 'Never allowed', 'Only in WHERE', 'Only in HAVING'], answer: 0 }
          ]
        },
        {
          id: 'sql-grouping-g2',
          title: 'Module 2',
          questions: [
            { q: 'WINDOW functions use:', options: ['OVER() clause for row framing', 'GROUP BY for grouping', 'WHERE for filtering', 'ORDER BY for sorting'], answer: 0 },
            { q: 'ROW_NUMBER() assigns:', options: ['Unique sequential number per row in partition', 'Rank with gaps', 'Dense rank', 'Percentile rank'], answer: 0 },
            { q: 'RANK() function:', options: ['Assigns rank with gaps for ties', 'Assigns rank without gaps', 'Numbers rows sequentially', 'Orders partitions'], answer: 0 },
            { q: 'DENSE_RANK() differs from RANK() by:', options: ['No gaps in ranking for ties', 'Gaps for ties', 'Only one rank', 'No ties allowed'], answer: 0 },
            { q: 'NTILE(n) divides rows into:', options: ['n approximately equal buckets', 'n columns', 'n tables', 'n groups'], answer: 0 },
            { q: 'LAG() function accesses:', options: ['Previous row value in partition', 'Next row value in partition', 'First row value', 'Last row value'], answer: 0 },
            { q: 'LEAD() function accesses:', options: ['Next row value in partition', 'Previous row value', 'Current row value', 'First row value'], answer: 0 },
            { q: 'FIRST_VALUE() returns:', options: ['First value in window frame', 'Last value in window frame', 'Nth value in window', 'Random value'], answer: 0 },
            { q: 'LAST_VALUE() returns:', options: ['Last value in window frame', 'First value', 'Nth value', 'Current value'], answer: 0 },
            { q: 'SUM() OVER(PARTITION BY dept) computes:', options: ['Running total per department', 'Total of all rows', 'Average per department', 'Count per department'], answer: 0 }
          ]
        },
        {
          id: 'sql-grouping-g3',
          title: 'Module 3',
          questions: [
            { q: 'PARTITION BY in window function:', options: ['Divides rows into groups for window', 'Groups by expression', 'Orders rows', 'Filters rows'], answer: 0 },
            { q: 'ORDER BY within OVER() defines:', options: ['Order of rows within partition', 'Final query order', 'Table order', 'Index order'], answer: 0 },
            { q: 'ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW:', options: ['Cumulative from start to current', 'Only current row', 'All rows in partition', 'Only following rows'], answer: 0 },
            { q: 'RANGE vs ROWS — ROWS is:', options: ['Physical row positions', 'Logical value ranges', 'Same as RANGE', 'Faster than RANGE'], answer: 0 },
            { q: 'Window functions are evaluated:', options: ['After WHERE, before ORDER BY', 'Before WHERE', 'After ORDER BY', 'Before FROM'], answer: 0 },
            { q: 'Can window functions be used in WHERE?', options: ['No, use subquery or CTE', 'Yes directly', 'Only in HAVING', 'Only in ORDER BY'], answer: 0 },
            { q: 'PERCENT_RANK() returns:', options: ['Relative rank as fraction 0 to 1', 'Percentile value', 'Integer rank', 'Dense rank'], answer: 0 },
            { q: 'CUME_DIST() returns:', options: ['Cumulative distribution of value', 'Running total', 'Row number', 'NTILE bucket'], answer: 0 },
            { q: 'NTH_VALUE() returns:', options: ['Value at specified position in window', 'Nth row in table', 'Nth column', 'Nth partition'], answer: 0 },
            { q: 'Window function without PARTITION BY:', options: ['Treats entire result set as one partition', 'Errors', 'Uses default partition', 'Skips windowing'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
