export const joinsModule = {
  id: 'joins',
  title: 'Joins',
  icon: '🔗',
  subModules: [
    {
      id: 'join-inner',
      title: 'INNER & LEFT JOIN',
      groups: [
        {
          id: 'join-inner-g1',
          title: 'Module 1',
          questions: [
            { q: 'INNER JOIN returns:', options: ['Rows with matching values in both tables', 'All rows from left table', 'All rows from right table', 'All rows from both tables'], answer: 0 },
            { q: 'INNER JOIN syntax:', options: ['SELECT * FROM t1 JOIN t2 ON condition', 'SELECT * FROM t1, t2 WHERE condition', 'Both are valid', 'Neither'], answer: 2 },
            { q: 'Old-style INNER JOIN uses:', options: ['Comma in FROM + WHERE join condition', 'JOIN keyword only', 'ON clause only', 'INNER keyword'], answer: 0 },
            { q: 'INNER JOIN with USING:', options: ['Joins on columns with same name', 'Joins on primary key', 'Joins on foreign key', 'No condition needed'], answer: 0 },
            { q: 'INNER JOIN with three tables:', options: ['t1 JOIN t2 ON c1 JOIN t3 ON c2', 'Only two tables allowed', 't1 JOIN (t2 JOIN t3)', 'Requires subquery'], answer: 0 },
            { q: 'Rows with no match in INNER JOIN are:', options: ['Excluded from result', 'Included with NULLs', 'Included as is', 'Duplicated'], answer: 0 },
            { q: 'Theta join uses:', options: ['Any comparison operator in ON', 'Only equality operator', 'Only less than', 'Only greater than'], answer: 0 },
            { q: 'Equi-join uses:', options: ['Equality comparison (=) in ON', 'Any comparison', 'No condition', 'Only NOT EQUAL'], answer: 0 },
            { q: 'Natural join is a type of:', options: ['Equi-join on same-named columns', 'Left join', 'Right join', 'Cross join'], answer: 0 },
            { q: 'INNER JOIN cardinality:', options: ['At most rows from both tables matching', 'Always same as left table', 'Always same as right table', 'Cartesian product'], answer: 0 }
          ]
        },
        {
          id: 'join-inner-g2',
          title: 'Module 2',
          questions: [
            { q: 'LEFT JOIN (LEFT OUTER JOIN) returns:', options: ['All left table rows + matched right rows', 'Only matched rows', 'All right table rows', 'All rows from both'], answer: 0 },
            { q: 'Unmatched right table columns in LEFT JOIN are:', options: ['NULL', 'Empty string', 'Zero', 'Deleted'], answer: 0 },
            { q: 'LEFT JOIN is useful for:', options: ['Finding left rows with/without matches', 'Finding only matches', 'Combining all data', 'Removing duplicates'], answer: 0 },
            { q: 'LEFT JOIN with WHERE IS NULL finds:', options: ['Left rows with no match in right', 'Left rows with matches', 'Right rows only', 'All rows'], answer: 0 },
            { q: 'LEFT JOIN vs INNER JOIN — LEFT JOIN includes:', options: ['Non-matching left rows', 'More rows than INNER JOIN', 'Less rows than INNER JOIN', 'Same rows'], answer: 0 },
            { q: 'Multiple LEFT JOINs chain:', options: ['Left to right sequentially', 'In parallel', 'Only one allowed', 'Requires parentheses'], answer: 0 },
            { q: 'LEFT JOIN with aggregate:', options: ['Use GROUP BY to avoid duplicate counts', 'No GROUP BY needed', 'Automatically groups', 'Cannot use aggregates'], answer: 0 },
            { q: 'LEFT JOIN condition in ON vs WHERE — ON filters:', options: ['Right table before join, WHERE after', 'Both same', 'WHERE before join', 'ON after join'], answer: 0 },
            { q: 'RIGHT JOIN is:', options: ['Mirror of LEFT JOIN', 'Same as INNER JOIN', 'Same as FULL JOIN', 'Not a standard join'], answer: 0 },
            { q: 'RIGHT JOIN is less common because:', options: ['Same result as swapping tables + LEFT JOIN', 'Not supported', 'Slower than LEFT', 'Removes rows'], answer: 0 }
          ]
        },
        {
          id: 'join-inner-g3',
          title: 'Module 3',
          questions: [
            { q: 'FULL OUTER JOIN returns:', options: ['All rows from both tables with NULLs for non-matches', 'Only matched rows', 'Left rows only', 'Right rows only'], answer: 0 },
            { q: 'FULL JOIN without ON is:', options: ['Same as CROSS JOIN', 'Same as INNER', 'Errors', 'Same as LEFT'], answer: 0 },
            { q: 'FULL JOIN + WHERE IS NULL finds:', options: ['Rows exclusive to each table', 'Rows in both tables', 'All rows', 'No rows'], answer: 0 },
            { q: 'FULL JOIN is supported by:', options: ['PostgreSQL, SQL Server, Oracle', 'MySQL does not directly support', 'All databases', 'No databases'], answer: 0 },
            { q: 'Emulating FULL JOIN without support:', options: ['UNION of LEFT and RIGHT JOIN', 'INNER JOIN only', 'Cross join', 'Subquery'], answer: 0 },
            { q: 'CROSS JOIN produces:', options: ['Cartesian product of both tables', 'Matching rows only', 'Left rows only', 'Right rows only'], answer: 0 },
            { q: 'CROSS JOIN without WHERE:', options: ['Returns every combination of rows', 'Returns nothing', 'Errors', 'Same as INNER'], answer: 0 },
            { q: 'CROSS JOIN with WHERE:', options: ['Same as INNER JOIN effectively', 'Same as cartesian product', 'Errors', 'Ignores WHERE'], answer: 0 },
            { q: 'CROSS JOIN use case:', options: ['Generating combinations (e.g., dates × products)', 'Joining related data', 'Filtering rows', 'Aggregating data'], answer: 0 },
            { q: 'Implicit CROSS JOIN uses:', options: ['SELECT * FROM t1, t2 without WHERE', 'JOIN keyword', 'CROSS keyword', 'INNER keyword'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'join-advanced',
      title: 'Self & Natural Joins',
      groups: [
        {
          id: 'join-advanced-g1',
          title: 'Module 1',
          questions: [
            { q: 'Self join joins a table with:', options: ['Itself using aliases', 'Another table', 'A view', 'A subquery'], answer: 0 },
            { q: 'Self join requires:', options: ['Table aliases to distinguish copies', 'No aliases needed', 'Two tables', 'A temporary table'], answer: 0 },
            { q: 'Self join use case:', options: ['Employee-manager relationship', 'Product-category relationship', 'Customer-order relationship', 'Student-course relationship'], answer: 0 },
            { q: 'Self join syntax:', options: ['SELECT * FROM t a JOIN t b ON a.id = b.parent_id', 'SELECT * FROM t WHERE id = parent_id', 'SELECT * FROM t, t', 'SELECT * FROM t SELF JOIN t'], answer: 0 },
            { q: 'Self join without alias:', options: ['Causes ambiguous column error', 'Works fine', 'Returns no rows', 'Drops table'], answer: 0 },
            { q: 'Self join can use:', options: ['INNER, LEFT, or RIGHT join types', 'Only INNER', 'Only LEFT', 'Only CROSS'], answer: 0 },
            { q: 'Self join efficiency:', options: ['May be slower due to self-reference', 'Always fastest', 'No performance impact', 'Uses no indexes'], answer: 0 },
            { q: 'Hierarchical query alternative to self join:', options: ['Recursive CTE (WITH RECURSIVE)', 'Subquery only', 'Cross join', 'Union'], answer: 0 },
            { q: 'Self join finding duplicates:', options: ['Join table to itself on non-key columns', 'Use GROUP BY only', 'Use DISTINCT only', 'Use UNION'], answer: 0 },
            { q: 'Self join for consecutive rows:', options: ['Join on sequential IDs or dates', 'Use ROW_NUMBER', 'Use LAG/LEAD', 'Use GROUP BY'], answer: 0 }
          ]
        },
        {
          id: 'join-advanced-g2',
          title: 'Module 2',
          questions: [
            { q: 'NATURAL JOIN automatically joins on:', options: ['Columns with same name in both tables', 'Primary key columns', 'Foreign key columns', 'All columns'], answer: 0 },
            { q: 'NATURAL JOIN without common columns:', options: ['Behaves like CROSS JOIN', 'Returns empty result', 'Errors', 'Creates columns'], answer: 0 },
            { q: 'NATURAL JOIN is considered risky because:', options: ['Schema changes can alter join behavior', 'It is slow', 'It is non-standard', 'It drops columns'], answer: 0 },
            { q: 'NATURAL JOIN vs USING:', options: ['USING explicitly specifies columns', 'Both are identical', 'USING is automatic', 'NATURAL is explicit'], answer: 0 },
            { q: 'NATURAL JOIN produces:', options: ['One copy of common columns', 'Both copies of common columns', 'No common columns', 'All columns duplicated'], answer: 0 },
            { q: 'LATERAL JOIN allows:', options: ['Subquery referencing previous FROM items', 'Any join condition', 'Only INNER join', 'Only LEFT join'], answer: 0 },
            { q: 'LATERAL JOIN use case:', options: ['Top-N per group using subquery', 'Simple column join', 'Cross tabulation', 'Cartesian product'], answer: 0 },
            { q: 'LATERAL is supported by:', options: ['PostgreSQL, Oracle, SQL Server', 'MySQL only', 'All databases', 'No databases'], answer: 0 },
            { q: 'APPLY in SQL Server is similar to:', options: ['LATERAL JOIN', 'CROSS JOIN', 'INNER JOIN', 'LEFT JOIN'], answer: 0 },
            { q: 'CROSS APPLY vs OUTER APPLY — CROSS APPLY:', options: ['Like INNER JOIN (excludes non-matches)', 'Like LEFT JOIN (includes all)', 'Like RIGHT JOIN', 'Like FULL JOIN'], answer: 0 }
          ]
        },
        {
          id: 'join-advanced-g3',
          title: 'Module 3',
          questions: [
            { q: 'Join order affects:', options: ['Query performance, not results', 'Query results', 'Table structure', 'Index usage'], answer: 0 },
            { q: 'Query optimizer chooses join order:', options: ['Automatically based on statistics', 'Manually specified order', 'Alphabetical order', 'Random order'], answer: 0 },
            { q: 'Hash join algorithm is good for:', options: ['Large tables with equi-joins', 'Small tables', 'Non-equi joins', 'All join types'], answer: 0 },
            { q: 'Nested loop join is good for:', options: ['Small result sets with index', 'Large tables', 'Full table scans', 'All scenarios'], answer: 0 },
            { q: 'Merge join requires:', options: ['Sorted input on join keys', 'Index on one side', 'Hash table', 'Temporary table'], answer: 0 },
            { q: 'Join hint forces:', options: ['Specific join algorithm', 'Join order only', 'Table order', 'Index selection'], answer: 0 },
            { q: 'Indexes on join columns:', options: ['Significantly improve join performance', 'Have no effect', 'Slow down joins', 'Prevent joins'], answer: 0 },
            { q: 'Join cardinality estimation:', options: ['Helps optimizer choose efficient plan', 'Determines join order', 'Sets memory limit', 'Controls parallelism'], answer: 0 },
            { q: 'Join with many-to-many relationship:', options: ['Produces duplicate rows', 'Errors', 'Omits rows', 'Creates cartesian product'], answer: 0 },
            { q: 'Join vs subquery — join is usually:', options: ['More efficient than correlated subquery', 'Slower than subquery', 'Same performance', 'Less readable'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
