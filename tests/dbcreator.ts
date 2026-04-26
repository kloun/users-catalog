import { config } from 'dotenv';
import path from 'path';
import { execSync } from 'child_process';

// 1. Загружаем основной .env
config();

// 2. Переопределяем DATABASE_URL на тестовый файл в папке /tmp (или рядом)
// Использование /tmp гарантирует, что база удалится сама после перезагрузки ОС
const testDbPath = path.join('/tmp', `test-${Math.random().toString(36).substring(7)}.db`);
process.env.DATABASE_URL = `file:${testDbPath}`;

// 3. Синхронизируем схему Prisma с этой временной базой
// Это создаст таблицы перед первым тестом
execSync('npx prisma db push --accept-data-loss', { stdio: 'inherit' });
