export const dbmsModule = {
  id: 'dbms',
  title: 'Database Management Systems',
  icon: '🗄️',
  subModules: [
    {
      id: 'dbms-sql',
      title: 'SQL Basics',
      groups: [
        {
          id: 'dbms-sql-g1',
          title: 'Module 1',
          questions: [
            { q: 'SQL stands for:', options: ['Structured Query Language', 'Simple Query Language', 'Standard Query Language', 'Structured Question Language'], answer: 0 },
            { q: 'Which command retrieves data?', options: ['SELECT', 'GET', 'FETCH', 'RETRIEVE'], answer: 0 },
            { q: 'DELETE vs TRUNCATE — which is DDL?', options: ['TRUNCATE', 'DELETE', 'Both', 'Neither'], answer: 0 },
            { q: 'Which clause filters groups?', options: ['HAVING', 'WHERE', 'GROUP BY', 'ORDER BY'], answer: 0 },
            { q: 'A PRIMARY KEY is:', options: ['Unique + NOT NULL', 'Unique', 'NOT NULL', 'Indexed'], answer: 0 },
            { q: 'DDL stands for:', options: ['Data Definition Language', 'Data Display Language', 'Data Delivery Language', 'Digital Definition Language'], answer: 0 },
            { q: 'DML stands for:', options: ['Data Manipulation Language', 'Data Memory Language', 'Digital Manipulation Language', 'Data Management Language'], answer: 0 },
            { q: 'CREATE TABLE is a:', options: ['DDL command', 'DML command', 'DCL command', 'TCL command'], answer: 0 },
            { q: 'ALTER command is used to:', options: ['Modify table structure', 'Modify data', 'Delete table', 'Query table'], answer: 0 },
            { q: 'DROP command removes:', options: ['Entire table structure', 'Table data only', 'Specific rows', 'Indexes only'], answer: 0 }
          ]
        },
        {
          id: 'dbms-sql-g2',
          title: 'Module 2',
          questions: [
            { q: 'INNER JOIN returns:', options: ['Matching rows from both tables', 'All rows from left table', 'All rows from right table', 'All rows from both'], answer: 0 },
            { q: 'LEFT JOIN returns:', options: ['All left table rows, matched right rows', 'Only matched rows', 'All rows from both', 'Right table rows only'], answer: 0 },
            { q: 'RIGHT JOIN returns:', options: ['All right table rows, matched left rows', 'Only matched rows', 'All rows from both', 'Left table rows only'], answer: 0 },
            { q: 'FULL OUTER JOIN returns:', options: ['All rows with NULLs for non-matches', 'Only matched rows', 'Left table rows only', 'Right table rows only'], answer: 0 },
            { q: 'CROSS JOIN produces:', options: ['Cartesian product', 'Intersection', 'Union', 'Difference'], answer: 0 },
            { q: 'SELF JOIN is used to:', options: ['Join a table with itself', 'Join two tables', 'Join three tables', 'Join using aliases'], answer: 0 },
            { q: 'NATURAL JOIN joins on:', options: ['Columns with same name', 'Primary key', 'Foreign key', 'Any column'], answer: 0 },
            { q: 'ON clause vs WHERE — ON is used with:', options: ['JOIN conditions', 'Row filtering', 'Group filtering', 'Sort order'], answer: 0 },
            { q: 'Subquery in WHERE returns:', options: ['Single value or set of values', 'Entire table', 'Column list', 'Multiple rows only'], answer: 0 },
            { q: 'Correlated subquery depends on:', options: ['Outer query values', 'Inner query only', 'No dependencies', 'Constant values'], answer: 0 }
          ]
        },
        {
          id: 'dbms-sql-g3',
          title: 'Module 3',
          questions: [
            { q: 'COUNT(*) counts:', options: ['All rows including NULLs', 'Non-NULL rows only', 'Distinct values', 'Columns'], answer: 0 },
            { q: 'SUM function works with:', options: ['Numeric columns', 'Text columns', 'Date columns', 'Any column'], answer: 0 },
            { q: 'AVG function ignores:', options: ['NULL values', 'Zero values', 'Negative values', 'Duplicate values'], answer: 0 },
            { q: 'GROUP BY groups rows with:', options: ['Same values in specified columns', 'Different values', 'NULL values', 'Unique values'], answer: 0 },
            { q: 'HAVING filters:', options: ['Groups after aggregation', 'Rows before grouping', 'Both rows and groups', 'Tables'], answer: 0 },
            { q: 'WHERE vs HAVING — WHERE filters:', options: ['Rows before grouping', 'Groups after grouping', 'Aggregated results', 'Join results'], answer: 0 },
            { q: 'ORDER BY sorts by:', options: ['Specified column ascending or descending', 'Primary key only', 'Insertion order', 'Random order'], answer: 0 },
            { q: 'LIMIT clause is used to:', options: ['Restrict number of rows returned', 'Limit column width', 'Limit table size', 'Restrict query time'], answer: 0 },
            { q: 'DISTINCT keyword removes:', options: ['Duplicate rows from result', 'NULL values', 'All rows', 'Columns'], answer: 0 },
            { q: 'CASE expression provides:', options: ['Conditional logic in SQL', 'Loop iteration', 'Error handling', 'Table creation'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'dbms-normalization',
      title: 'Normalization & Design',
      groups: [
        {
          id: 'dbms-normalization-g1',
          title: 'Module 1',
          questions: [
            { q: '1NF requires:', options: ['Atomic values', 'No transitive dependency', 'No partial dependency', 'All keys defined'], answer: 0 },
            { q: 'Removing partial dependency achieves:', options: ['2NF', '1NF', '3NF', 'BCNF'], answer: 0 },
            { q: 'A table in 3NF is also in:', options: ['2NF', '1NF', 'BCNF', 'All of the above'], answer: 0 },
            { q: 'ACID stands for:', options: ['Atomicity, Consistency, Isolation, Durability', 'Access, Control, Integrity, Data', 'Atomic, Consistent, Isolated, Durable', 'None'], answer: 0 },
            { q: 'Which join returns matching rows from both tables?', options: ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL JOIN'], answer: 0 },
            { q: '1NF violation example:', options: ['Multiple values in single column', 'Duplicate rows', 'Missing primary key', 'Computed column'], answer: 0 },
            { q: 'Repeating groups violate:', options: ['1NF', '2NF', '3NF', 'BCNF'], answer: 0 },
            { q: 'Atomic value means:', options: ['Indivisible single value', 'Numerical value', 'Text value', 'Boolean value'], answer: 0 },
            { q: 'Candidate key is:', options: ['Minimal super key', 'Primary key', 'Foreign key', 'Composite key'], answer: 0 },
            { q: 'Super key is:', options: ['Set of attributes that uniquely identifies rows', 'Primary key', 'Foreign key', 'Unique constraint'], answer: 0 }
          ]
        },
        {
          id: 'dbms-normalization-g2',
          title: 'Module 2',
          questions: [
            { q: 'Primary key is:', options: ['Uniquely identifies each row', 'Allows NULL', 'Can be duplicate', 'Optional'], answer: 0 },
            { q: 'Foreign key references:', options: ['Primary key of another table', 'Any column', 'Same table column', 'Index'], answer: 0 },
            { q: 'Composite key consists of:', options: ['Multiple columns', 'Single column', 'Foreign key only', 'Index only'], answer: 0 },
            { q: 'Unique constraint allows:', options: ['One NULL value', 'Multiple NULLs', 'No NULLs', 'Only NULLs'], answer: 0 },
            { q: 'NOT NULL constraint ensures:', options: ['Column cannot have NULL', 'Column is unique', 'Column is indexed', 'Column is primary'], answer: 0 },
            { q: 'CHECK constraint validates:', options: ['Condition on column values', 'Column uniqueness', 'Foreign key', 'Data type'], answer: 0 },
            { q: 'DEFAULT constraint provides:', options: ['Default value for column', 'Unique value', 'Indexed value', 'Primary value'], answer: 0 },
            { q: 'INDEX improves:', options: ['Query performance', 'Data integrity', 'Storage efficiency', 'Insert speed'], answer: 0 },
            { q: 'Referential integrity ensures:', options: ['Foreign key values match primary key', 'No NULL values', 'Unique values', 'Atomic values'], answer: 0 },
            { q: 'Cascade delete will:', options: ['Delete child records when parent is deleted', 'Prevent parent deletion', 'Update child records', 'Ignore deletion'], answer: 0 }
          ]
        },
        {
          id: 'dbms-normalization-g3',
          title: 'Module 3',
          questions: [
            { q: 'Atomicity ensures:', options: ['Transaction completes fully or not at all', 'Data is consistent', 'Transactions are isolated', 'Data persists'], answer: 0 },
            { q: 'Consistency ensures:', options: ['Valid state before and after transaction', 'Fast execution', 'Concurrent access', 'Data recovery'], answer: 0 },
            { q: 'Isolation ensures:', options: ['Concurrent transactions dont interfere', 'Data persists after crash', 'Transaction is atomic', 'Data is valid'], answer: 0 },
            { q: 'Durability ensures:', options: ['Committed data persists after crash', 'Transaction is undone', 'Data is temporary', 'Cache is cleared'], answer: 0 },
            { q: 'COMMIT makes changes:', options: ['Permanent', 'Temporary', 'Undone', 'Visible only to session'], answer: 0 },
            { q: 'ROLLBACK undoes:', options: ['Uncommitted changes', 'Committed changes', 'All changes', 'Table structure'], answer: 0 },
            { q: 'SAVEPOINT creates:', options: ['A rollback point within transaction', 'A new transaction', 'A backup', 'A checkpoint'], answer: 0 },
            { q: 'Dirty read occurs when:', options: ['Transaction reads uncommitted data', 'Lost update occurs', 'Phantom read occurs', 'Deadlock occurs'], answer: 0 },
            { q: 'Phantom read occurs when:', options: ['New rows appear in repeated read', 'Existing data changes', 'Data is deleted', 'Table is dropped'], answer: 0 },
            { q: 'Serializable isolation level:', options: ['Highest isolation, prevents all anomalies', 'Lowest isolation', 'No concurrency', 'Read only'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
