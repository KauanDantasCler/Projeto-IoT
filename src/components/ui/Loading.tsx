import React from 'react';
import {
  ActivityIndicator,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { THEME } from '@/constants/theme';

export interface LoadingProps {
  message?: string;
  style?: StyleProp<ViewStyle>;
}

const LoadingComponent: React.FC<LoadingProps> = ({
  message = 'Carregando...',
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <ActivityIndicator size="large" color={THEME.colors.primary} />
      {message ? <Text style={styles.messageText}>{message}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: THEME.spacing.lg,
  },
  messageText: {
    marginTop: THEME.spacing.md,
    fontSize: THEME.fontSize.md,
    color: THEME.colors.textSecondary,
    fontWeight: THEME.fontWeight.medium,
    textAlign: 'center',
  },
});

export const Loading = React.memo(LoadingComponent);
export default Loading;
