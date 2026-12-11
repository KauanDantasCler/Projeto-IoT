import { Platform } from 'react-native';
import type { Session, User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import type { UserProfile } from '../types/auth';

function getBackendBaseUrl(): string {
  const envUrl = process.env.EXPO_PUBLIC_BACKEND_URL;
  if (envUrl) {
    return envUrl.replace(/\/$/, '');
  }
  if (Platform.OS === 'web') {
    return 'http://localhost:3001';
  }
  return '';
}

function translateAuthError(error: unknown): string {
  if (!error) {
    return 'Ocorreu um erro desconhecido.';
  }

  if (typeof error === 'object' && error !== null && 'message' in error) {
    const rawMessage = String((error as { message: unknown }).message).toLowerCase();

    if (
      rawMessage.includes('invalid login credentials') ||
      rawMessage.includes('invalid credentials')
    ) {
      return 'E-mail ou senha incorretos.';
    }

    if (
      rawMessage.includes('user already registered') ||
      rawMessage.includes('already exists') ||
      rawMessage.includes('já está cadastrado')
    ) {
      return 'Este e-mail já está cadastrado.';
    }

    if (rawMessage.includes('email address') && rawMessage.includes('invalid')) {
      return 'O Supabase recusou este e-mail no cadastro direto. Inicie o backend (porta 3001) ou use outro e-mail.';
    }

    if (rawMessage.includes('email not confirmed')) {
      return 'E-mail pendente de confirmação no Supabase. Desative "Confirm email" em Authentication > Providers > Email.';
    }

    if (
      rawMessage.includes('rate limit') ||
      rawMessage.includes('over_request_rate_limit')
    ) {
      return 'Muitas tentativas em sequência. Aguarde alguns instantes e tente novamente.';
    }

    if (rawMessage.includes('password should be at least')) {
      return 'A senha deve conter no mínimo 6 caracteres.';
    }

    if (rawMessage.includes('network') || rawMessage.includes('fetch')) {
      return 'Erro de conexão com o servidor. Verifique sua internet e tente novamente.';
    }

    return (error as { message: string }).message;
  }

  return 'Ocorreu um erro inesperado no serviço de autenticação.';
}

async function tryBackendRegister(
  name: string,
  email: string,
  password: string
): Promise<boolean> {
  const baseUrl = getBackendBaseUrl();
  if (!baseUrl) {
    return false;
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2500);

    const response = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, password }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (response.ok) {
      return true;
    }

    const payload = (await response.json().catch(() => ({}))) as { error?: string };
    if (response.status === 409 || response.status === 400) {
      throw new Error(payload.error || 'Não foi possível concluir o cadastro.');
    }

    return false;
  } catch (err: unknown) {
    if (
      err instanceof Error &&
      (err.message.includes('cadastrado') ||
        err.message.includes('Não foi possível') ||
        err.message.includes('mínimo') ||
        err.message.includes('válido'))
    ) {
      throw err;
    }
    return false;
  }
}

export const authService = {
  async signIn(email: string, password: string): Promise<{ user: User | null; session: Session | null }> {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      throw new Error(translateAuthError(error));
    }

    return {
      user: data.user,
      session: data.session,
    };
  },

  async signUp(
    name: string,
    email: string,
    password: string
  ): Promise<{ user: User | null; session: Session | null }> {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    const createdByBackend = await tryBackendRegister(trimmedName, trimmedEmail, password);
    if (createdByBackend) {
      const loginResult = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      });

      if (loginResult.error) {
        throw new Error(translateAuthError(loginResult.error));
      }

      return {
        user: loginResult.data.user,
        session: loginResult.data.session,
      };
    }

    const { data, error } = await supabase.auth.signUp({
      email: trimmedEmail,
      password,
      options: {
        data: {
          name: trimmedName,
        },
      },
    });

    if (error) {
      throw new Error(translateAuthError(error));
    }

    if (data.session) {
      return {
        user: data.user,
        session: data.session,
      };
    }

    const signInAttempt = await supabase.auth.signInWithPassword({
      email: trimmedEmail,
      password,
    });

    if (!signInAttempt.error && signInAttempt.data.session) {
      return {
        user: signInAttempt.data.user,
        session: signInAttempt.data.session,
      };
    }

    return {
      user: data.user,
      session: data.session,
    };
  },

  async signOut(): Promise<void> {
    const { error } = await supabase.auth.signOut();
    if (error) {
      throw new Error(translateAuthError(error));
    }
  },

  async getProfile(userId: string): Promise<UserProfile> {
    const { data, error } = await supabase
      .from('profiles')
      .select('id, name, email, created_at')
      .eq('id', userId)
      .single();

    if (error || !data) {
      throw new Error('Não foi possível carregar os dados do perfil do usuário.');
    }

    return {
      id: data.id as string,
      name: data.name as string,
      email: data.email as string,
      created_at: data.created_at as string,
    };
  },

  async getSession(): Promise<Session | null> {
    const { data, error } = await supabase.auth.getSession();
    if (error) {
      throw new Error(translateAuthError(error));
    }
    return data.session;
  },
};
