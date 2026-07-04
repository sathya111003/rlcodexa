export const advancedSqlModule = {
  id: 'advanced-sql',
  title: 'Advanced SQL',
  icon: '🚀',
  subModules: [
    {
      id: 'views-procedures',
      title: 'Views & Stored Procedures',
      groups: [
        {
          id: 'views-procedures-g1',
          title: 'Module 1',
          questions: [
            { q: 'A view is a:', options: ['Virtual table based on a SELECT query', 'Physical table with data', 'Temporary table', 'Materialized object'], answer: 0 },
            { q: 'View stores:', options: ['Only the query definition, not data (by default)', 'Physical copy of data', 'Both definition and data', 'Index data'], answer: 0 },
            { q: 'Creating a view:', options: ['CREATE VIEW name AS SELECT ...', 'CREATE TABLE name AS SELECT', 'CREATE INDEX name AS SELECT', 'CREATE SCHEMA name'], answer: 0 },
            { q: 'View benefits include:', options: ['Security, simplicity, consistency', 'Faster queries always', 'Less storage', 'Automatic indexing'], answer: 0 },
            { q: 'Updatable view requirements:', options: ['Single table, no aggregate, no DISTINCT', 'Any SELECT query', 'Only WITH CHECK OPTION', 'Only simple columns'], answer: 0 },
            { q: 'WITH CHECK OPTION on view:', options: ['Prevents inserts/updates that would hide rows', 'Checks syntax only', 'Validates data types', 'Enforces constraints'], answer: 0 },
            { q: 'Materialized view stores:', options: ['Pre-computed result set physically', 'Only query definition', 'No data', 'Index metadata'], answer: 0 },
            { q: 'Materialized view refresh:', options: ['Can be manual or automatic', 'Always automatic', 'Not supported', 'Manual only'], answer: 0 },
            { q: 'View vs materialized view — select from view:', options: ['Runs underlying query each time', 'Returns stored data', 'Mixes both', 'Neither'], answer: 0 },
            { q: 'DROP VIEW removes:', options: ['Only view definition, not underlying tables', 'Both view and tables', 'Only tables', 'Nothing'], answer: 0 }
          ]
        },
        {
          id: 'views-procedures-g2',
          title: 'Module 2',
          questions: [
            { q: 'Stored procedure is:', options: ['Precompiled SQL code stored in database', 'A type of view', 'A trigger', 'A function'], answer: 0 },
            { q: 'Stored procedure advantages:', options: ['Reusability, security, reduced network traffic', 'Always faster than inline SQL', 'No compilation needed', 'No parameters'], answer: 0 },
            { q: 'Procedure vs function — procedure can:', options: ['Have side effects (INSERT/UPDATE/DELETE)', 'Only return values', 'Be used in SELECT', 'Not have parameters'], answer: 0 },
            { q: 'Stored procedure parameters can be:', options: ['IN, OUT, INOUT (depending on DB)', 'Only IN', 'Only OUT', 'No parameters'], answer: 0 },
            { q: 'EXEC or CALL executes:', options: ['A stored procedure', 'A view', 'A trigger', 'An index'], answer: 0 },
            { q: 'CREATE OR REPLACE PROCEDURE:', options: ['Creates new or replaces existing procedure', 'Creates only new', 'Replaces only existing', 'Drops and creates'], answer: 0 },
            { q: 'Procedure with transaction handling:', options: ['Can have COMMIT/ROLLBACK inside', 'Cannot use transactions', 'Only automatic commit', 'No transaction support'], answer: 0 },
            { q: 'Stored procedure vs application code:', options: ['Procedures run close to data (less network)', 'App code is always faster', 'No difference', 'Procedures are obsolete'], answer: 0 },
            { q: 'Overloading stored procedures:', options: ['Allowed in some databases (same name, different params)', 'Not allowed', 'Errors', 'Same as overriding'], answer: 0 },
            { q: 'Procedure with output parameter:', options: ['Returns value via OUT parameter', 'Returns result set', 'Returns nothing', 'Returns table'], answer: 0 }
          ]
        },
        {
          id: 'views-procedures-g3',
          title: 'Module 3',
          questions: [
            { q: 'Function (UDF) returns:', options: ['A single value or table', 'Nothing', 'Only integer', 'Only string'], answer: 0 },
            { q: 'Scalar function returns:', options: ['Single value of specified type', 'Result set (table)', 'Multiple values', 'Cursor'], answer: 0 },
            { q: 'Table-valued function returns:', options: ['A table (result set)', 'A single value', 'Nothing', 'A view'], answer: 0 },
            { q: 'Function vs procedure — function can be used:', options: ['In SELECT statements', 'Only with EXEC/CALL', 'In DML statements', 'Only in WHERE'], answer: 0 },
            { q: 'Deterministic function:', options: ['Returns same result for same inputs', 'Random result each time', 'Depends on session', 'Volatile'], answer: 0 },
            { q: 'Trigger is:', options: ['Code that runs automatically on table events', 'A stored procedure', 'A view', 'A constraint'], answer: 0 },
            { q: 'Trigger timing options:', options: ['BEFORE, AFTER, INSTEAD OF', 'Only AFTER', 'Only BEFORE', 'Only INSTEAD OF'], answer: 0 },
            { q: 'Trigger event types:', options: ['INSERT, UPDATE, DELETE (or combinations)', 'Only INSERT', 'Only SELECT', 'Only DDL'], answer: 0 },
            { q: 'Trigger vs constraint — trigger can:', options: ['Implement complex business logic', 'Only check simple conditions', 'Enforce referential integrity', 'Create indexes'], answer: 0 },
            { q: 'Recursive trigger:', options: ['Trigger that causes itself to fire again', 'Not possible', 'Always errors', 'Ignored'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'transactions',
      title: 'Transactions & ACID',
      groups: [
        {
          id: 'transactions-g1',
          title: 'Module 1',
          questions: [
            { q: 'ACID stands for:', options: ['Atomicity, Consistency, Isolation, Durability', 'Access, Control, Input, Data', 'Atomic, Consistent, Isolated, Durable', 'All Columns In Database'], answer: 0 },
            { q: 'Atomicity ensures:', options: ['Transaction completes fully or not at all', 'Data is always consistent', 'Transactions are isolated', 'Data persists'], answer: 0 },
            { q: 'Consistency ensures:', options: ['Database state is valid before and after', 'Fast transaction execution', 'Concurrent access', 'Data recovery'], answer: 0 },
            { q: 'Isolation ensures:', options: ['Concurrent transactions do not interfere', 'Transaction completes fully', 'Data is valid', 'Data persists after crash'], answer: 0 },
            { q: 'Durability ensures:', options: ['Committed data persists after system crash', 'Transaction is undone', 'Data is temporary', 'Cache is cleared'], answer: 0 },
            { q: 'COMMIT makes transaction changes:', options: ['Permanent and visible to others', 'Temporary', 'Undone on error', 'Only visible to session'], answer: 0 },
            { q: 'ROLLBACK undoes:', options: ['All changes since last COMMIT/SAVEPOINT', 'Only last statement', 'All changes ever', 'Table structure'], answer: 0 },
            { q: 'SAVEPOINT creates:', options: ['A named point to roll back to within a transaction', 'A new transaction', 'A database backup', 'A checkpoint'], answer: 0 },
            { q: 'RELEASE SAVEPOINT:', options: ['Removes a savepoint (keeps changes)', 'Rolls back to savepoint', 'Commits changes', 'Undo savepoint'], answer: 0 },
            { q: 'ROLLBACK TO SAVEPOINT:', options: ['Undoes changes after savepoint', 'Commits to savepoint', 'Removes savepoint', 'Creates new transaction'], answer: 0 }
          ]
        },
        {
          id: 'transactions-g2',
          title: 'Module 2',
          questions: [
            { q: 'Dirty read occurs when:', options: ['Transaction reads uncommitted data from another transaction', 'Transaction reads committed data', 'Lost update occurs', 'Phantom read occurs'], answer: 0 },
            { q: 'Non-repeatable read occurs when:', options: ['Same query returns different data within transaction (row updated)', 'New rows appear', 'Data is deleted', 'Table is dropped'], answer: 0 },
            { q: 'Phantom read occurs when:', options: ['New rows appear in repeated query (inserted by another)', 'Existing data changes', 'Data is deleted', 'Table is dropped'], answer: 0 },
            { q: 'Lost update occurs when:', options: ['Two transactions overwrite each others changes', 'Transaction is rolled back', 'Index is missing', 'Query is slow'], answer: 0 },
            { q: 'READ UNCOMMITTED isolation level:', options: ['Lowest isolation, allows dirty reads', 'Highest isolation', 'No concurrency', 'Read only'], answer: 0 },
            { q: 'READ COMMITTED isolation level:', options: ['Prevents dirty reads, allows non-repeatable reads', 'Prevents all anomalies', 'Allows dirty reads', 'Serializable'], answer: 0 },
            { q: 'REPEATABLE READ isolation level:', options: ['Prevents dirty and non-repeatable reads, allows phantoms', 'Prevents all', 'Allows all', 'No isolation'], answer: 0 },
            { q: 'SERIALIZABLE isolation level:', options: ['Highest level, prevents all anomalies', 'Lowest level', 'No isolation', 'Read uncommitted'], answer: 0 },
            { q: 'Snapshot isolation (optimistic):', options: ['Uses row versioning to avoid locks', 'Pessimistic locking', 'No concurrency', 'Locks all rows'], answer: 0 },
            { q: 'Default isolation level in most databases:', options: ['READ COMMITTED', 'SERIALIZABLE', 'READ UNCOMMITTED', 'REPEATABLE READ'], answer: 0 }
          ]
        },
        {
          id: 'transactions-g3',
          title: 'Module 3',
          questions: [
            { q: 'Pessimistic locking:', options: ['Locks rows to prevent conflicts', 'Assumes no conflict', 'No locks needed', 'Optimistic approach'], answer: 0 },
            { q: 'Optimistic locking:', options: ['Assumes no conflict, checks at commit', 'Locks all rows', 'No checking', 'Locks tables'], answer: 0 },
            { q: 'Deadlock occurs when:', options: ['Two transactions wait for each others locks', 'Transaction is too long', 'Index is missing', 'Query is slow'], answer: 0 },
            { q: 'Deadlock prevention:', options: ['Access resources in consistent order', 'More indexes', 'Faster queries', 'No solution'], answer: 0 },
            { q: 'Deadlock detection and resolution:', options: ['Database kills one transaction (victim)', 'Both complete', 'Both killed', 'Manual resolution'], answer: 0 },
            { q: 'Lock granularity (table vs row):', options: ['Row lock allows more concurrency', 'Table lock is better', 'Same performance', 'No locks needed'], answer: 0 },
            { q: 'Lock escalation:', options: ['Multiple row locks become table lock', 'Table lock becomes row lock', 'No lock change', 'Index lock'], answer: 0 },
            { q: 'WITH (NOLOCK) hint (SQL Server):', options: ['Reads uncommitted data (dirty read)', 'Exclusive lock', 'Prevents reads', 'No effect'], answer: 0 },
            { q: 'SKIP LOCKED (PostgreSQL):', options: ['Skips locked rows, returns available ones', 'Waits for locks', 'Errors on lock', 'No skip option'], answer: 0 },
            { q: 'NOWAIT (Oracle/PostgreSQL):', options: ['Errors immediately if row is locked', 'Waits indefinitely', 'Skips locked rows', 'No lock check'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
