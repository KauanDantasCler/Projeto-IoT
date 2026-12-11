import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useAuth } from '@/hooks/useAuth';
import { SafeContainer } from '@/components/layout/SafeContainer';

export default function DashboardScreen(): React.JSX.Element {
  const router = useRouter();
  const { signOut } = useAuth();
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;

  const [isLoggingOut, setIsLoggingOut] = useState<boolean>(false);

  const handleSignOut = async (): Promise<void> => {
    try {
      setIsLoggingOut(true);
      await signOut();
      router.replace('/(auth)/login');
    } catch {
      router.replace('/(auth)/login');
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <SafeContainer>
      <StatusBar style="dark" />

      <View style={[styles.container, isTablet && styles.tabletContainer]}>
        <View style={styles.topBar}>
          <TouchableOpacity
            onPress={handleSignOut}
            disabled={isLoggingOut}
            activeOpacity={0.7}
            style={styles.logoutButton}
          >
            <Text style={styles.logoutText}>
              {isLoggingOut ? 'Saindo...' : 'Sair'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    paddingVertical: 16,
    paddingHorizontal: 8,
  },
  tabletContainer: {
    maxWidth: 720,
    paddingVertical: 32,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 20,
    marginBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  logoutButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  logoutText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
});
