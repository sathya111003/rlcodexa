import { sqlBasicsModule } from './sqlBasics';
import { dataManipulationModule } from './dataManipulation';
import { joinsModule } from './joins';
import { subqueriesModule } from './subqueries';
import { normalizationModule } from './normalization';
import { indexesModule } from './indexes';
import { advancedSqlModule } from './advancedSql';

export const DB_SQL_MODULES = [
  sqlBasicsModule,
  dataManipulationModule,
  joinsModule,
  subqueriesModule,
  normalizationModule,
  indexesModule,
  advancedSqlModule
];
