import { PrismaClient } from '@prisma-client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

import { config } from '@src/env.config';

const adapter = new PrismaBetterSqlite3({
  url: config.databaseUrl || 'file:./dev.db',
});
export const prisma = new PrismaClient({ adapter });
