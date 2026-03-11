export type AppEnv = {
  nodeEnv: string;
  port: number;
  jwtSecret: string;
  jwtExpiresIn: string;
  corsOrigins: string[];
  erpBaseUrl: string;
  erpApiKey: string;
  erpApiSecret: string;
  swaggerEnabled: boolean;
  rateLimitTtl: number;
  rateLimitLimit: number;
  uploadMaxMb: number;
};

export function loadEnv(): AppEnv {
  const jwtSecret = process.env.JWT_SECRET?.trim() ?? '';
  if (!jwtSecret || jwtSecret.length < 32 || jwtSecret.includes('change') || jwtSecret.includes('default')) {
    throw new Error('JWT_SECRET wajib kuat (>=32 karakter) dan tidak boleh default');
  }

  const erpApiKey = process.env.ERP_API_KEY?.trim() ?? '';
  const erpApiSecret = process.env.ERP_API_SECRET?.trim() ?? '';
  if (!erpApiKey || !erpApiSecret) {
    throw new Error('ERP_API_KEY dan ERP_API_SECRET wajib diisi');
  }

  return {
    nodeEnv: process.env.NODE_ENV ?? 'development',
    port: Number(process.env.PORT ?? 8000),
    jwtSecret,
    jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '1d',
    corsOrigins: (process.env.CORS_ORIGINS ?? 'http://localhost:4173').split(',').map((v) => v.trim()),
    erpBaseUrl: (process.env.ERP_BASE_URL ?? 'http://erpnext-nginx').replace(/\/$/, ''),
    erpApiKey,
    erpApiSecret,
    swaggerEnabled: (process.env.SWAGGER_ENABLED ?? 'false') === 'true',
    rateLimitTtl: Number(process.env.RATE_LIMIT_TTL ?? 60),
    rateLimitLimit: Number(process.env.RATE_LIMIT_LIMIT ?? 60),
    uploadMaxMb: Number(process.env.UPLOAD_MAX_MB ?? 5)
  };
}
