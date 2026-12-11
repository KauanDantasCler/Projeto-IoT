import { envConfig } from './config/env';
import express, { Request, Response, NextFunction } from 'express';
import helmet from 'helmet';
import cors, { CorsOptions } from 'cors';
import { generalLimiter } from './middleware/rateLimiter';
import { healthRouter } from './routes/health';
import { authRouter } from './routes/auth';

const app = express();

app.use(helmet());

const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    if (!origin || envConfig.corsAllowedOrigins.includes('*') || envConfig.corsAllowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Origem não permitida pela política de CORS'));
    }
  },
  credentials: true,
};
app.use(cors(corsOptions));

app.use(generalLimiter);

app.use(express.json());

app.use('/api/health', healthRouter);
app.use('/api/auth', authRouter);

app.use((_req: Request, res: Response): void => {
  res.status(404).json({
    error: 'Recurso não encontrado',
  });
});

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction): void => {
  const errorMessage = err instanceof Error ? err.message : 'Erro interno desconhecido';

  if (errorMessage === 'Origem não permitida pela política de CORS') {
    res.status(403).json({ error: errorMessage });
    return;
  }

  console.error('[ERRO_SERVIDOR]', errorMessage);

  res.status(500).json({
    error: 'Ocorreu um erro interno no servidor',
  });
});

app.listen(envConfig.port, () => {
  console.log(`Servidor Backend inicializado com sucesso na porta ${envConfig.port}`);
});

export default app;
