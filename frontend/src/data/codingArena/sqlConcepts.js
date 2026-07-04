const SQL_CONCEPTS = [
  {
    id: 'sql-db-basics',
    title: 'Database & Schema Basics',
    icon: '📁',
    description: 'Learn database fundamentals — RDBMS concepts, table creation, data types, keys, and constraints.',
    order: 1,
    topics: [
      {
        id: 'sql-intro-rdbms',
        title: 'Intro & RDBMS Basics',
        order: 1,
        modules: [
          {
            id: 'sql-mod-sql-intro-rdbms',
            title: 'RDBMS Concepts',
            order: 1,
            questions: [
              {
                id: 'sql-basics-intro-01', title: 'Check Engine Version',
                desc: 'Write an SQL query to retrieve the current database/SQLite engine version.',
                inputExample: 'Execute standard version query.', outputExample: 'e.g. "3.39.4"',
                constraints: ['Return a single value.'],
                templates: { sql: '-- Write your SQL query here\nSELECT sqlite_version();\n' },
                testCases: [{ input: '', expected: '3.' }],
                verifyKeyword: (code) => code.includes('select') && code.includes('sqlite_version')
              },
              {
                id: 'sql-basics-intro-02', title: 'Current Date and Time',
                desc: 'Write a query to retrieve the current date and time.',
                inputExample: 'No input', outputExample: 'Current timestamp',
                constraints: ['Use datetime() or now()'],
                templates: { sql: '-- Write your SQL query here\nSELECT datetime(\'now\');\n' },
                testCases: [{ input: '', expected: '20' }],
                verifyKeyword: (code) => code.includes('datetime') || code.includes('now()')
              },
              {
                id: 'sql-basics-intro-03', title: 'List All Tables',
                desc: 'Write a query to list all tables in the current database.',
                inputExample: 'No input', outputExample: 'List of table names',
                constraints: ['Use sqlite_master or information_schema'],
                templates: { sql: '-- Write your SQL query here\nSELECT name FROM sqlite_master WHERE type=\'table\';\n' },
                testCases: [{ input: '', expected: 'employees' }],
                verifyKeyword: (code) => code.includes('sqlite_master') || code.includes('information_schema')
              },
              {
                id: 'sql-basics-intro-04', title: 'Count Total Tables',
                desc: 'Write a query to count the total number of tables in the database.',
                inputExample: 'No input', outputExample: 'Number of tables',
                constraints: ['Use COUNT()'],
                templates: { sql: '-- Write your SQL query here\nSELECT COUNT(*) FROM sqlite_master WHERE type=\'table\';\n' },
                testCases: [{ input: '', expected: '5' }],
                verifyKeyword: (code) => code.includes('count') && code.includes('sqlite_master')
              },
              {
                id: 'sql-basics-intro-05', title: 'Database Size Estimate',
                desc: 'Write a query to estimate database size by counting pages.',
                inputExample: 'No input', outputExample: 'Page count',
                constraints: ['Use PRAGMA page_count'],
                templates: { sql: '-- Write your SQL query here\nPRAGMA page_count;\n' },
                testCases: [{ input: '', expected: '1' }],
                verifyKeyword: (code) => code.includes('pragma') && code.includes('page_count')
              },
              {
                id: 'sql-basics-intro-06', title: 'Encoding Check',
                desc: 'Write a query to check the database encoding.',
                inputExample: 'No input', outputExample: 'UTF-8',
                constraints: ['Use PRAGMA encoding'],
                templates: { sql: '-- Write your SQL query here\nPRAGMA encoding;\n' },
                testCases: [{ input: '', expected: 'UTF' }],
                verifyKeyword: (code) => code.includes('pragma') && code.includes('encoding')
              },
              {
                id: 'sql-basics-intro-07', title: 'User Version',
                desc: 'Write a query to get or set the user-defined version of the database.',
                inputExample: 'No input', outputExample: '0',
                constraints: ['Use PRAGMA user_version'],
                templates: { sql: '-- Write your SQL query here\nPRAGMA user_version;\n' },
                testCases: [{ input: '', expected: '0' }],
                verifyKeyword: (code) => code.includes('pragma') && code.includes('user_version')
              },
              {
                id: 'sql-basics-intro-08', title: 'Foreign Keys Status',
                desc: 'Write a query to check if foreign key enforcement is enabled.',
                inputExample: 'No input', outputExample: '0 or 1',
                constraints: ['Use PRAGMA foreign_keys'],
                templates: { sql: '-- Write your SQL query here\nPRAGMA foreign_keys;\n' },
                testCases: [{ input: '', expected: '0' }],
                verifyKeyword: (code) => code.includes('pragma') && code.includes('foreign_keys')
              },
              {
                id: 'sql-basics-intro-09', title: 'Temporary Tables Count',
                desc: 'Write a query to count the number of temporary tables.',
                inputExample: 'No input', outputExample: '0',
                constraints: ['Filter by temporary tables in sqlite_master'],
                templates: { sql: '-- Write your SQL query here\nSELECT COUNT(*) FROM sqlite_master WHERE type=\'table\' AND sql LIKE \'%TEMP%\';\n' },
                testCases: [{ input: '', expected: '0' }],
                verifyKeyword: (code) => code.includes('count') && code.includes('temp')
              },
              {
                id: 'sql-basics-intro-10', title: 'Indexes List',
                desc: 'Write a query to list all indexes in the database.',
                inputExample: 'No input', outputExample: 'List of index names',
                constraints: ['Query sqlite_master for indexes'],
                templates: { sql: '-- Write your SQL query here\nSELECT name FROM sqlite_master WHERE type=\'index\';\n' },
                testCases: [{ input: '', expected: 'idx' }],
                verifyKeyword: (code) => code.includes('index')
              }
            ]
          }
        ]
      },
      {
        id: 'sql-tables-dtypes',
        title: 'Tables & Data Types',
        order: 2,
        modules: [
          {
            id: 'sql-mod-sql-tables-dtypes',
            title: 'DDL Statements',
            order: 1,
            questions: [
              {
                id: 'sql-basics-ddl-01', title: 'Create Employees Table',
                desc: 'Write a CREATE TABLE statement for "employees" with id (INTEGER PK), name (TEXT), salary (REAL), dept_id (INTEGER).',
                inputExample: 'Table specification', outputExample: 'Table created successfully',
                constraints: ['Include PRIMARY KEY'],
                templates: { sql: '-- Write your CREATE TABLE query here\nCREATE TABLE employees (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL,\n    salary REAL DEFAULT 0,\n    dept_id INTEGER\n);\n' },
                testCases: [{ input: '', expected: 'created' }],
                verifyKeyword: (code) => code.includes('create table') && code.includes('primary key')
              },
              {
                id: 'sql-basics-ddl-02', title: 'Create Departments Table',
                desc: 'Write a CREATE TABLE for "departments" with id (INTEGER PK), name (TEXT UNIQUE).',
                inputExample: 'Table specification', outputExample: 'Table created successfully',
                constraints: ['Include UNIQUE constraint'],
                templates: { sql: '-- Write your SQL query here\nCREATE TABLE departments (\n    id INTEGER PRIMARY KEY,\n    name TEXT UNIQUE NOT NULL\n);\n' },
                testCases: [{ input: '', expected: 'created' }],
                verifyKeyword: (code) => code.includes('create table') && code.includes('unique')
              },
              {
                id: 'sql-basics-ddl-03', title: 'Create Projects Table',
                desc: 'Write a CREATE TABLE for "projects" with id, name, budget, and status columns.',
                inputExample: 'Table specification', outputExample: 'Table created successfully',
                constraints: ['budget has DEFAULT 0'],
                templates: { sql: '-- Write your SQL query here\nCREATE TABLE projects (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL,\n    budget REAL DEFAULT 0,\n    status TEXT DEFAULT \'active\'\n);\n' },
                testCases: [{ input: '', expected: 'created' }],
                verifyKeyword: (code) => code.includes('create table') && code.includes('default')
              },
              {
                id: 'sql-basics-ddl-04', title: 'Alter Table Add Column',
                desc: 'Write a query to add an "email" column (TEXT) to the "employees" table.',
                inputExample: 'Add column specification', outputExample: 'Column added',
                constraints: ['Use ALTER TABLE'],
                templates: { sql: '-- Write your SQL query here\nALTER TABLE employees ADD COLUMN email TEXT;\n' },
                testCases: [{ input: '', expected: 'added' }],
                verifyKeyword: (code) => code.includes('alter table') && code.includes('add column')
              },
              {
                id: 'sql-basics-ddl-05', title: 'Alter Table Rename',
                desc: 'Write a query to rename the "employees" table to "staff".',
                inputExample: 'Rename operation', outputExample: 'Table renamed',
                constraints: ['Use ALTER TABLE RENAME'],
                templates: { sql: '-- Write your SQL query here\nALTER TABLE employees RENAME TO staff;\n' },
                testCases: [{ input: '', expected: 'renamed' }],
                verifyKeyword: (code) => code.includes('alter table') && code.includes('rename')
              },
              {
                id: 'sql-basics-ddl-06', title: 'Drop Table',
                desc: 'Write a query to drop the "temp_data" table if it exists.',
                inputExample: 'Drop operation', outputExample: 'Table dropped',
                constraints: ['Use DROP TABLE IF EXISTS'],
                templates: { sql: '-- Write your SQL query here\nDROP TABLE IF EXISTS temp_data;\n' },
                testCases: [{ input: '', expected: 'dropped' }],
                verifyKeyword: (code) => code.includes('drop table') && code.includes('if exists')
              },
              {
                id: 'sql-basics-ddl-07', title: 'Create Index',
                desc: 'Write a query to create an index on the "name" column of "employees".',
                inputExample: 'Index specification', outputExample: 'Index created',
                constraints: ['Use CREATE INDEX'],
                templates: { sql: '-- Write your SQL query here\nCREATE INDEX idx_employee_name ON employees(name);\n' },
                testCases: [{ input: '', expected: 'created' }],
                verifyKeyword: (code) => code.includes('create index')
              },
              {
                id: 'sql-basics-ddl-08', title: 'Create View',
                desc: 'Write a query to create a view "high_salary" showing employees with salary > 80000.',
                inputExample: 'View specification', outputExample: 'View created',
                constraints: ['Use CREATE VIEW'],
                templates: { sql: '-- Write your SQL query here\nCREATE VIEW high_salary AS\nSELECT * FROM employees WHERE salary > 80000;\n' },
                testCases: [{ input: '', expected: 'created' }],
                verifyKeyword: (code) => code.includes('create view')
              },
              {
                id: 'sql-basics-ddl-09', title: 'Autoincrement',
                desc: 'Write a CREATE TABLE for "orders" with an auto-incrementing id.',
                inputExample: 'Table specification', outputExample: 'Table created',
                constraints: ['Use AUTOINCREMENT'],
                templates: { sql: '-- Write your SQL query here\nCREATE TABLE orders (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    product TEXT NOT NULL,\n    quantity INTEGER\n);\n' },
                testCases: [{ input: '', expected: 'created' }],
                verifyKeyword: (code) => code.includes('autoincrement')
              },
              {
                id: 'sql-basics-ddl-10', title: 'Not Null Default',
                desc: 'Write a CREATE TABLE for "students" with name (NOT NULL) and grade (INTEGER DEFAULT 0).',
                inputExample: 'Table specification', outputExample: 'Table created',
                constraints: ['Use both NOT NULL and DEFAULT'],
                templates: { sql: '-- Write your SQL query here\nCREATE TABLE students (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL,\n    grade INTEGER DEFAULT 0\n);\n' },
                testCases: [{ input: '', expected: 'created' }],
                verifyKeyword: (code) => code.includes('not null') && code.includes('default')
              }
            ]
          },
          {
            id: 'sql-mod-sql-keys-constraints',
            title: 'Keys & Constraints',
            order: 2,
            questions: [
              {
                id: 'sql-basics-keys-01', title: 'Primary Key Definition',
                desc: 'Write a CREATE TABLE for "users" with id (INTEGER PK) and username (TEXT UNIQUE NOT NULL).',
                inputExample: 'Table specification', outputExample: 'Table created',
                constraints: ['Apply PRIMARY KEY, UNIQUE, and NOT NULL.'],
                templates: { sql: '-- Write your CREATE TABLE query here\nCREATE TABLE users (\n    id INTEGER PRIMARY KEY,\n    username TEXT UNIQUE NOT NULL\n);\n' },
                testCases: [{ input: '', expected: 'created' }],
                verifyKeyword: (code) => code.includes('primary key') && code.includes('unique')
              },
              {
                id: 'sql-basics-keys-02', title: 'Foreign Key',
                desc: 'Write a CREATE TABLE for "orders" with a foreign key referencing customers(id).',
                inputExample: 'Table specification', outputExample: 'Table created',
                constraints: ['Use FOREIGN KEY constraint'],
                templates: { sql: '-- Write your SQL query here\nCREATE TABLE orders (\n    id INTEGER PRIMARY KEY,\n    customer_id INTEGER,\n    FOREIGN KEY (customer_id) REFERENCES customers(id)\n);\n' },
                testCases: [{ input: '', expected: 'created' }],
                verifyKeyword: (code) => code.includes('foreign key') && code.includes('references')
              },
              {
                id: 'sql-basics-keys-03', title: 'Composite Primary Key',
                desc: 'Write a CREATE TABLE for "enrollments" with a composite PK (student_id, course_id).',
                inputExample: 'Table specification', outputExample: 'Table created',
                constraints: ['Use composite PRIMARY KEY'],
                templates: { sql: '-- Write your SQL query here\nCREATE TABLE enrollments (\n    student_id INTEGER,\n    course_id INTEGER,\n    grade TEXT,\n    PRIMARY KEY (student_id, course_id)\n);\n' },
                testCases: [{ input: '', expected: 'created' }],
                verifyKeyword: (code) => code.includes('primary key') && code.includes(',')
              },
              {
                id: 'sql-basics-keys-04', title: 'Check Constraint',
                desc: 'Write a CREATE TABLE for "products" with a CHECK constraint ensuring price > 0.',
                inputExample: 'Table specification', outputExample: 'Table created',
                constraints: ['Use CHECK constraint'],
                templates: { sql: '-- Write your SQL query here\nCREATE TABLE products (\n    id INTEGER PRIMARY KEY,\n    name TEXT,\n    price REAL CHECK(price > 0)\n);\n' },
                testCases: [{ input: '', expected: 'created' }],
                verifyKeyword: (code) => code.includes('check')
              },
              {
                id: 'sql-basics-keys-05', title: 'Default Values',
                desc: 'Write a CREATE TABLE for "tasks" with default values for status (\'pending\') and created_at (CURRENT_DATE).',
                inputExample: 'Table specification', outputExample: 'Table created',
                constraints: ['Use DEFAULT'],
                templates: { sql: '-- Write your SQL query here\nCREATE TABLE tasks (\n    id INTEGER PRIMARY KEY,\n    description TEXT,\n    status TEXT DEFAULT \'pending\',\n    created_at TEXT DEFAULT CURRENT_DATE\n);\n' },
                testCases: [{ input: '', expected: 'created' }],
                verifyKeyword: (code) => code.includes('default')
              },
              {
                id: 'sql-basics-keys-06', title: 'Unique Constraint Multiple Columns',
                desc: 'Write a CREATE TABLE for "ratings" with a UNIQUE constraint on (user_id, movie_id).',
                inputExample: 'Table specification', outputExample: 'Table created',
                constraints: ['Use UNIQUE on multiple columns'],
                templates: { sql: '-- Write your SQL query here\nCREATE TABLE ratings (\n    user_id INTEGER,\n    movie_id INTEGER,\n    rating INTEGER,\n    UNIQUE(user_id, movie_id)\n);\n' },
                testCases: [{ input: '', expected: 'created' }],
                verifyKeyword: (code) => code.includes('unique')
              },
              {
                id: 'sql-basics-keys-07', title: 'On Delete Cascade',
                desc: 'Write a CREATE TABLE for "comments" with FOREIGN KEY ON DELETE CASCADE.',
                inputExample: 'Table specification', outputExample: 'Table created',
                constraints: ['Use ON DELETE CASCADE'],
                templates: { sql: '-- Write your SQL query here\nCREATE TABLE comments (\n    id INTEGER PRIMARY KEY,\n    post_id INTEGER,\n    content TEXT,\n    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE\n);\n' },
                testCases: [{ input: '', expected: 'created' }],
                verifyKeyword: (code) => code.includes('on delete cascade')
              },
              {
                id: 'sql-basics-keys-08', title: 'Not Null Constraint',
                desc: 'Write a CREATE TABLE for "logins" where username and password_hash are NOT NULL.',
                inputExample: 'Table specification', outputExample: 'Table created',
                constraints: ['Use NOT NULL on multiple columns'],
                templates: { sql: '-- Write your SQL query here\nCREATE TABLE logins (\n    id INTEGER PRIMARY KEY,\n    username TEXT NOT NULL,\n    password_hash TEXT NOT NULL,\n    last_login TEXT\n);\n' },
                testCases: [{ input: '', expected: 'created' }],
                verifyKeyword: (code) => code.includes('not null')
              },
              {
                id: 'sql-basics-keys-09', title: 'Drop Constraint via Alter',
                desc: 'Write a query to drop the "email" column from "employees" (simulates removing a constraint).',
                inputExample: 'Alter operation', outputExample: 'Column dropped',
                constraints: ['SQLite: recreating table is needed'],
                templates: { sql: '-- Write your SQL query here\nALTER TABLE employees DROP COLUMN email;\n' },
                testCases: [{ input: '', expected: 'dropped' }],
                verifyKeyword: (code) => code.includes('drop column')
              },
              {
                id: 'sql-basics-keys-10', title: 'Temporary Table',
                desc: 'Write a query to create a temporary table "temp_sales" that lasts for the session.',
                inputExample: 'Table specification', outputExample: 'Temp table created',
                constraints: ['Use CREATE TEMP TABLE'],
                templates: { sql: '-- Write your SQL query here\nCREATE TEMP TABLE temp_sales (\n    id INTEGER,\n    amount REAL\n);\n' },
                testCases: [{ input: '', expected: 'created' }],
                verifyKeyword: (code) => code.includes('temp table')
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'sql-commands-operators',
    title: 'SQL Commands & Operators',
    icon: '⌨️',
    description: 'Master DDL, DML commands, SQL operators, and SELECT queries.',
    order: 2,
    topics: [
      {
        id: 'sql-ddl-dml',
        title: 'DDL & DML commands',
        order: 1,
        modules: [
          {
            id: 'sql-mod-sql-dml',
            title: 'DML Operations',
            order: 1,
            questions: [
              {
                id: 'sql-cmds-insert-01', title: 'Insert Single Row',
                desc: 'Write a query to insert a new employee with id=1, name="Alice", salary=75000, dept_id=1.',
                inputExample: 'Table: employees (id, name, salary, dept_id)', outputExample: 'Row inserted',
                constraints: ['Use INSERT INTO'],
                templates: { sql: 'INSERT INTO employees VALUES (1, \'Alice\', 75000, 1);\n' },
                testCases: [{ input: '', expected: 'inserted' }],
                verifyKeyword: (code) => code.includes('insert into') && code.includes('values')
              },
              {
                id: 'sql-cmds-insert-02', title: 'Insert Multiple Rows',
                desc: 'Write a query to insert three departments in a single statement.',
                inputExample: 'Table: departments (id, name)', outputExample: 'Rows inserted',
                constraints: ['Insert multiple rows at once'],
                templates: { sql: 'INSERT INTO departments VALUES (1, \'HR\'), (2, \'IT\'), (3, \'Finance\');\n' },
                testCases: [{ input: '', expected: 'inserted' }],
                verifyKeyword: (code) => code.includes('insert into') && code.includes('(')
              },
              {
                id: 'sql-cmds-insert-03', title: 'Insert with Specific Columns',
                desc: 'Write a query to insert a project with only name and budget, letting id auto-increment.',
                inputExample: 'Table: projects (id, name, budget, status)', outputExample: 'Row inserted',
                constraints: ['Specify column names'],
                templates: { sql: 'INSERT INTO projects (name, budget) VALUES (\'Website\', 50000);\n' },
                testCases: [{ input: '', expected: 'inserted' }],
                verifyKeyword: (code) => code.includes('insert into') && code.includes('(') && code.includes(')')
              },
              {
                id: 'sql-cmds-insert-04', title: 'Insert from Select',
                desc: 'Write a query to insert into "archived_employees" by selecting from "employees" where status = \'inactive\'.',
                inputExample: 'Tables: employees, archived_employees', outputExample: 'Rows inserted',
                constraints: ['Use INSERT INTO ... SELECT'],
                templates: { sql: 'INSERT INTO archived_employees SELECT * FROM employees WHERE status = \'inactive\';\n' },
                testCases: [{ input: '', expected: 'inserted' }],
                verifyKeyword: (code) => code.includes('insert into') && code.includes('select')
              },
              {
                id: 'sql-cmds-update-01', title: 'Update Employee Salary',
                desc: 'Write a query to update salary to 65000 for employee with id 10.',
                inputExample: 'Table: employees', outputExample: 'Salary updated',
                constraints: ['Filter exactly id = 10'],
                templates: { sql: 'UPDATE employees SET salary = 65000 WHERE id = 10;\n' },
                testCases: [{ input: '', expected: 'updated' }],
                verifyKeyword: (code) => code.includes('update') && code.includes('set') && code.includes('where')
              },
              {
                id: 'sql-cmds-update-02', title: 'Update Multiple Columns',
                desc: 'Write a query to update both salary (to 70000) and dept_id (to 2) for employee id 5.',
                inputExample: 'Table: employees', outputExample: 'Row updated',
                constraints: ['Update multiple columns'],
                templates: { sql: 'UPDATE employees SET salary = 70000, dept_id = 2 WHERE id = 5;\n' },
                testCases: [{ input: '', expected: 'updated' }],
                verifyKeyword: (code) => code.includes('update') && code.includes(',')
              },
              {
                id: 'sql-cmds-update-03', title: 'Update All Rows',
                desc: 'Write a query to give all employees a 10% salary increase.',
                inputExample: 'Table: employees', outputExample: 'All salaries updated',
                constraints: ['Update without WHERE clause'],
                templates: { sql: 'UPDATE employees SET salary = salary * 1.1;\n' },
                testCases: [{ input: '', expected: 'updated' }],
                verifyKeyword: (code) => code.includes('update') && code.includes('salary')
              },
              {
                id: 'sql-cmds-delete-01', title: 'Delete by Condition',
                desc: 'Write a query to delete projects with status \'inactive\'.',
                inputExample: 'Table: projects', outputExample: 'Rows deleted',
                constraints: ['Filter on status'],
                templates: { sql: 'DELETE FROM projects WHERE status = \'inactive\';\n' },
                testCases: [{ input: '', expected: 'deleted' }],
                verifyKeyword: (code) => code.includes('delete from') && code.includes('where')
              },
              {
                id: 'sql-cmds-delete-02', title: 'Delete All Rows',
                desc: 'Write a query to delete all rows from the "temp_log" table.',
                inputExample: 'Table: temp_log', outputExample: 'All rows deleted',
                constraints: ['Delete without WHERE clause'],
                templates: { sql: 'DELETE FROM temp_log;\n' },
                testCases: [{ input: '', expected: 'deleted' }],
                verifyKeyword: (code) => code.includes('delete from')
              },
              {
                id: 'sql-cmds-upsert-01', title: 'Insert or Replace',
                desc: 'Write a query that inserts a new department or replaces if id 1 exists.',
                inputExample: 'Table: departments', outputExample: 'Row inserted or replaced',
                constraints: ['Use INSERT OR REPLACE'],
                templates: { sql: 'INSERT OR REPLACE INTO departments VALUES (1, \'Engineering\');\n' },
                testCases: [{ input: '', expected: 'inserted' }],
                verifyKeyword: (code) => code.includes('insert or replace')
              }
            ]
          },
          {
            id: 'sql-mod-sql-ddl',
            title: 'DDL Operations',
            order: 2,
            questions: [
              {
                id: 'sql-cmds-ddl-01', title: 'Truncate Simulation',
                desc: 'Write a query to delete all rows from the "sessions" table while keeping the structure.',
                inputExample: 'Table: sessions', outputExample: 'Table emptied',
                constraints: ['DELETE without WHERE is truncate'],
                templates: { sql: 'DELETE FROM sessions;\n' },
                testCases: [{ input: '', expected: 'emptied' }],
                verifyKeyword: (code) => code.includes('delete from sessions')
              },
              {
                id: 'sql-cmds-ddl-02', title: 'Rename Column',
                desc: 'Write a query to rename the column "name" to "full_name" in the employees table.',
                inputExample: 'Table: employees', outputExample: 'Column renamed',
                constraints: ['Use ALTER TABLE RENAME COLUMN'],
                templates: { sql: 'ALTER TABLE employees RENAME COLUMN name TO full_name;\n' },
                testCases: [{ input: '', expected: 'renamed' }],
                verifyKeyword: (code) => code.includes('rename column')
              },
              {
                id: 'sql-cmds-ddl-03', title: 'Add Multiple Columns',
                desc: 'Write queries to add "phone" and "address" columns to "employees".',
                inputExample: 'Table: employees', outputExample: 'Columns added',
                constraints: ['Use ALTER TABLE ADD COLUMN'],
                templates: { sql: 'ALTER TABLE employees ADD COLUMN phone TEXT;\nALTER TABLE employees ADD COLUMN address TEXT;\n' },
                testCases: [{ input: '', expected: 'added' }],
                verifyKeyword: (code) => code.includes('add column')
              },
              {
                id: 'sql-cmds-ddl-04', title: 'Create Index Unique',
                desc: 'Write a query to create a UNIQUE index on the email column in employees.',
                inputExample: 'Table: employees', outputExample: 'Index created',
                constraints: ['Use CREATE UNIQUE INDEX'],
                templates: { sql: 'CREATE UNIQUE INDEX idx_employee_email ON employees(email);\n' },
                testCases: [{ input: '', expected: 'created' }],
                verifyKeyword: (code) => code.includes('unique index')
              },
              {
                id: 'sql-cmds-ddl-05', title: 'Drop Index',
                desc: 'Write a query to drop the index "idx_employee_name".',
                inputExample: 'Index: idx_employee_name', outputExample: 'Index dropped',
                constraints: ['Use DROP INDEX'],
                templates: { sql: 'DROP INDEX idx_employee_name;\n' },
                testCases: [{ input: '', expected: 'dropped' }],
                verifyKeyword: (code) => code.includes('drop index')
              },
              {
                id: 'sql-cmds-ddl-06', title: 'Drop View',
                desc: 'Write a query to drop the view "high_salary".',
                inputExample: 'View: high_salary', outputExample: 'View dropped',
                constraints: ['Use DROP VIEW'],
                templates: { sql: 'DROP VIEW IF EXISTS high_salary;\n' },
                testCases: [{ input: '', expected: 'dropped' }],
                verifyKeyword: (code) => code.includes('drop view')
              },
              {
                id: 'sql-cmds-ddl-07', title: 'Create Trigger',
                desc: 'Write a query to create a trigger that logs employee deletions.',
                inputExample: 'Create trigger spec', outputExample: 'Trigger created',
                constraints: ['Use CREATE TRIGGER'],
                templates: { sql: 'CREATE TRIGGER log_employee_delete AFTER DELETE ON employees\nBEGIN\n    INSERT INTO audit_log(table_name, action) VALUES (\'employees\', \'DELETE\');\nEND;\n' },
                testCases: [{ input: '', expected: 'created' }],
                verifyKeyword: (code) => code.includes('create trigger')
              },
              {
                id: 'sql-cmds-ddl-08', title: 'Drop Trigger',
                desc: 'Write a query to drop the trigger "log_employee_delete".',
                inputExample: 'Trigger: log_employee_delete', outputExample: 'Trigger dropped',
                constraints: ['Use DROP TRIGGER'],
                templates: { sql: 'DROP TRIGGER IF EXISTS log_employee_delete;\n' },
                testCases: [{ input: '', expected: 'dropped' }],
                verifyKeyword: (code) => code.includes('drop trigger')
              },
              {
                id: 'sql-cmds-ddl-09', title: 'Vacuum Database',
                desc: 'Write a query to reclaim unused space in the database.',
                inputExample: 'Database operation', outputExample: 'Database vacuumed',
                constraints: ['Use VACUUM'],
                templates: { sql: 'VACUUM;\n' },
                testCases: [{ input: '', expected: 'vacuumed' }],
                verifyKeyword: (code) => code.includes('vacuum')
              },
              {
                id: 'sql-cmds-ddl-10', title: 'Analyze Tables',
                desc: 'Write a query to create statistics for the query optimizer.',
                inputExample: 'Database optimization', outputExample: 'Tables analyzed',
                constraints: ['Use ANALYZE'],
                templates: { sql: 'ANALYZE;\n' },
                testCases: [{ input: '', expected: 'analyzed' }],
                verifyKeyword: (code) => code.includes('analyze')
              }
            ]
          }
        ]
      },
      {
        id: 'sql-operators-select',
        title: 'Operators',
        order: 2,
        modules: [
          {
            id: 'sql-mod-sql-operators-select',
            title: 'SQL Operators',
            order: 1,
            questions: [
              {
                id: 'sql-cmds-op-01', title: 'Arithmetic Operators',
                desc: 'Write a query to select employee name and salary increased by 10% as "new_salary".',
                inputExample: 'Table: employees (name, salary)', outputExample: 'List with calculated columns',
                constraints: ['Use arithmetic operators'],
                templates: { sql: 'SELECT name, salary * 1.1 AS new_salary FROM employees;\n' },
                testCases: [{ input: '', expected: 'salary' }],
                verifyKeyword: (code) => code.includes('select') && code.includes('*')
              },
              {
                id: 'sql-cmds-op-02', title: 'Concatenation',
                desc: 'Write a query to select full name by concatenating first_name and last_name with a space.',
                inputExample: 'Table: employees (first_name, last_name)', outputExample: 'Full names',
                constraints: ['Use concatenation operator or CONCAT()'],
                templates: { sql: 'SELECT first_name || \' \' || last_name AS full_name FROM employees;\n' },
                testCases: [{ input: '', expected: 'full_name' }],
                verifyKeyword: (code) => code.includes('||') || code.includes('concat')
              },
              {
                id: 'sql-cmds-op-03', title: 'Comparison Operators',
                desc: 'Write a query to find employees with salary greater than 50000 and less than 100000.',
                inputExample: 'Table: employees', outputExample: 'Filtered employees',
                constraints: ['Use AND with comparison operators'],
                templates: { sql: 'SELECT * FROM employees WHERE salary > 50000 AND salary < 100000;\n' },
                testCases: [{ input: '', expected: 'salary' }],
                verifyKeyword: (code) => code.includes('>') && code.includes('<') && code.includes('and')
              },
              {
                id: 'sql-cmds-op-04', title: 'IN Operator',
                desc: 'Write a query to select employees from departments 1, 3, or 5.',
                inputExample: 'Table: employees', outputExample: 'Filtered employees',
                constraints: ['Use IN operator'],
                templates: { sql: 'SELECT * FROM employees WHERE dept_id IN (1, 3, 5);\n' },
                testCases: [{ input: '', expected: 'dept_id' }],
                verifyKeyword: (code) => code.includes('in (')
              },
              {
                id: 'sql-cmds-op-05', title: 'BETWEEN Operator',
                desc: 'Write a query to select employees with salaries between 40000 and 60000 inclusive.',
                inputExample: 'Table: employees', outputExample: 'Filtered employees',
                constraints: ['Use BETWEEN'],
                templates: { sql: 'SELECT * FROM employees WHERE salary BETWEEN 40000 AND 60000;\n' },
                testCases: [{ input: '', expected: 'salary' }],
                verifyKeyword: (code) => code.includes('between')
              },
              {
                id: 'sql-cmds-op-06', title: 'LIKE Operator',
                desc: 'Write a query to select employees whose name starts with "A".',
                inputExample: 'Table: employees', outputExample: 'Filtered employees',
                constraints: ['Use LIKE with wildcard'],
                templates: { sql: 'SELECT * FROM employees WHERE name LIKE \'A%\';\n' },
                testCases: [{ input: '', expected: 'name' }],
                verifyKeyword: (code) => code.includes('like')
              },
              {
                id: 'sql-cmds-op-07', title: 'NULL Check',
                desc: 'Write a query to select employees whose dept_id is NULL.',
                inputExample: 'Table: employees', outputExample: 'Employees with no department',
                constraints: ['Use IS NULL'],
                templates: { sql: 'SELECT * FROM employees WHERE dept_id IS NULL;\n' },
                testCases: [{ input: '', expected: 'null' }],
                verifyKeyword: (code) => code.includes('is null')
              },
              {
                id: 'sql-cmds-op-08', title: 'DISTINCT Keyword',
                desc: 'Write a query to select unique department IDs from employees.',
                inputExample: 'Table: employees', outputExample: 'Unique dept_id values',
                constraints: ['Use SELECT DISTINCT'],
                templates: { sql: 'SELECT DISTINCT dept_id FROM employees;\n' },
                testCases: [{ input: '', expected: 'distinct' }],
                verifyKeyword: (code) => code.includes('distinct')
              },
              {
                id: 'sql-cmds-op-09', title: 'LIMIT and OFFSET',
                desc: 'Write a query to skip the first 5 employees and return the next 10.',
                inputExample: 'Table: employees', outputExample: '5 rows skipped, 10 returned',
                constraints: ['Use LIMIT with OFFSET'],
                templates: { sql: 'SELECT * FROM employees LIMIT 10 OFFSET 5;\n' },
                testCases: [{ input: '', expected: 'limit' }],
                verifyKeyword: (code) => code.includes('limit') && code.includes('offset')
              },
              {
                id: 'sql-cmds-op-10', title: 'AS Alias',
                desc: 'Write a query that uses column aliases for name and salary.',
                inputExample: 'Table: employees', outputExample: 'Renamed columns',
                constraints: ['Use AS for aliases'],
                templates: { sql: 'SELECT name AS employee_name, salary AS monthly_pay FROM employees;\n' },
                testCases: [{ input: '', expected: 'as' }],
                verifyKeyword: (code) => code.includes('as')
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'sql-filter-aggregation',
    title: 'Filter & Aggregation',
    icon: '🔍',
    description: 'Filter data with WHERE, sort with ORDER BY, and aggregate with functions like AVG, COUNT, SUM.',
    order: 3,
    topics: [
      {
        id: 'sql-filter-sort',
        title: 'Filter & Sort',
        order: 1,
        modules: [
          {
            id: 'sql-mod-sql-filter-sort',
            title: 'WHERE & ORDER BY',
            order: 1,
            questions: [
              {
                id: 'sql-filter-where-01', title: 'Multiple Conditions AND',
                desc: 'Write a query to find employees where dept_id is 2 AND salary > 45000.',
                inputExample: 'Table: employees', outputExample: 'Filtered employees',
                constraints: ['Use AND'],
                templates: { sql: 'SELECT * FROM employees WHERE dept_id = 2 AND salary > 45000;\n' },
                testCases: [{ input: '', expected: 'and' }],
                verifyKeyword: (code) => code.includes('where') && code.includes('and')
              },
              {
                id: 'sql-filter-where-02', title: 'Multiple Conditions OR',
                desc: 'Write a query to find employees in dept_id 1 or dept_id 3.',
                inputExample: 'Table: employees', outputExample: 'Filtered employees',
                constraints: ['Use OR'],
                templates: { sql: 'SELECT * FROM employees WHERE dept_id = 1 OR dept_id = 3;\n' },
                testCases: [{ input: '', expected: 'or' }],
                verifyKeyword: (code) => code.includes('or')
              },
              {
                id: 'sql-filter-where-03', title: 'NOT Operator',
                desc: 'Write a query to find employees NOT in department 2.',
                inputExample: 'Table: employees', outputExample: 'Filtered employees',
                constraints: ['Use NOT'],
                templates: { sql: 'SELECT * FROM employees WHERE NOT dept_id = 2;\n' },
                testCases: [{ input: '', expected: 'not' }],
                verifyKeyword: (code) => code.includes('not')
              },
              {
                id: 'sql-filter-sort-01', title: 'Sort Ascending',
                desc: 'Write a query to select all employees sorted by salary in ascending order.',
                inputExample: 'Table: employees', outputExample: 'Sorted by salary',
                constraints: ['Use ORDER BY ASC'],
                templates: { sql: 'SELECT * FROM employees ORDER BY salary ASC;\n' },
                testCases: [{ input: '', expected: 'order' }],
                verifyKeyword: (code) => code.includes('order by') && code.includes('asc')
              },
              {
                id: 'sql-filter-sort-02', title: 'Sort Descending',
                desc: 'Write a query to select all employees sorted by name in descending order.',
                inputExample: 'Table: employees', outputExample: 'Sorted by name desc',
                constraints: ['Use ORDER BY DESC'],
                templates: { sql: 'SELECT * FROM employees ORDER BY name DESC;\n' },
                testCases: [{ input: '', expected: 'desc' }],
                verifyKeyword: (code) => code.includes('order by') && code.includes('desc')
              },
              {
                id: 'sql-filter-sort-03', title: 'Sort Multiple Columns',
                desc: 'Write a query to sort by dept_id ascending, then salary descending.',
                inputExample: 'Table: employees', outputExample: 'Multi-column sorted',
                constraints: ['Sort by multiple columns'],
                templates: { sql: 'SELECT * FROM employees ORDER BY dept_id ASC, salary DESC;\n' },
                testCases: [{ input: '', expected: 'order' }],
                verifyKeyword: (code) => code.includes('order by')
              },
              {
                id: 'sql-filter-sort-04', title: 'Filter and Sort',
                desc: 'Write a query to find employees with salary > 50000 sorted by name.',
                inputExample: 'Table: employees', outputExample: 'Filtered and sorted',
                constraints: ['Combine WHERE and ORDER BY'],
                templates: { sql: 'SELECT * FROM employees WHERE salary > 50000 ORDER BY name;\n' },
                testCases: [{ input: '', expected: 'where' }],
                verifyKeyword: (code) => code.includes('where') && code.includes('order by')
              },
              {
                id: 'sql-filter-sort-05', title: 'Top N Salaries',
                desc: 'Write a query to find the top 3 highest paid employees.',
                inputExample: 'Table: employees', outputExample: 'Top 3 salaries',
                constraints: ['Use ORDER BY DESC + LIMIT'],
                templates: { sql: 'SELECT * FROM employees ORDER BY salary DESC LIMIT 3;\n' },
                testCases: [{ input: '', expected: 'limit' }],
                verifyKeyword: (code) => code.includes('limit')
              },
              {
                id: 'sql-filter-sort-06', title: 'Bottom N Salaries',
                desc: 'Write a query to find the 3 lowest paid employees.',
                inputExample: 'Table: employees', outputExample: 'Bottom 3 salaries',
                constraints: ['Use ORDER BY ASC + LIMIT'],
                templates: { sql: 'SELECT * FROM employees ORDER BY salary ASC LIMIT 3;\n' },
                testCases: [{ input: '', expected: 'limit' }],
                verifyKeyword: (code) => code.includes('limit')
              },
              {
                id: 'sql-filter-sort-07', title: 'Top N Per Department',
                desc: 'Write a query to find the highest paid employee in each department using a subquery or GROUP BY.',
                inputExample: 'Table: employees', outputExample: 'Max salary per dept',
                constraints: ['Use GROUP BY or subquery'],
                templates: { sql: 'SELECT dept_id, MAX(salary) AS max_salary FROM employees GROUP BY dept_id;\n' },
                testCases: [{ input: '', expected: 'group by' }],
                verifyKeyword: (code) => code.includes('group by') && code.includes('max')
              }
            ]
          }
        ]
      },
      {
        id: 'sql-aggregates',
        title: 'Aggregate Functions',
        order: 2,
        modules: [
          {
            id: 'sql-mod-sql-aggregates',
            title: 'Aggregation',
            order: 1,
            questions: [
              {
                id: 'sql-agg-count-01', title: 'Count Employees',
                desc: 'Write a query to count the total number of employees.',
                inputExample: 'Table: employees', outputExample: 'Total count',
                constraints: ['Use COUNT()'],
                templates: { sql: 'SELECT COUNT(*) FROM employees;\n' },
                testCases: [{ input: '', expected: 'count' }],
                verifyKeyword: (code) => code.includes('count(')
              },
              {
                id: 'sql-agg-count-02', title: 'Count Distinct Departments',
                desc: 'Write a query to count the number of distinct departments with employees.',
                inputExample: 'Table: employees', outputExample: 'Distinct dept count',
                constraints: ['Use COUNT(DISTINCT ...)'],
                templates: { sql: 'SELECT COUNT(DISTINCT dept_id) FROM employees;\n' },
                testCases: [{ input: '', expected: 'distinct' }],
                verifyKeyword: (code) => code.includes('count(distinct')
              },
              {
                id: 'sql-agg-avg-01', title: 'Average Salary',
                desc: 'Write a query to calculate the average salary of all employees.',
                inputExample: 'Table: employees', outputExample: 'Average salary',
                constraints: ['Use AVG()'],
                templates: { sql: 'SELECT AVG(salary) FROM employees;\n' },
                testCases: [{ input: '', expected: 'avg' }],
                verifyKeyword: (code) => code.includes('avg(')
              },
              {
                id: 'sql-agg-sum-01', title: 'Total Salary Cost',
                desc: 'Write a query to calculate the total salary expenditure.',
                inputExample: 'Table: employees', outputExample: 'Total salary',
                constraints: ['Use SUM()'],
                templates: { sql: 'SELECT SUM(salary) FROM employees;\n' },
                testCases: [{ input: '', expected: 'sum' }],
                verifyKeyword: (code) => code.includes('sum(')
              },
              {
                id: 'sql-agg-minmax-01', title: 'Min and Max Salary',
                desc: 'Write a query to find the minimum and maximum salaries.',
                inputExample: 'Table: employees', outputExample: 'Min and max',
                constraints: ['Use MIN() and MAX()'],
                templates: { sql: 'SELECT MIN(salary), MAX(salary) FROM employees;\n' },
                testCases: [{ input: '', expected: 'min' }],
                verifyKeyword: (code) => code.includes('min(') && code.includes('max(')
              },
              {
                id: 'sql-agg-multi-01', title: 'Multiple Aggregates',
                desc: 'Write a query that returns COUNT, AVG, SUM, MIN, MAX of salaries in one query.',
                inputExample: 'Table: employees', outputExample: 'All aggregates',
                constraints: ['Use multiple aggregate functions'],
                templates: { sql: 'SELECT COUNT(*), AVG(salary), SUM(salary), MIN(salary), MAX(salary) FROM employees;\n' },
                testCases: [{ input: '', expected: 'count' }],
                verifyKeyword: (code) => code.includes('count') && code.includes('avg') && code.includes('sum')
              },
              {
                id: 'sql-agg-filter-01', title: 'Average Salary by Dept',
                desc: 'Write a query to find the average salary in department 2 only.',
                inputExample: 'Table: employees', outputExample: 'Avg salary for dept 2',
                constraints: ['Use WHERE with AVG()'],
                templates: { sql: 'SELECT AVG(salary) FROM employees WHERE dept_id = 2;\n' },
                testCases: [{ input: '', expected: 'avg' }],
                verifyKeyword: (code) => code.includes('avg(') && code.includes('where')
              },
              {
                id: 'sql-agg-null-01', title: 'Count Non-Null Values',
                desc: 'Write a query to count the number of employees with a non-null email.',
                inputExample: 'Table: employees (email)', outputExample: 'Non-null count',
                constraints: ['COUNT ignores NULLs'],
                templates: { sql: 'SELECT COUNT(email) FROM employees;\n' },
                testCases: [{ input: '', expected: 'email' }],
                verifyKeyword: (code) => code.includes('count(')
              },
              {
                id: 'sql-agg-avg-02', title: 'Average with COALESCE',
                desc: 'Write a query to calculate average salary, treating NULL as 0 using COALESCE.',
                inputExample: 'Table: employees', outputExample: 'Adjusted average',
                constraints: ['Use COALESCE to handle NULLs'],
                templates: { sql: 'SELECT AVG(COALESCE(salary, 0)) FROM employees;\n' },
                testCases: [{ input: '', expected: 'coalesce' }],
                verifyKeyword: (code) => code.includes('coalesce')
              },
              {
                id: 'sql-agg-round-01', title: 'Rounded Average',
                desc: 'Write a query to find the average salary rounded to 2 decimal places.',
                inputExample: 'Table: employees', outputExample: 'Rounded average',
                constraints: ['Use ROUND() with AVG()'],
                templates: { sql: 'SELECT ROUND(AVG(salary), 2) FROM employees;\n' },
                testCases: [{ input: '', expected: 'round' }],
                verifyKeyword: (code) => code.includes('round') && code.includes('avg')
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'sql-groups-joins',
    title: 'Groups & Joins',
    icon: '🔗',
    description: 'Group data with GROUP BY, filter groups with HAVING, and combine tables with JOINs.',
    order: 4,
    topics: [
      {
        id: 'sql-grouping-having',
        title: 'Grouping & HAVING',
        order: 1,
        modules: [
          {
            id: 'sql-mod-sql-grouping-having',
            title: 'GROUP BY',
            order: 1,
            questions: [
              {
                id: 'sql-grp-basic-01', title: 'Count Per Department',
                desc: 'Write a query to count the number of employees in each department.',
                inputExample: 'Table: employees', outputExample: 'Dept counts',
                constraints: ['Use GROUP BY'],
                templates: { sql: 'SELECT dept_id, COUNT(*) FROM employees GROUP BY dept_id;\n' },
                testCases: [{ input: '', expected: 'group by' }],
                verifyKeyword: (code) => code.includes('group by') && code.includes('count')
              },
              {
                id: 'sql-grp-basic-02', title: 'Avg Salary Per Dept',
                desc: 'Write a query to find the average salary in each department.',
                inputExample: 'Table: employees', outputExample: 'Avg salary per dept',
                constraints: ['Use GROUP BY with AVG()'],
                templates: { sql: 'SELECT dept_id, AVG(salary) FROM employees GROUP BY dept_id;\n' },
                testCases: [{ input: '', expected: 'avg' }],
                verifyKeyword: (code) => code.includes('group by') && code.includes('avg')
              },
              {
                id: 'sql-grp-basic-03', title: 'Total Budget Per Dept',
                desc: 'Write a query to sum the budgets of projects in each department.',
                inputExample: 'Table: projects (dept_id, budget)', outputExample: 'Budget per dept',
                constraints: ['Use GROUP BY with SUM()'],
                templates: { sql: 'SELECT dept_id, SUM(budget) FROM projects GROUP BY dept_id;\n' },
                testCases: [{ input: '', expected: 'sum' }],
                verifyKeyword: (code) => code.includes('group by') && code.includes('sum')
              },
              {
                id: 'sql-grp-having-01', title: 'Department Size Filter',
                desc: 'Write a query to list departments with more than 3 employees.',
                inputExample: 'Table: employees', outputExample: 'Depts with >3 employees',
                constraints: ['Use GROUP BY and HAVING COUNT(*) > 3'],
                templates: { sql: 'SELECT dept_id, COUNT(*) FROM employees GROUP BY dept_id HAVING COUNT(*) > 3;\n' },
                testCases: [{ input: '', expected: 'having' }],
                verifyKeyword: (code) => code.includes('having') && code.includes('count')
              },
              {
                id: 'sql-grp-having-02', title: 'High Avg Salary Dept',
                desc: 'Write a query to find departments where average salary > 60000.',
                inputExample: 'Table: employees', outputExample: 'High salary depts',
                constraints: ['Use HAVING with AVG()'],
                templates: { sql: 'SELECT dept_id, AVG(salary) FROM employees GROUP BY dept_id HAVING AVG(salary) > 60000;\n' },
                testCases: [{ input: '', expected: 'having' }],
                verifyKeyword: (code) => code.includes('having') && code.includes('avg')
              },
              {
                id: 'sql-grp-multi-01', title: 'Multiple Group By',
                desc: 'Write a query to group employees by dept_id and status, counting each group.',
                inputExample: 'Table: employees (dept_id, status)', outputExample: 'Multi-group counts',
                constraints: ['Group by multiple columns'],
                templates: { sql: 'SELECT dept_id, status, COUNT(*) FROM employees GROUP BY dept_id, status;\n' },
                testCases: [{ input: '', expected: 'group by' }],
                verifyKeyword: (code) => code.includes('group by')
              },
              {
                id: 'sql-grp-order-01', title: 'Group By with Order',
                desc: 'Write a query to count employees per department, ordered by count descending.',
                inputExample: 'Table: employees', outputExample: 'Dept counts ordered',
                constraints: ['Use ORDER BY with GROUP BY'],
                templates: { sql: 'SELECT dept_id, COUNT(*) AS cnt FROM employees GROUP BY dept_id ORDER BY cnt DESC;\n' },
                testCases: [{ input: '', expected: 'order by'}],
                verifyKeyword: (code) => code.includes('group by') && code.includes('order by')
              },
              {
                id: 'sql-grp-having-03', title: 'Having with Multiple Conditions',
                desc: 'Write a query to find departments with count > 2 AND avg salary > 50000.',
                inputExample: 'Table: employees', outputExample: 'Matching depts',
                constraints: ['Use multiple conditions in HAVING'],
                templates: { sql: 'SELECT dept_id, COUNT(*), AVG(salary) FROM employees GROUP BY dept_id HAVING COUNT(*) > 2 AND AVG(salary) > 50000;\n' },
                testCases: [{ input: '', expected: 'having' }],
                verifyKeyword: (code) => code.includes('having') && code.includes('and')
              },
              {
                id: 'sql-grp-null-01', title: 'Group By with NULL',
                desc: 'Write a query to count employees by dept_id, including those with NULL dept_id.',
                inputExample: 'Table: employees', outputExample: 'Counts including NULL',
                constraints: ['GROUP BY includes NULL'],
                templates: { sql: 'SELECT dept_id, COUNT(*) FROM employees GROUP BY dept_id;\n' },
                testCases: [{ input: '', expected: 'group by' }],
                verifyKeyword: (code) => code.includes('group by')
              },
              {
                id: 'sql-grp-filter-01', title: 'Filter Before Group',
                desc: 'Write a query to count employees per department, only counting those with salary > 40000.',
                inputExample: 'Table: employees', outputExample: 'Filtered counts',
                constraints: ['Use WHERE before GROUP BY'],
                templates: { sql: 'SELECT dept_id, COUNT(*) FROM employees WHERE salary > 40000 GROUP BY dept_id;\n' },
                testCases: [{ input: '', expected: 'where' }],
                verifyKeyword: (code) => code.includes('where') && code.includes('group by')
              }
            ]
          }
        ]
      },
      {
        id: 'sql-joins-all',
        title: 'Joins (INNER, LEFT)',
        order: 2,
        modules: [
          {
            id: 'sql-mod-sql-joins-all',
            title: 'JOINs',
            order: 1,
            questions: [
              {
                id: 'sql-join-inner-01', title: 'INNER JOIN',
                desc: 'Write a query to fetch employee name and department name using INNER JOIN.',
                inputExample: 'Tables: employees (name, dept_id), departments (id, dept_name)', outputExample: 'Employee-Dept pairs',
                constraints: ['Use INNER JOIN'],
                templates: { sql: 'SELECT e.name, d.dept_name FROM employees e INNER JOIN departments d ON e.dept_id = d.id;\n' },
                testCases: [{ input: '', expected: 'inner join' }],
                verifyKeyword: (code) => code.includes('inner join') && code.includes('on')
              },
              {
                id: 'sql-join-left-01', title: 'LEFT JOIN',
                desc: 'Write a query to fetch all employees and their department names, including those without a department.',
                inputExample: 'Tables: employees, departments', outputExample: 'All employees with dept names',
                constraints: ['Use LEFT JOIN'],
                templates: { sql: 'SELECT e.name, d.dept_name FROM employees e LEFT JOIN departments d ON e.dept_id = d.id;\n' },
                testCases: [{ input: '', expected: 'left join' }],
                verifyKeyword: (code) => code.includes('left join')
              },
              {
                id: 'sql-join-right-01', title: 'RIGHT JOIN',
                desc: 'Write a query to fetch all departments and their employees, including empty departments.',
                inputExample: 'Tables: employees, departments', outputExample: 'All depts with employees',
                constraints: ['Use RIGHT JOIN (or simulate with LEFT)'],
                templates: { sql: 'SELECT e.name, d.dept_name FROM employees e RIGHT JOIN departments d ON e.dept_id = d.id;\n' },
                testCases: [{ input: '', expected: 'right join' }],
                verifyKeyword: (code) => code.includes('right join')
              },
              {
                id: 'sql-join-cross-01', title: 'CROSS JOIN',
                desc: 'Write a query to generate all possible combinations of employees and projects using CROSS JOIN.',
                inputExample: 'Tables: employees, projects', outputExample: 'All combinations',
                constraints: ['Use CROSS JOIN'],
                templates: { sql: 'SELECT e.name, p.name FROM employees e CROSS JOIN projects p;\n' },
                testCases: [{ input: '', expected: 'cross join' }],
                verifyKeyword: (code) => code.includes('cross join')
              },
              {
                id: 'sql-join-self-01', title: 'Self Join',
                desc: 'Write a query to find employee pairs where one earns more than the other. Use a self join.',
                inputExample: 'Table: employees', outputExample: 'Salary comparisons',
                constraints: ['Use self join with aliases'],
                templates: { sql: 'SELECT e1.name, e2.name FROM employees e1 JOIN employees e2 ON e1.salary > e2.salary;\n' },
                testCases: [{ input: '', expected: 'join' }],
                verifyKeyword: (code) => code.includes('join') && code.includes('>')
              },
              {
                id: 'sql-join-multi-01', title: 'Multiple Joins',
                desc: 'Write a query to join employees → departments → locations in one query.',
                inputExample: 'Tables: employees, departments, locations', outputExample: 'Employee-Dept-Location',
                constraints: ['Use two JOINs'],
                templates: { sql: 'SELECT e.name, d.dept_name, l.city FROM employees e JOIN departments d ON e.dept_id = d.id JOIN locations l ON d.location_id = l.id;\n' },
                testCases: [{ input: '', expected: 'join' }],
                verifyKeyword: (code) => code.includes('join') && code.includes('join')
              },
              {
                id: 'sql-join-agg-01', title: 'Join with Aggregation',
                desc: 'Write a query to find each department name and its employee count using JOIN and GROUP BY.',
                inputExample: 'Tables: employees, departments', outputExample: 'Dept names with counts',
                constraints: ['Combine JOIN with GROUP BY'],
                templates: { sql: 'SELECT d.dept_name, COUNT(e.id) FROM departments d LEFT JOIN employees e ON d.id = e.dept_id GROUP BY d.dept_name;\n' },
                testCases: [{ input: '', expected: 'join' }],
                verifyKeyword: (code) => code.includes('join') && code.includes('group by')
              },
              {
                id: 'sql-join-filter-01', title: 'Join with Filter',
                desc: 'Write a query to find employees in the IT department earning over 60000.',
                inputExample: 'Tables: employees, departments', outputExample: 'IT employees with high salary',
                constraints: ['Combine JOIN with WHERE'],
                templates: { sql: 'SELECT e.name, e.salary FROM employees e JOIN departments d ON e.dept_id = d.id WHERE d.dept_name = \'IT\' AND e.salary > 60000;\n' },
                testCases: [{ input: '', expected: 'join' }],
                verifyKeyword: (code) => code.includes('join') && code.includes('where')
              },
              {
                id: 'sql-join-natural-01', title: 'NATURAL JOIN',
                desc: 'Write a query to join employees and departments using NATURAL JOIN (matches same column names).',
                inputExample: 'Tables: employees, departments (shared dept_id)', outputExample: 'Joined results',
                constraints: ['Use NATURAL JOIN'],
                templates: { sql: 'SELECT name, dept_name FROM employees NATURAL JOIN departments;\n' },
                testCases: [{ input: '', expected: 'natural join' }],
                verifyKeyword: (code) => code.includes('natural join')
              },
              {
                id: 'sql-join-using-01', title: 'JOIN with USING',
                desc: 'Write a query to join employees and departments using the USING clause.',
                inputExample: 'Tables: employees, departments (shared dept_id)', outputExample: 'Joined results',
                constraints: ['Use JOIN ... USING'],
                templates: { sql: 'SELECT e.name, d.dept_name FROM employees e JOIN departments d USING (dept_id);\n' },
                testCases: [{ input: '', expected: 'using' }],
                verifyKeyword: (code) => code.includes('using')
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'sql-advanced-queries',
    title: 'Advanced Queries',
    icon: '⚡',
    description: 'Write advanced queries using subqueries, nested queries, and set operators like UNION and INTERSECT.',
    order: 5,
    topics: [
      {
        id: 'sql-subqueries-nested',
        title: 'Subqueries & Nested',
        order: 1,
        modules: [
          {
            id: 'sql-mod-sql-subqueries-nested',
            title: 'Subqueries',
            order: 1,
            questions: [
              {
                id: 'sql-adv-sub-01', title: 'Above Average Salary',
                desc: 'Write a query to find employees earning more than the average salary.',
                inputExample: 'Table: employees', outputExample: 'Above avg earners',
                constraints: ['Use subquery with AVG()'],
                templates: { sql: 'SELECT name, salary FROM employees WHERE salary > (SELECT AVG(salary) FROM employees);\n' },
                testCases: [{ input: '', expected: 'select' }],
                verifyKeyword: (code) => code.includes('where') && code.includes('avg') && code.includes('select')
              },
              {
                id: 'sql-adv-sub-02', title: 'IN with Subquery',
                desc: 'Write a query to find employees in departments that have active projects.',
                inputExample: 'Tables: employees, projects', outputExample: 'Employees in active project depts',
                constraints: ['Use IN with subquery'],
                templates: { sql: 'SELECT * FROM employees WHERE dept_id IN (SELECT dept_id FROM projects WHERE status = \'active\');\n' },
                testCases: [{ input: '', expected: 'in' }],
                verifyKeyword: (code) => code.includes('in (select')
              },
              {
                id: 'sql-adv-sub-03', title: 'EXISTS Subquery',
                desc: 'Write a query to find departments that have at least one employee.',
                inputExample: 'Tables: departments, employees', outputExample: 'Depts with employees',
                constraints: ['Use EXISTS'],
                templates: { sql: 'SELECT * FROM departments d WHERE EXISTS (SELECT 1 FROM employees e WHERE e.dept_id = d.id);\n' },
                testCases: [{ input: '', expected: 'exists' }],
                verifyKeyword: (code) => code.includes('exists')
              },
              {
                id: 'sql-adv-sub-04', title: 'NOT EXISTS',
                desc: 'Write a query to find departments with no employees.',
                inputExample: 'Tables: departments, employees', outputExample: 'Empty depts',
                constraints: ['Use NOT EXISTS'],
                templates: { sql: 'SELECT * FROM departments d WHERE NOT EXISTS (SELECT 1 FROM employees e WHERE e.dept_id = d.id);\n' },
                testCases: [{ input: '', expected: 'not exists' }],
                verifyKeyword: (code) => code.includes('not exists')
              },
              {
                id: 'sql-adv-sub-05', title: 'Correlated Subquery',
                desc: 'Write a query to find employees who earn more than the average in their own department.',
                inputExample: 'Table: employees', outputExample: 'Above dept avg',
                constraints: ['Use correlated subquery'],
                templates: { sql: 'SELECT e1.name, e1.salary, e1.dept_id FROM employees e1 WHERE e1.salary > (SELECT AVG(e2.salary) FROM employees e2 WHERE e2.dept_id = e1.dept_id);\n' },
                testCases: [{ input: '', expected: 'avg' }],
                verifyKeyword: (code) => code.includes('avg') && code.includes('where')
              },
              {
                id: 'sql-adv-sub-06', title: 'Subquery in SELECT',
                desc: 'Write a query that shows each employee and the percentage of total salary they earn.',
                inputExample: 'Table: employees', outputExample: 'Salary percentage',
                constraints: ['Use subquery in SELECT clause'],
                templates: { sql: 'SELECT name, salary, ROUND(salary * 100.0 / (SELECT SUM(salary) FROM employees), 2) AS pct FROM employees;\n' },
                testCases: [{ input: '', expected: 'select' }],
                verifyKeyword: (code) => code.includes('select') && code.includes('sum')
              },
              {
                id: 'sql-adv-sub-07', title: 'Subquery in FROM',
                desc: 'Write a query that uses a subquery as a derived table in the FROM clause.',
                inputExample: 'Table: employees', outputExample: 'Dept averages as derived table',
                constraints: ['Use subquery in FROM clause'],
                templates: { sql: 'SELECT d.dept_id, d.avg_sal FROM (SELECT dept_id, AVG(salary) AS avg_sal FROM employees GROUP BY dept_id) d WHERE d.avg_sal > 50000;\n' },
                testCases: [{ input: '', expected: 'from' }],
                verifyKeyword: (code) => code.includes('from (select')
              },
              {
                id: 'sql-adv-sub-08', title: 'Nested Subqueries',
                desc: 'Write a query to find the highest paid employee in the department with the most employees.',
                inputExample: 'Table: employees', outputExample: 'Top paid in largest dept',
                constraints: ['Use nested subqueries'],
                templates: { sql: 'SELECT * FROM employees WHERE dept_id = (SELECT dept_id FROM employees GROUP BY dept_id ORDER BY COUNT(*) DESC LIMIT 1) ORDER BY salary DESC LIMIT 1;\n' },
                testCases: [{ input: '', expected: 'select' }],
                verifyKeyword: (code) => code.includes('limit') && code.includes('select')
              },
              {
                id: 'sql-adv-sub-09', title: 'ANY/ALL Operator',
                desc: 'Write a query to find employees earning more than ALL employees in department 2.',
                inputExample: 'Table: employees', outputExample: 'Employees > all of dept 2',
                constraints: ['Use > ALL (subquery)'],
                templates: { sql: 'SELECT * FROM employees WHERE salary > ALL (SELECT salary FROM employees WHERE dept_id = 2);\n' },
                testCases: [{ input: '', expected: 'all' }],
                verifyKeyword: (code) => code.includes('> all')
              },
              {
                id: 'sql-adv-sub-10', title: 'WITH (CTE)',
                desc: 'Write a query using a Common Table Expression (WITH clause) to find dept averages.',
                inputExample: 'Table: employees', outputExample: 'Dept averages using CTE',
                constraints: ['Use WITH'],
                templates: { sql: 'WITH dept_avg AS (\n  SELECT dept_id, AVG(salary) AS avg_sal FROM employees GROUP BY dept_id\n)\nSELECT * FROM dept_avg WHERE avg_sal > 50000;\n' },
                testCases: [{ input: '', expected: 'with' }],
                verifyKeyword: (code) => code.includes('with') && code.includes('as (select')
              }
            ]
          }
        ]
      },
      {
        id: 'sql-set-operators',
        title: 'Set Operators',
        order: 2,
        modules: [
          {
            id: 'sql-mod-sql-set-operators',
            title: 'Set Operations',
            order: 1,
            questions: [
              {
                id: 'sql-adv-set-01', title: 'UNION All Cities',
                desc: 'Write a query to get all unique cities from customers and suppliers using UNION.',
                inputExample: 'Tables: customers(city), suppliers(city)', outputExample: 'Unique cities',
                constraints: ['Use UNION'],
                templates: { sql: 'SELECT city FROM customers UNION SELECT city FROM suppliers;\n' },
                testCases: [{ input: '', expected: 'union' }],
                verifyKeyword: (code) => code.includes('union') && !code.includes('all')
              },
              {
                id: 'sql-adv-set-02', title: 'UNION ALL',
                desc: 'Write a query to get all cities from customers and suppliers, including duplicates.',
                inputExample: 'Tables: customers(city), suppliers(city)', outputExample: 'All cities with dupes',
                constraints: ['Use UNION ALL'],
                templates: { sql: 'SELECT city FROM customers UNION ALL SELECT city FROM suppliers;\n' },
                testCases: [{ input: '', expected: 'union all' }],
                verifyKeyword: (code) => code.includes('union all')
              },
              {
                id: 'sql-adv-set-03', title: 'INTERSECT',
                desc: 'Write a query to find cities that have both a customer and a supplier.',
                inputExample: 'Tables: customers(city), suppliers(city)', outputExample: 'Common cities',
                constraints: ['Use INTERSECT'],
                templates: { sql: 'SELECT city FROM customers INTERSECT SELECT city FROM suppliers;\n' },
                testCases: [{ input: '', expected: 'intersect' }],
                verifyKeyword: (code) => code.includes('intersect')
              },
              {
                id: 'sql-adv-set-04', title: 'EXCEPT',
                desc: 'Write a query to find cities that have customers but no suppliers.',
                inputExample: 'Tables: customers(city), suppliers(city)', outputExample: 'Customer-only cities',
                constraints: ['Use EXCEPT'],
                templates: { sql: 'SELECT city FROM customers EXCEPT SELECT city FROM suppliers;\n' },
                testCases: [{ input: '', expected: 'except' }],
                verifyKeyword: (code) => code.includes('except')
              },
              {
                id: 'sql-adv-set-05', title: 'UNION with WHERE',
                desc: 'Write a query to find cities from customers in the US and suppliers in Europe using UNION with WHERE.',
                inputExample: 'Tables: customers(city, country), suppliers(city, region)', outputExample: 'Filtered cities',
                constraints: ['Apply WHERE to each SELECT in UNION'],
                templates: { sql: 'SELECT city FROM customers WHERE country = \'USA\' UNION SELECT city FROM suppliers WHERE region = \'Europe\';\n' },
                testCases: [{ input: '', expected: 'union' }],
                verifyKeyword: (code) => code.includes('union') && code.includes('where')
              },
              {
                id: 'sql-adv-set-06', title: 'UNION with ORDER BY',
                desc: 'Write a query to combine customer and supplier cities sorted alphabetically.',
                inputExample: 'Tables: customers(city), suppliers(city)', outputExample: 'Sorted union',
                constraints: ['ORDER BY applies to final result'],
                templates: { sql: 'SELECT city FROM customers UNION SELECT city FROM suppliers ORDER BY city;\n' },
                testCases: [{ input: '', expected: 'order by' }],
                verifyKeyword: (code) => code.includes('union') && code.includes('order by')
              },
              {
                id: 'sql-adv-set-07', title: 'Multiple Set Operations',
                desc: 'Write a query using UNION and INTERSECT together: find common cities then add headquarter cities.',
                inputExample: 'Tables: customers, suppliers, offices', outputExample: 'Combined cities',
                constraints: ['Chain set operations'],
                templates: { sql: 'SELECT city FROM customers INTERSECT SELECT city FROM suppliers UNION SELECT city FROM offices;\n' },
                testCases: [{ input: '', expected: 'intersect' }],
                verifyKeyword: (code) => code.includes('intersect') && code.includes('union')
              },
              {
                id: 'sql-adv-set-08', title: 'EXCEPT with Subquery',
                desc: 'Write a query to find products that have never been ordered using EXCEPT or NOT IN.',
                inputExample: 'Tables: products, order_items', outputExample: 'Unordered products',
                constraints: ['Use subquery with set operation'],
                templates: { sql: 'SELECT id FROM products EXCEPT SELECT product_id FROM order_items;\n' },
                testCases: [{ input: '', expected: 'except' }],
                verifyKeyword: (code) => code.includes('except')
              },
              {
                id: 'sql-adv-set-09', title: 'UNION with Aggregation',
                desc: 'Write a query to get total sales per year for two regions using UNION then SUM.',
                inputExample: 'Tables: sales_us, sales_eu', outputExample: 'Total per year',
                constraints: ['Combine UNION with aggregation'],
                templates: { sql: 'SELECT year, SUM(amount) FROM (SELECT year, amount FROM sales_us UNION ALL SELECT year, amount FROM sales_eu) GROUP BY year;\n' },
                testCases: [{ input: '', expected: 'union' }],
                verifyKeyword: (code) => code.includes('union') && code.includes('group by')
              },
              {
                id: 'sql-adv-set-10', title: 'Column Count Mismatch',
                desc: 'Write a query that pads with NULLs to make column counts match when using UNION.',
                inputExample: 'Tables: employees (5 cols), departments (3 cols)', outputExample: 'Union with padding',
                constraints: ['Add NULL columns to match count'],
                templates: { sql: 'SELECT id, name, NULL AS extra1, NULL AS extra2, NULL AS extra3 FROM departments UNION SELECT * FROM employees;\n' },
                testCases: [{ input: '', expected: 'null as' }],
                verifyKeyword: (code) => code.includes('null as') || code.includes('null ')
              }
            ]
          }
        ]
      }
    ]
  }
];

export default SQL_CONCEPTS;
