-- ==============================================================================
-- IoT Control - Configuração do Banco de Dados (Supabase PostgreSQL)
-- ==============================================================================
-- Descrição: Este script configura a tabela de perfis de usuário, políticas de
-- segurança em nível de linha (RLS), triggers para automação de criação de perfil
-- e índices para otimização de consultas.
-- ==============================================================================

-- 1. Criar tabela profiles vinculada a auth.users
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Comentários descritivos na tabela e colunas
COMMENT ON TABLE public.profiles IS 'Armazena perfis públicos e dados cadastrais dos usuários do IoT Control.';
COMMENT ON COLUMN public.profiles.id IS 'Chave primária referenciando auth.users(id) com exclusão em cascata.';
COMMENT ON COLUMN public.profiles.name IS 'Nome completo ou de exibição do usuário.';
COMMENT ON COLUMN public.profiles.email IS 'Endereço de e-mail sincronizado com o cadastro de autenticação.';
COMMENT ON COLUMN public.profiles.created_at IS 'Data e hora da criação do perfil do usuário.';

-- 2. Habilitar Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 3. Política: Usuário pode ler apenas seus próprios dados
DROP POLICY IF EXISTS "Usuários podem ver próprio perfil" ON public.profiles;
CREATE POLICY "Usuários podem ver próprio perfil"
  ON public.profiles
  FOR SELECT
  USING (auth.uid() = id);

-- 4. Política: Usuário pode atualizar apenas seus próprios dados
DROP POLICY IF EXISTS "Usuários podem atualizar próprio perfil" ON public.profiles;
CREATE POLICY "Usuários podem atualizar próprio perfil"
  ON public.profiles
  FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- 5. Política: Inserção vinculada ao próprio usuário
DROP POLICY IF EXISTS "Usuários podem inserir próprio perfil" ON public.profiles;
CREATE POLICY "Usuários podem inserir próprio perfil"
  ON public.profiles
  FOR INSERT
  WITH CHECK (auth.uid() = id);

-- 6. Trigger e Função para criar perfil automaticamente no cadastro
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, name, email)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'name', ''),
    COALESCE(NEW.email, '')
  );
  RETURN NEW;
END;
$$;

COMMENT ON FUNCTION public.handle_new_user() IS 'Cria automaticamente um registro em profiles ao cadastrar novo usuário em auth.users.';

-- 7. Trigger que executa após inserção em auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- 8. Índice para otimizar buscas por e-mail
CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles(email);
