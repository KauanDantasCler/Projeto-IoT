import React, {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import { authService } from '../services/authService';
import type { AuthContextData, UserProfile } from '../types/auth';

export const AuthContext = createContext<AuthContextData | null>(null);

interface AuthProviderProps {
  children: ReactNode;
}

function buildFallbackProfile(authUser: User): UserProfile {
  const metadataName =
    typeof authUser.user_metadata?.name === 'string'
      ? authUser.user_metadata.name
      : '';

  return {
    id: authUser.id,
    name: metadataName,
    email: authUser.email ?? '',
    created_at: authUser.created_at ?? new Date().toISOString(),
  };
}

async function resolveUserProfile(authUser: User): Promise<UserProfile> {
  try {
    return await authService.getProfile(authUser.id);
  } catch {
    return buildFallbackProfile(authUser);
  }
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const signIn = useCallback(async (email: string, password: string): Promise<void> => {
    const { session: newSession, user: authUser } = await authService.signIn(email, password);
    setSession(newSession);

    const resolvedUser = authUser ?? newSession?.user;
    if (resolvedUser) {
      const profile = await resolveUserProfile(resolvedUser);
      setUser(profile);
    }
  }, []);

  const signUp = useCallback(
    async (name: string, email: string, password: string): Promise<void> => {
      const { user: newUser, session: newSession } = await authService.signUp(name, email, password);

      if (newSession) {
        setSession(newSession);
        const resolvedUser = newUser ?? newSession.user;
        if (resolvedUser) {
          const profile = await resolveUserProfile(resolvedUser);
          setUser(profile);
        }
      }
    },
    []
  );

  const signOut = useCallback(async (): Promise<void> => {
    await authService.signOut();
    setUser(null);
    setSession(null);
  }, []);

  useEffect(() => {
    let isMounted = true;

    const initializeAuth = async () => {
      try {
        const initialSession = await authService.getSession();
        if (initialSession && isMounted) {
          setSession(initialSession);
          const profile = await resolveUserProfile(initialSession.user);
          if (isMounted) {
            setUser(profile);
          }
        }
      } catch {
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void initializeAuth();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (event, currentSession) => {
        if (!isMounted) return;

        if (event === 'SIGNED_IN') {
          setSession(currentSession);
          if (currentSession?.user) {
            const profile = await resolveUserProfile(currentSession.user);
            if (isMounted) {
              setUser(profile);
            }
          }
        } else if (event === 'SIGNED_OUT') {
          setUser(null);
          setSession(null);
        } else if (event === 'TOKEN_REFRESHED') {
          setSession(currentSession);
        }
      }
    );

    return () => {
      isMounted = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  const value = useMemo<AuthContextData>(
    () => ({
      user,
      session,
      isLoading,
      isAuthenticated: Boolean(session && user),
      signIn,
      signUp,
      signOut,
    }),
    [
      user,
      session,
      isLoading,
      signIn,
      signUp,
      signOut,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
