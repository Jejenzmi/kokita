import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: Number(process.env.PORT ?? 5002),
  databaseUrl: process.env.DATABASE_URL!,
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET ?? 'dev-access',
    refreshSecret: process.env.JWT_REFRESH_SECRET ?? 'dev-refresh',
    accessTtl: process.env.JWT_ACCESS_TTL ?? '1d',
    refreshTtl: process.env.JWT_REFRESH_TTL ?? '7d',
  },
  corsOrigin: (process.env.CORS_ORIGIN ?? 'http://localhost:5174').split(','),
  nodeEnv: process.env.NODE_ENV ?? 'development',
};
