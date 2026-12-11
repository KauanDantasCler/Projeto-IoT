import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { SafeContainer } from '@/components/layout/SafeContainer';
import { registerSchema, validateForm } from '@/validation/authSchemas';

export default function RegisterScreen(): React.JSX.Element {
  const router = useRouter();
  const { signUp } = useAuth();
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;

  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleRegister = async (): Promise<void> => {
    setGeneralError(null);
    setSuccessMessage(null);
    setErrors({});

    const validation = validateForm(registerSchema, {
      name: name.trim(),
      email: email.trim(),
      password,
      confirmPassword,
    });

    if (!validation.success && validation.errors) {
      setErrors(validation.errors);
      return;
    }

    try {
      setIsSubmitting(true);
      await signUp(name.trim(), email.trim(), password);
      setSuccessMessage('Conta criada com sucesso.');
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : 'Não foi possível concluir o cadastro. Verifique os dados e tente novamente.';
      setGeneralError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeContainer>
      <View style={[styles.container, isTablet && styles.tabletContainer]}>
        <View style={styles.header}>
          <Text style={styles.title}>Criar conta</Text>
          <Text style={styles.subtitle}>
            Preencha os campos abaixo para começar
          </Text>
        </View>

        {generalError ? (
          <View style={styles.alertBox} accessibilityRole="alert">
            <Text style={styles.alertText}>{generalError}</Text>
          </View>
        ) : null}

        {successMessage ? (
          <View style={styles.successBox} accessibilityRole="alert">
            <Text style={styles.successText}>{successMessage}</Text>
            <Button
              title="Ir para o Login"
              variant="primary"
              onPress={() => router.replace('/(auth)/login')}
              style={styles.successButton}
            />
          </View>
        ) : (
          <View style={styles.form}>
            <Input
              label="Nome completo"
              placeholder="Digite seu nome completo"
              value={name}
              onChangeText={(text) => {
                setName(text);
                if (errors.name) {
                  setErrors((prev) => ({ ...prev, name: '' }));
                }
              }}
              error={errors.name}
              autoCapitalize="words"
              editable={!isSubmitting}
            />

            <Input
              label="E-mail"
              placeholder="seu.email@exemplo.com"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (errors.email) {
                  setErrors((prev) => ({ ...prev, email: '' }));
                }
              }}
              error={errors.email}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              editable={!isSubmitting}
            />

            <Input
              label="Senha"
              placeholder="Mínimo 6 caracteres"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                if (errors.password) {
                  setErrors((prev) => ({ ...prev, password: '' }));
                }
              }}
              error={errors.password}
              secureTextEntry
              showTogglePassword
              autoCapitalize="none"
              editable={!isSubmitting}
            />

            <Input
              label="Confirmar senha"
              placeholder="Repita sua senha"
              value={confirmPassword}
              onChangeText={(text) => {
                setConfirmPassword(text);
                if (errors.confirmPassword) {
                  setErrors((prev) => ({ ...prev, confirmPassword: '' }));
                }
              }}
              error={errors.confirmPassword}
              secureTextEntry
              showTogglePassword
              autoCapitalize="none"
              editable={!isSubmitting}
            />

            <Button
              title="Cadastrar"
              onPress={handleRegister}
              isLoading={isSubmitting}
              variant="primary"
              style={styles.submitButton}
            />
          </View>
        )}

        <View style={styles.footer}>
          <Text style={styles.footerText}>Já tem uma conta?</Text>
          <TouchableOpacity
            onPress={() => router.push('/(auth)/login')}
            activeOpacity={0.7}
            disabled={isSubmitting}
          >
            <Text style={styles.loginLink}>Entrar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
    paddingVertical: 24,
    paddingHorizontal: 8,
  },
  tabletContainer: {
    maxWidth: 460,
    paddingVertical: 40,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0F172A',
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#64748B',
    lineHeight: 20,
  },
  alertBox: {
    backgroundColor: '#FEF2F2',
    borderColor: '#F87171',
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 18,
  },
  alertText: {
    fontSize: 13,
    color: '#B91C1C',
    fontWeight: '500',
    lineHeight: 18,
  },
  successBox: {
    backgroundColor: '#F0FDF4',
    borderColor: '#86EFAC',
    borderWidth: 1,
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
  },
  successText: {
    fontSize: 14,
    color: '#166534',
    textAlign: 'center',
    fontWeight: '500',
    lineHeight: 20,
    marginBottom: 16,
  },
  successButton: {
    width: '100%',
    backgroundColor: '#0D6EFD',
    borderRadius: 12,
  },
  form: {
    width: '100%',
  },
  submitButton: {
    marginTop: 8,
    marginBottom: 16,
    backgroundColor: '#0D6EFD',
    borderRadius: 12,
    minHeight: 50,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    gap: 6,
  },
  footerText: {
    fontSize: 14,
    color: '#64748B',
  },
  loginLink: {
    fontSize: 14,
    color: '#0D6EFD',
    fontWeight: '600',
  },
});
