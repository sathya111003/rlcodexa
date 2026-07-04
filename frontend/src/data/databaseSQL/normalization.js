export const normalizationModule = {
  id: 'normalization',
  title: 'Normalization & Design',
  icon: '📐',
  subModules: [
    {
      id: 'norm-basics',
      title: '1NF, 2NF, 3NF',
      groups: [
        {
          id: 'norm-basics-g1',
          title: 'Module 1',
          questions: [
            { q: '1NF (First Normal Form) requires:', options: ['Atomic (indivisible) column values', 'No transitive dependencies', 'No partial dependencies', 'All keys defined'], answer: 0 },
            { q: '1NF violation example:', options: ['Column storing comma-separated values', 'Duplicate row', 'No primary key', 'Computed column'], answer: 0 },
            { q: 'Repeating groups violate:', options: ['1NF', '2NF', '3NF', 'BCNF'], answer: 0 },
            { q: 'Atomic value means:', options: ['Single indivisible value per cell', 'Numeric value only', 'Short text only', 'Boolean only'], answer: 0 },
            { q: '1NF also requires:', options: ['A primary key and no duplicate rows', 'Foreign keys', 'Indexes', 'Relationships'], answer: 0 },
            { q: 'Order of columns in 1NF:', options: ['Does not matter', 'Must be alphabetical', 'Must match primary key', 'Must be sorted'], answer: 0 },
            { q: 'Multivalued attribute violates:', options: ['1NF', '2NF', '3NF', 'BCNF'], answer: 0 },
            { q: 'Converting to 1NF involves:', options: ['Separating repeating groups into rows', 'Adding more columns', 'Dropping tables', 'Merging tables'], answer: 0 },
            { q: '1NF table in relational model:', options: ['Every column has atomic values', 'Some columns can be sets', 'Rows can be unordered', 'No primary key needed'], answer: 0 },
            { q: 'Does 1NF allow NULL values?', options: ['Yes, NULLs are atomic', 'No NULLs allowed', 'Only in primary key', 'Only in foreign keys'], answer: 0 }
          ]
        },
        {
          id: 'norm-basics-g2',
          title: 'Module 2',
          questions: [
            { q: '2NF (Second Normal Form) requires:', options: ['1NF + no partial dependencies', '1NF + no transitive dependencies', '1NF + all keys defined', '1NF + BCNF'], answer: 0 },
            { q: 'Partial dependency means:', options: ['Non-key column depends on part of composite key', 'Column depends on full key', 'Column depends on no key', 'Column is derived'], answer: 0 },
            { q: '2NF applies only when:', options: ['Table has a composite primary key', 'Table has single-column key', 'Table has no key', 'Table is in 1NF'], answer: 0 },
            { q: 'Removing partial dependency achieves:', options: ['2NF', '3NF', 'BCNF', '1NF'], answer: 0 },
            { q: 'Partial dependency example:', options: ['{OrderID, ProductID} → ProductName depends only on ProductID', 'OrderID → OrderDate', 'ProductID → Price', 'CustomerID → CustomerName'], answer: 0 },
            { q: '2NF violation causes:', options: ['Data redundancy and update anomalies', 'Slow queries', 'Large indexes', 'Data loss'], answer: 0 },
            { q: 'To normalize to 2NF:', options: ['Decompose into multiple tables to remove partial dependencies', 'Add composite keys', 'Merge columns', 'Remove duplicates'], answer: 0 },
            { q: 'A 1NF table with single-column PK is always:', options: ['In 2NF (no partial dependency possible)', 'In 3NF too', 'Not in 2NF', 'In BCNF'], answer: 0 },
            { q: '2NF eliminates:', options: ['Partial functional dependencies', 'Transitive dependencies', 'All dependencies', 'Multivalued dependencies'], answer: 0 },
            { q: '2NF is stronger than:', options: ['1NF', '3NF', 'BCNF', '4NF'], answer: 0 }
          ]
        },
        {
          id: 'norm-basics-g3',
          title: 'Module 3',
          questions: [
            { q: '3NF (Third Normal Form) requires:', options: ['2NF + no transitive dependencies', '2NF + no partial dependencies', '1NF + no dependencies', 'BCNF'], answer: 0 },
            { q: 'Transitive dependency means:', options: ['Non-key column depends on another non-key column', 'Column depends on part of key', 'Column depends on full key', 'Column is independent'], answer: 0 },
            { q: '3NF violation example:', options: ['StudentID → DeptID → DeptName (DeptName depends on DeptID)', 'OrderID → ProductID', 'CustomerID → CustomerName', 'ProductID → Price'], answer: 0 },
            { q: '3NF removes:', options: ['Transitive dependencies', 'Partial dependencies', 'All dependencies', 'Functional dependencies'], answer: 0 },
            { q: 'A table in 3NF is also in:', options: ['2NF and 1NF', 'Only 2NF', 'BCNF', '4NF'], answer: 0 },
            { q: '3NF vs 2NF — 3NF is:', options: ['Stronger (no transitive dependencies)', 'Weaker', 'Same as 2NF', 'Unrelated'], answer: 0 },
            { q: '3NF eliminates update anomalies caused by:', options: ['Transitive dependencies', 'Partial dependencies', 'Repeating groups', 'Duplicate rows'], answer: 0 },
            { q: 'Denormalization for performance:', options: ['Intentionally violates NF for read speed', 'Always bad practice', 'Same as normalization', 'Improves write speed'], answer: 0 },
            { q: '3NF is typically sufficient for:', options: ['Most OLTP applications', 'Data warehouses', 'All applications', 'No applications'], answer: 0 },
            { q: 'Normalization up to 3NF:', options: ['Reduces redundancy and anomalies', 'Always improves performance', 'Always increases performance', 'Simplifies queries'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'norm-keys',
      title: 'Keys & Constraints',
      groups: [
        {
          id: 'norm-keys-g1',
          title: 'Module 1',
          questions: [
            { q: 'Primary key is:', options: ['Uniquely identifies each row, NOT NULL', 'Can be NULL', 'Can be duplicate', 'Optional in a table'], answer: 0 },
            { q: 'A table can have how many primary keys?', options: ['Only one', 'Multiple', 'None required', 'Up to five'], answer: 0 },
            { q: 'Primary key can be:', options: ['Single column or composite (multiple)', 'Only single column', 'Only composite', 'Only text column'], answer: 0 },
            { q: 'Composite primary key consists of:', options: ['Two or more columns acting as key', 'Single column with multiple values', 'Primary key + foreign key', 'Index only'], answer: 0 },
            { q: 'Natural key vs surrogate key — natural key:', options: ['Has business meaning (e.g., SSN)', 'Is auto-generated', 'Is always numeric', 'Has no meaning'], answer: 0 },
            { q: 'Surrogate key is:', options: ['System-generated unique identifier', 'Natural business identifier', 'Composite key', 'Foreign key'], answer: 0 },
            { q: 'AUTO_INCREMENT / IDENTITY / SERIAL creates:', options: ['Auto-incrementing surrogate key', 'Natural key', 'Composite key', 'Index'], answer: 0 },
            { q: 'UUID as primary key:', options: ['Globally unique but larger than integer', 'Sequential and small', 'Always fastest', 'Not supported'], answer: 0 },
            { q: 'Primary key vs UNIQUE — PK is:', options: ['NOT NULL by default', 'Can be NULL', 'Multiple allowed', 'Optional'], answer: 0 },
            { q: 'Candidate key is:', options: ['Column(s) that could be primary key', 'The chosen primary key', 'A foreign key', 'An index'], answer: 0 }
          ]
        },
        {
          id: 'norm-keys-g2',
          title: 'Module 2',
          questions: [
            { q: 'Foreign key references:', options: ['Primary key of another table (or same)', 'Any column in any table', 'Unique constraint only', 'Index only'], answer: 0 },
            { q: 'Foreign key ensures:', options: ['Referential integrity between tables', 'Column uniqueness', 'Fast queries', 'No NULL values'], answer: 0 },
            { q: 'Foreign key can reference:', options: ['Primary key or UNIQUE column', 'Any column', 'Only primary key', 'Only indexed column'], answer: 0 },
            { q: 'Foreign key can be NULL:', options: ['Yes, if optional relationship', 'No, never', 'Only for composite FK', 'Only in MySQL'], answer: 0 },
            { q: 'ON DELETE CASCADE does:', options: ['Deletes child rows when parent is deleted', 'Prevents parent deletion', 'Sets child FK to NULL', 'Does nothing'], answer: 0 },
            { q: 'ON DELETE SET NULL:', options: ['Sets child FK to NULL when parent deleted', 'Deletes child rows', 'Prevents deletion', 'Updates child'], answer: 0 },
            { q: 'ON DELETE RESTRICT:', options: ['Prevents parent deletion if children exist', 'Deletes children too', 'Sets NULL', 'Does nothing'], answer: 0 },
            { q: 'ON UPDATE CASCADE:', options: ['Updates child FK when parent PK changes', 'Deletes children', 'Prevents update', 'Sets NULL'], answer: 0 },
            { q: 'Self-referencing foreign key:', options: ['References the same table', 'References another table', 'Not allowed', 'Requires trigger'], answer: 0 },
            { q: 'Circular foreign key references:', options: ['Possible but require careful DML order', 'Not allowed', 'Always cause errors', 'Automatically resolved'], answer: 0 }
          ]
        },
        {
          id: 'norm-keys-g3',
          title: 'Module 3',
          questions: [
            { q: 'UNIQUE constraint ensures:', options: ['All values in column are distinct', 'Values are NOT NULL', 'Values are indexed', 'Values are sorted'], answer: 0 },
            { q: 'UNIQUE allows:', options: ['One NULL value (in most databases)', 'Multiple NULLs', 'No NULLs', 'NULLs prohibited'], answer: 0 },
            { q: 'UNIQUE vs PRIMARY KEY — UNIQUE can have:', options: ['Multiple per table, one NULL allowed', 'Only one per table', 'No NULLs', 'Auto-increment'], answer: 0 },
            { q: 'CHECK constraint validates:', options: ['Column values against a condition', 'Table name', 'Column name', 'Index name'], answer: 0 },
            { q: 'CHECK constraint example:', options: ['CHECK (age >= 0)', 'CHECK (column NOT NULL)', 'CHECK (table exists)', 'CHECK (index valid)'], answer: 0 },
            { q: 'NOT NULL constraint ensures:', options: ['Column cannot contain NULL values', 'Column is unique', 'Column is indexed', 'Column has default'], answer: 0 },
            { q: 'DEFAULT constraint provides:', options: ['Default value when none specified', 'Unique value', 'Indexed value', 'Computed value'], answer: 0 },
            { q: 'DEFAULT can be:', options: ['Literal value or expression (e.g., CURRENT_DATE)', 'Only literal', 'Only function', 'Only number'], answer: 0 },
            { q: 'Constraints can be added:', options: ['At CREATE TABLE or with ALTER TABLE', 'Only at CREATE TABLE', 'Only with ALTER TABLE', 'Not modifiable'], answer: 0 },
            { q: 'DROP CONSTRAINT uses:', options: ['ALTER TABLE ... DROP CONSTRAINT name', 'DELETE CONSTRAINT', 'REMOVE CONSTRAINT', 'DROP CONSTRAINT'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
