export const dataManipulationModule = {
  id: 'data-manipulation',
  title: 'Data Manipulation',
  icon: '✏️',
  subModules: [
    {
      id: 'dml-insert',
      title: 'INSERT & UPDATE',
      groups: [
        {
          id: 'dml-insert-g1',
          title: 'Module 1',
          questions: [
            { q: 'INSERT INTO adds:', options: ['New rows to a table', 'New columns to a table', 'New tables', 'New databases'], answer: 0 },
            { q: 'INSERT INTO t VALUES (1, "a") inserts:', options: ['Values for all columns in order', 'Values for some columns', 'Only primary key', 'No values'], answer: 0 },
            { q: 'INSERT INTO t (col1, col2) VALUES (1, "a")', options: ['Inserts into specific columns', 'Inserts into all columns', 'Creates table', 'Drops table'], answer: 0 },
            { q: 'Multiple rows INSERT:', options: ['INSERT INTO t VALUES (1),(2),(3)', 'INSERT MULTIPLE INTO t', 'INSERT ALL INTO t', 'INSERT ROWS INTO t'], answer: 0 },
            { q: 'INSERT ... SELECT copies:', options: ['Rows from one table to another', 'Column definitions', 'Index definitions', 'Table constraints'], answer: 0 },
            { q: 'INSERT DEFAULT VALUES inserts:', options: ['Row with default column values', 'NULL in all columns', 'Empty row', 'No row'], answer: 0 },
            { q: 'ON DUPLICATE KEY UPDATE (MySQL):', options: ['Updates row if unique key conflicts', 'Inserts new row always', 'Errors on conflict', 'Skips insert'], answer: 0 },
            { q: 'UPSERT in PostgreSQL uses:', options: ['INSERT ... ON CONFLICT DO UPDATE', 'INSERT OR REPLACE', 'MERGE INTO', 'UPDATE OR INSERT'], answer: 0 },
            { q: 'INSERT IGNORE (MySQL):', options: ['Skips insert if duplicate key', 'Ignores all errors', 'Inserts with warnings', 'Aborts on error'], answer: 0 },
            { q: 'REPLACE INTO (MySQL):', options: ['Deletes and re-inserts on duplicate key', 'Updates existing row', 'Inserts new row only', 'Errors on conflict'], answer: 0 }
          ]
        },
        {
          id: 'dml-insert-g2',
          title: 'Module 2',
          questions: [
            { q: 'UPDATE statement modifies:', options: ['Existing rows in a table', 'Table structure', 'Column data types', 'Indexes'], answer: 0 },
            { q: 'Without WHERE clause, UPDATE affects:', options: ['All rows in the table', 'First row only', 'Last row only', 'No rows'], answer: 0 },
            { q: 'UPDATE t SET col = val WHERE condition:', options: ['Updates matching rows', 'Updates all rows', 'Checks condition only', 'Errors'], answer: 0 },
            { q: 'UPDATE can set multiple columns:', options: ['SET col1=val1, col2=val2', 'SET col1=val1 AND col2=val2', 'SET (col1, col2) = (val1, val2)', 'SET col1=val1; SET col2=val2'], answer: 0 },
            { q: 'UPDATE with subquery uses:', options: ['SET col = (SELECT ...)', 'SET col = SELECT', 'SET col IN SELECT', 'SET col EXISTS SELECT'], answer: 0 },
            { q: 'UPDATE from another table (MySQL):', options: ['UPDATE t1 JOIN t2 SET t1.col = val', 'UPDATE t1 SET col = (SELECT)', 'Both are valid', 'Neither'], answer: 2 },
            { q: 'UPDATE with correlated subquery:', options: ['Subquery references outer UPDATE', 'Subquery is independent', 'No subquery allowed', 'Only in SET'], answer: 0 },
            { q: 'UPDATE with LIMIT (MySQL):', options: ['Limits number of rows updated', 'Limits columns updated', 'Limits tables updated', 'Limits database'], answer: 0 },
            { q: 'UPDATE with ORDER BY (MySQL):', options: ['Updates rows in specified order', 'Orders result only', 'Sorts table permanently', 'No effect'], answer: 0 },
            { q: 'UPDATE with RETURNING (PostgreSQL):', options: ['Returns updated rows', 'Returns old values', 'Returns table structure', 'Returns nothing'], answer: 0 }
          ]
        },
        {
          id: 'dml-insert-g3',
          title: 'Module 3',
          questions: [
            { q: 'MERGE (aka UPSERT) does:', options: ['Inserts or updates based on condition', 'Only inserts', 'Only updates', 'Only deletes'], answer: 0 },
            { q: 'MERGE INTO target USING source:', options: ['Specifies source data for merge', 'Sources data from table', 'Uses default values', 'Drops target'], answer: 0 },
            { q: 'WHEN MATCHED THEN UPDATE in MERGE:', options: ['Updates existing matching rows', 'Inserts new rows', 'Deletes rows', 'Does nothing'], answer: 0 },
            { q: 'WHEN NOT MATCHED THEN INSERT in MERGE:', options: ['Inserts new rows not in target', 'Updates existing rows', 'Deletes rows', 'Skips rows'], answer: 0 },
            { q: 'MERGE requires a:', options: ['Join condition between source and target', 'Primary key only', 'Foreign key only', 'No condition'], answer: 0 },
            { q: 'MERGE vs separate UPDATE/INSERT — MERGE is:', options: ['Atomic single statement', 'Multiple statements', 'Faster always', 'Slower always'], answer: 0 },
            { q: 'MERGE without WHEN MATCHED:', options: ['Only inserts new rows', 'Only updates', 'Errors', 'Deletes all rows'], answer: 0 },
            { q: 'MERGE without WHEN NOT MATCHED:', options: ['Only updates existing rows', 'Only inserts', 'Errors', 'Does nothing'], answer: 0 },
            { q: 'MERGE with DELETE option:', options: ['Deletes matched rows if condition met', 'Always deletes matched', 'Deletes unmatched', 'No delete option'], answer: 0 },
            { q: 'MERGE is part of:', options: ['SQL:2003 standard', 'MySQL only', 'PostgreSQL only', 'No standard'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'dml-delete',
      title: 'DELETE & TRUNCATE',
      groups: [
        {
          id: 'dml-delete-g1',
          title: 'Module 1',
          questions: [
            { q: 'DELETE FROM t removes:', options: ['Rows based on WHERE condition', 'All rows unconditionally', 'Table structure', 'Indexes'], answer: 0 },
            { q: 'DELETE without WHERE removes:', options: ['All rows but keeps table structure', 'Table completely', 'Only first row', 'Only NULL rows'], answer: 0 },
            { q: 'DELETE is a:', options: ['DML statement', 'DDL statement', 'DCL statement', 'TCL statement'], answer: 0 },
            { q: 'DELETE triggers:', options: ['Row-level triggers if defined', 'No triggers', 'DDL triggers only', 'System triggers'], answer: 0 },
            { q: 'DELETE with JOIN (MySQL):', options: ['Deletes from multiple tables', 'Joins tables without delete', 'Errors', 'Only deletes from first table'], answer: 0 },
            { q: 'DELETE with subquery:', options: ['Can use subquery in WHERE', 'No subquery in DELETE', 'Only correlated subquery', 'Only scalar subquery'], answer: 0 },
            { q: 'DELETE with ORDER BY and LIMIT (MySQL):', options: ['Deletes limited rows in order', 'Deletes all rows', 'Orders remaining rows', 'No effect'], answer: 0 },
            { q: 'DELETE with RETURNING (PostgreSQL):', options: ['Returns deleted rows', 'Returns remaining rows', 'Returns count only', 'Returns nothing'], answer: 0 },
            { q: 'DELETE with CASCADE:', options: ['Deletes related rows in child tables', 'Deletes only parent', 'Errors on child', 'Skips child'], answer: 0 },
            { q: 'Can DELETE be rolled back?', options: ['Yes, within a transaction', 'No, permanent', 'Only in PostgreSQL', 'Only in MySQL'], answer: 0 }
          ]
        },
        {
          id: 'dml-delete-g2',
          title: 'Module 2',
          questions: [
            { q: 'TRUNCATE TABLE removes:', options: ['All rows, cannot filter', 'Rows conditionally', 'Table structure', 'Database'], answer: 0 },
            { q: 'TRUNCATE is a:', options: ['DDL statement', 'DML statement', 'DCL statement', 'TCL statement'], answer: 0 },
            { q: 'TRUNCATE vs DELETE — TRUNCATE is:', options: ['Faster (minimal logging)', 'Slower (row by row)', 'Same speed', 'Cannot be compared'], answer: 0 },
            { q: 'TRUNCATE resets:', options: ['Auto-increment counters', 'Table structure', 'Column defaults', 'Indexes'], answer: 0 },
            { q: 'Can TRUNCATE be rolled back?', options: ['Yes in some databases, depends on transaction', 'Never', 'Always', 'Only in MySQL'], answer: 0 },
            { q: 'TRUNCATE requires:', options: ['Higher privilege than DELETE', 'Same privilege as DELETE', 'No privilege', 'Less privilege'], answer: 0 },
            { q: 'TRUNCATE on table with foreign key:', options: ['May fail if referenced', 'Always succeeds', 'Cascades truncate', 'Ignores constraint'], answer: 0 },
            { q: 'TRUNCATE does NOT fire:', options: ['Row-level DELETE triggers', 'DDL triggers', 'System triggers', 'Log triggers'], answer: 0 },
            { q: 'TRUNCATE vs DELETE space reclamation:', options: ['TRUNCATE deallocates data pages', 'DELETE keeps space allocated', 'Both deallocate', 'Neither deallocates'], answer: 0 },
            { q: 'TRUNCATE works on:', options: ['Entire table only', 'Partitioned tables partially', 'Specific rows', 'Multiple tables'], answer: 0 }
          ]
        },
        {
          id: 'dml-delete-g3',
          title: 'Module 3',
          questions: [
            { q: 'DROP TABLE removes:', options: ['Entire table structure and data', 'Only data', 'Only indexes', 'Only constraints'], answer: 0 },
            { q: 'DROP vs TRUNCATE — DROP removes:', options: ['The table definition itself', 'Only the rows', 'Also the database', 'Only indexes'], answer: 0 },
            { q: 'DROP TABLE with IF EXISTS:', options: ['Prevents error if table missing', 'Always drops', 'Checks permissions', 'Logs warning'], answer: 0 },
            { q: 'DROP TABLE CASCADE CONSTRAINTS:', options: ['Drops dependent foreign keys', 'Drops all tables', 'Drops database', 'Ignores constraints'], answer: 0 },
            { q: 'Re-creating a dropped table requires:', options: ['CREATE TABLE with full definition', 'ROLLBACK', 'RECOVER command', 'RESTORE command'], answer: 0 },
            { q: 'DELETE vs TRUNCATE vs DROP — most destructive:', options: ['DROP (removes table entirely)', 'TRUNCATE (removes all rows)', 'DELETE (removes rows)', 'All same'], answer: 0 },
            { q: 'Which operation preserves table structure?', options: ['DELETE and TRUNCATE', 'Only DELETE', 'Only TRUNCATE', 'DROP'], answer: 0 },
            { q: 'Which operation is fastest for removing all rows?', options: ['TRUNCATE', 'DELETE without WHERE', 'DROP and recreate', 'All same speed'], answer: 0 },
            { q: 'Which operation can be used with WHERE?', options: ['DELETE', 'TRUNCATE', 'DROP', 'All three'], answer: 0 },
            { q: 'Which operation is logged row-by-row?', options: ['DELETE', 'TRUNCATE', 'DROP', 'All three'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
