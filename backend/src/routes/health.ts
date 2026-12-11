import { Router, Request, Response } from 'express';
import { authenticateToken } from '../middleware/auth';

export const healthRouter = Router();

healthRouter.get(['/', '/health'], (_req: Request, res: Response): void => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  });
});

healthRouter.get(
  ['/protected', '/health/protected'],
  authenticateToken,
  (req: Request, res: Response): void => {
    res.status(200).json({
      status: 'ok',
      userId: req.user?.id,
    });
  }
);
