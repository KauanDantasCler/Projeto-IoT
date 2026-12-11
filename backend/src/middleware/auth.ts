import { Request, Response, NextFunction } from 'express';
import jwt, { JwtPayload, TokenExpiredError, JsonWebTokenError } from 'jsonwebtoken';
import { envConfig } from '../config/env';

export interface AuthenticatedUser {
  id: string;
  email?: string;
  role?: string;
  appMetadata?: Record<string, unknown>;
  userMetadata?: Record<string, unknown>;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

export function authenticateToken(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Token de autenticação não fornecido' });
    return;
  }

  const token = authHeader.substring(7).trim();

  if (!token) {
    res.status(401).json({ error: 'Token de autenticação não fornecido' });
    return;
  }

  try {
    const decoded = jwt.verify(token, envConfig.supabaseJwtSecret) as JwtPayload | string;

    if (typeof decoded === 'string' || !decoded.sub) {
      res.status(401).json({ error: 'Token de autenticação inválido' });
      return;
    }

    req.user = {
      id: decoded.sub,
      email: typeof decoded.email === 'string' ? decoded.email : undefined,
      role: typeof decoded.role === 'string' ? decoded.role : undefined,
      appMetadata:
        typeof decoded.app_metadata === 'object' && decoded.app_metadata !== null
          ? (decoded.app_metadata as Record<string, unknown>)
          : undefined,
      userMetadata:
        typeof decoded.user_metadata === 'object' && decoded.user_metadata !== null
          ? (decoded.user_metadata as Record<string, unknown>)
          : undefined,
    };

    next();
  } catch (error: unknown) {
    if (error instanceof TokenExpiredError) {
      res.status(403).json({ error: 'Token de autenticação expirado' });
      return;
    }

    if (error instanceof JsonWebTokenError) {
      res.status(401).json({ error: 'Token de autenticação inválido' });
      return;
    }

    res.status(401).json({ error: 'Falha na autenticação do token' });
  }
}
