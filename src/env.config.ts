import 'dotenv/config';

export const config = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  databaseUrl: process.env.DATABASE_URL as string,
  jwtSecret: process.env.JWT_SECRET || 'fallback-secret-for-dev',
};

if (!config.databaseUrl) {
  throw new Error('Missing DATABASE_URL in .env file');
}

if (
  config.nodeEnv === 'production' &&
  config.jwtSecret === 'fallback-secret-for-dev'
) {
  throw new Error('JWT_SECRET must be set in production environment');
}
