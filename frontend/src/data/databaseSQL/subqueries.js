export const subqueriesModule = {
  id: 'subqueries',
  title: 'Subqueries & Set Ops',
  icon: '🔄',
  subModules: [
    {
      id: 'subq-basics',
      title: 'Subqueries',
      groups: [
        {
          id: 'subq-basics-g1',
          title: 'Module 1',
          questions: [
            { q: 'A subquery is:', options: ['A query nested inside another query', 'A query after main query', 'A stored procedure', 'A view'], answer: 0 },
            { q: 'Subquery in WHERE returns:', options: ['A value or set for comparison', 'A table only', 'A column only', 'Nothing'], answer: 0 },
            { q: 'Scalar subquery returns:', options: ['Exactly one value (one row, one col)', 'Multiple rows', 'Multiple columns', 'Entire table'], answer: 0 },
            { q: 'Row subquery returns:', options: ['One row with multiple columns', 'Multiple rows', 'Single value', 'No rows'], answer: 0 },
            { q: 'Table subquery returns:', options: ['Multiple rows and columns', 'Single value only', 'Single row only', 'No data'], answer: 0 },
            { q: 'Subquery must be enclosed in:', options: ['Parentheses ()', 'Square brackets []', 'Curly braces {}', 'Angle brackets <>'], answer: 0 },
            { q: 'Subquery in SELECT clause:', options: ['Must return scalar value', 'Can return multiple values', 'Returns table', 'Not allowed'], answer: 0 },
            { q: 'Subquery in FROM clause:', options: ['Acts as derived table, must have alias', 'Acts as value', 'Cannot be used in FROM', 'Errors without WHERE'], answer: 0 },
            { q: 'Subquery in HAVING clause:', options: ['Must return scalar for aggregate comparison', 'Can return set', 'Not allowed', 'Returns rows'], answer: 0 },
            { q: 'Subquery in EXISTS:', options: ['Checks if subquery returns any rows', 'Returns matching values', 'Returns count', 'Returns first row'], answer: 0 }
          ]
        },
        {
          id: 'subq-basics-g2',
          title: 'Module 2',
          questions: [
            { q: 'Correlated subquery references:', options: ['Columns from outer query', 'No outer references', 'Only constants', 'System tables'], answer: 0 },
            { q: 'Correlated subquery executes:', options: ['Once per outer row', 'Once total', 'Never for some rows', 'In parallel'], answer: 0 },
            { q: 'Correlated subquery performance:', options: ['Can be slow for large tables', 'Always fast', 'Faster than non-correlated', 'Same as join'], answer: 0 },
            { q: 'Non-correlated subquery executes:', options: ['Once, before outer query', 'Once per outer row', 'Never', 'Multiple times'], answer: 0 },
            { q: 'EXISTS with correlated subquery:', options: ['Returns true if subquery has rows', 'Returns matching values', 'Returns all rows', 'Returns count'], answer: 0 },
            { q: 'NOT EXISTS is used to:', options: ['Find rows without matches in subquery', 'Find rows with matches', 'Negate outer query', 'Find missing columns'], answer: 0 },
            { q: 'IN with subquery:', options: ['Checks if value is in subquery result set', 'Checks for NULL', 'Checks existence', 'Checks equality'], answer: 0 },
            { q: 'NOT IN with NULL subquery:', options: ['Returns empty set if subquery has NULL', 'Works normally', 'Ignores NULLs', 'Returns all rows'], answer: 0 },
            { q: 'ANY/SOME with subquery:', options: ['True if comparison true for any subquery row', 'True for all rows', 'False for all', 'Same as IN'], answer: 0 },
            { q: 'ALL with subquery:', options: ['True if comparison true for all subquery rows', 'True for any row', 'Same as ANY', 'Same as EXISTS'], answer: 0 }
          ]
        },
        {
          id: 'subq-basics-g3',
          title: 'Module 3',
          questions: [
            { q: 'Derived table (subquery in FROM):', options: ['Must have an alias', 'No alias needed', 'Cannot be used', 'Must be indexed'], answer: 0 },
            { q: 'CTE (WITH clause) vs subquery — CTE is:', options: ['Named, reusable, more readable', 'Always faster', 'Always slower', 'No difference'], answer: 0 },
            { q: 'WITH cte AS (SELECT ...) SELECT * FROM cte:', options: ['Creates temporary named result set', 'Creates permanent table', 'Creates view', 'Creates index'], answer: 0 },
            { q: 'Recursive CTE uses:', options: ['UNION ALL with anchor and recursive members', 'Regular UNION', 'JOIN', 'Subquery'], answer: 0 },
            { q: 'Recursive CTE is useful for:', options: ['Hierarchical data (org charts, trees)', 'Flat tabular data', 'Aggregations', 'Joins'], answer: 0 },
            { q: 'Multiple CTEs are separated by:', options: ['Comma', 'Semicolon', 'UNION', 'JOIN'], answer: 0 },
            { q: 'CTE can be referenced:', options: ['Multiple times in the main query', 'Only once', 'In other CTEs', 'Across sessions'], answer: 0 },
            { q: 'CTE vs view — CTE is:', options: ['Temporary for single query', 'Permanent database object', 'Always faster', 'Always slower'], answer: 0 },
            { q: 'Lateral subquery in FROM:', options: ['Can reference columns from preceding FROM items', 'No cross reference', 'Only constants', 'System columns'], answer: 0 },
            { q: 'Subquery factoring (WITH) improves:', options: ['Readability and sometimes performance', 'Always performance', 'Never performance', 'Only security'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'set-ops',
      title: 'UNION & INTERSECT',
      groups: [
        {
          id: 'set-ops-g1',
          title: 'Module 1',
          questions: [
            { q: 'UNION combines results of:', options: ['Two or more SELECT queries', 'Two tables', 'Two columns', 'Two databases'], answer: 0 },
            { q: 'UNION removes:', options: ['Duplicate rows from combined result', 'NULL values', 'First column', 'Last column'], answer: 0 },
            { q: 'UNION ALL does:', options: ['Keeps all rows including duplicates', 'Removes duplicates', 'Sorts results', 'Filters NULLs'], answer: 0 },
            { q: 'UNION ALL is faster than UNION because:', options: ['No duplicate removal overhead', 'Less data processed', 'No sorting', 'All of the above'], answer: 3 },
            { q: 'Set operations require:', options: ['Same number of columns and compatible types', 'Same table names', 'Same database', 'Same indexes'], answer: 0 },
            { q: 'Columns in UNION are matched by:', options: ['Position (order in SELECT)', 'Column name', 'Data type only', 'Index'], answer: 0 },
            { q: 'ORDER BY in UNION applies to:', options: ['Final combined result', 'First SELECT only', 'Last SELECT only', 'Each SELECT individually'], answer: 0 },
            { q: 'UNION with ORDER BY — ORDER BY uses:', options: ['Column names from first SELECT', 'Table column names', 'Aliases from last SELECT', 'Column ordinals only'], answer: 0 },
            { q: 'Column names in UNION result come from:', options: ['First SELECT query', 'Last SELECT query', 'All SELECT queries', 'Table metadata'], answer: 0 },
            { q: 'UNION with different column names:', options: ['First SELECT names are used', 'Errors', 'Last SELECT names used', 'Column names merged'], answer: 0 }
          ]
        },
        {
          id: 'set-ops-g2',
          title: 'Module 2',
          questions: [
            { q: 'INTERSECT returns:', options: ['Rows common to both queries', 'All rows from first query', 'All rows from second query', 'Rows not in either'], answer: 0 },
            { q: 'INTERSECT removes:', options: ['Duplicates within the result', 'Rows not common', 'NULL values', 'First column'], answer: 0 },
            { q: 'INTERSECT vs INNER JOIN — INTERSECT:', options: ['Compares full rows not just join keys', 'Same as join', 'Slower than join', 'Cannot use WHERE'], answer: 0 },
            { q: 'INTERSECT ALL (PostgreSQL/Oracle):', options: ['Preserves duplicate count', 'Removes all duplicates', 'Same as regular INTERSECT', 'Not standard'], answer: 0 },
            { q: 'EXCEPT (MINUS in Oracle) returns:', options: ['Rows in first query but not second', 'Rows in both queries', 'All rows combined', 'Rows not in either'], answer: 0 },
            { q: 'EXCEPT removes:', options: ['Duplicates within the result', 'Rows not in first query', 'NULL values', 'First column'], answer: 0 },
            { q: 'Set operation order of evaluation:', options: ['Top to bottom without parentheses', 'Parentheses override order', 'All at once', 'Random order'], answer: 0 },
            { q: 'Parentheses in set operations:', options: ['Change evaluation order explicitly', 'Not allowed', 'Same as no parentheses', 'Only in subqueries'], answer: 0 },
            { q: 'Set operation with WHERE:', options: ['Each SELECT can have its own WHERE', 'WHERE applies to final result', 'Only first SELECT can have WHERE', 'WHERE not allowed'], answer: 0 },
            { q: 'Set operation with GROUP BY:', options: ['Each SELECT can have its own GROUP BY', 'GROUP BY on combined result', 'Not allowed', 'Only first SELECT'], answer: 0 }
          ]
        },
        {
          id: 'set-ops-g3',
          title: 'Module 3',
          questions: [
            { q: 'UNION vs JOIN — UNION combines:', options: ['Rows vertically (stacked)', 'Columns horizontally (side by side)', 'Tables horizontally', 'Databases vertically'], answer: 0 },
            { q: 'Converting UNION to OR:', options: ['Possible if results are from same table', 'Not possible', 'Always slower', 'Always faster'], answer: 0 },
            { q: 'Converting OR to UNION:', options: ['Sometimes improves query performance', 'Always worse', 'No difference', 'Not possible'], answer: 0 },
            { q: 'UNION with large datasets:', options: ['Can be memory-intensive for sorting', 'Always efficient', 'No memory impact', 'Uses no sorting'], answer: 0 },
            { q: 'Set operation data type compatibility:', options: ['Implicit conversion when compatible', 'Must be exact same type', 'No conversion allowed', 'Only numeric'], answer: 0 },
            { q: 'UNION with text and number:', options: ['Both must be convertible to same type', 'Not allowed', 'Always works', 'Errors'], answer: 0 },
            { q: 'UNION of multiple SELECTs:', options: ['All columns must align in position and type', 'Only first two need align', 'Columns can differ', 'No restriction'], answer: 0 },
            { q: 'INTERSECT vs EXISTS: INTERSECT is often:', options: ['Less efficient than EXISTS for small checks', 'Always faster', 'Same performance', 'Cannot be compared'], answer: 0 },
            { q: 'EXCEPT vs NOT EXISTS: EXCEPT is:', options: ['More concise for full row comparison', 'Less readable', 'Always slower', 'Not standard'], answer: 0 },
            { q: 'Set operations in recursive CTEs:', options: ['UNION ALL is used for recursion', 'Only UNION allowed', 'Only INTERSECT', 'No set ops in CTE'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
