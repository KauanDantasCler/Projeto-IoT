import dotenv from 'dotenv';

dotenv.config();

export interface AppConfig {

  port: number;

  supabaseUrl: string;

  supabaseServiceRoleKey: string;

  supabaseJwtSecret: string;

  corsAllowedOrigins: string[];
}

function validateEnv(): AppConfig {
  const {
    PORT,
    SUPABASE_URL,
    SUPABASE_SERVICE_ROLE_KEY,
    SUPABASE_JWT_SECRET,
    CORS_ALLOWED_ORIGINS,
  } = process.env;

  const missingVars: string[] = [];

  if (!SUPABASE_URL) {
    missingVars.push('SUPABASE_URL');
  }
  if (!SUPABASE_SERVICE_ROLE_KEY) {
    missingVars.push('SUPABASE_SERVICE_ROLE_KEY');
  }
  if (!SUPABASE_JWT_SECRET) {
    missingVars.push('SUPABASE_JWT_SECRET');
  }
  if (!CORS_ALLOWED_ORIGINS) {
    missingVars.push('CORS_ALLOWED_ORIGINS');
  }

  if (missingVars.length > 0) {
    throw new Error(
      `Variáveis de ambiente obrigatórias ausentes: ${missingVars.join(', ')}`
    );
  }

  const port = PORT ? parseInt(PORT, 10) : 3000;
  if (isNaN(port) || port <= 0) {
    throw new Error('A variável de ambiente PORT deve ser um número inteiro positivo.');
  }

  const corsAllowedOrigins = (CORS_ALLOWED_ORIGINS as string)
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);

  if (corsAllowedOrigins.length === 0) {
    throw new Error('A variável CORS_ALLOWED_ORIGINS deve conter pelo menos uma origem válida.');
  }

  return {
    port,
    supabaseUrl: SUPABASE_URL as string,
    supabaseServiceRoleKey: SUPABASE_SERVICE_ROLE_KEY as string,
    supabaseJwtSecret: SUPABASE_JWT_SECRET as string,
    corsAllowedOrigins,
  };
}

export const envConfig: AppConfig = validateEnv();
