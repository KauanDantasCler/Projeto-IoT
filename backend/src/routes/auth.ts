import { Router, Request, Response } from 'express';
import { createClient } from '@supabase/supabase-js';
import { envConfig } from '../config/env';
import { strictLimiter } from '../middleware/rateLimiter';

export const authRouter = Router();

const supabaseAdmin = createClient(
  envConfig.supabaseUrl,
  envConfig.supabaseServiceRoleKey,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  }
);

interface RegisterBody {
  name?: unknown;
  email?: unknown;
  password?: unknown;
}

authRouter.post(
  '/register',
  strictLimiter,
  async (req: Request, res: Response): Promise<void> => {
    const body = (req.body ?? {}) as RegisterBody;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (name.length < 2) {
      res.status(400).json({ error: 'O nome deve ter no mínimo 2 caracteres.' });
      return;
    }

    if (!email || !email.includes('@')) {
      res.status(400).json({ error: 'Insira um e-mail válido.' });
      return;
    }

    if (password.length < 6) {
      res.status(400).json({ error: 'A senha deve conter no mínimo 6 caracteres.' });
      return;
    }

    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: {
        name,
      },
    });

    if (error) {
      const msg = error.message.toLowerCase();
      if (msg.includes('already') || msg.includes('registered') || msg.includes('exists')) {
        res.status(409).json({ error: 'Este e-mail já está cadastrado.' });
        return;
      }

      res.status(400).json({ error: error.message });
      return;
    }

    res.status(201).json({
      user: {
        id: data.user.id,
        email: data.user.email,
      },
    });
  }
);
