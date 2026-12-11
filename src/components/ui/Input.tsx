import React, { forwardRef, useState } from 'react';
import {
  KeyboardTypeOptions,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { THEME } from '@/constants/theme';

type TextInputRef = React.ComponentRef<typeof TextInput>;
type FocusEvent = Parameters<NonNullable<TextInputProps['onFocus']>>[0];
type BlurEvent = Parameters<NonNullable<TextInputProps['onBlur']>>[0];

export interface InputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  error?: string;
  secureTextEntry?: boolean;
  showTogglePassword?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  editable?: boolean;
  leftIcon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  multiline?: boolean;
}

const InputComponent = forwardRef<TextInputRef, InputProps>(
  (
    {
      label,
      placeholder,
      value,
      onChangeText,
      error,
      secureTextEntry = false,
      showTogglePassword = false,
      keyboardType = 'default',
      autoCapitalize = 'sentences',
      editable = true,
      leftIcon,
      style,
      inputStyle,
      multiline = false,
      onFocus,
      onBlur,
      ...rest
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState<boolean>(false);
    const [isPasswordVisible, setIsPasswordVisible] = useState<boolean>(false);

    const handleFocus = (e: FocusEvent): void => {
      setIsFocused(true);
      if (onFocus) {
        onFocus(e);
      }
    };

    const handleBlur = (e: BlurEvent): void => {
      setIsFocused(false);
      if (onBlur) {
        onBlur(e);
      }
    };

    const togglePasswordVisibility = (): void => {
      setIsPasswordVisible((prev) => !prev);
    };

    const isSecure = secureTextEntry && !isPasswordVisible;

    const getBorderColor = (): string => {
      if (error) {
        return THEME.colors.error;
      }
      if (isFocused) {
        return THEME.colors.primary;
      }
      return THEME.colors.border;
    };

    return (
      <View style={[styles.container, style]}>
        {label ? <Text style={styles.label}>{label}</Text> : null}

        <View
          style={[
            styles.inputWrapper,
            { borderColor: getBorderColor() },
            multiline && styles.multilineWrapper,
            !editable && styles.disabledWrapper,
          ]}
        >
          {leftIcon ? <View style={styles.leftIconContainer}>{leftIcon}</View> : null}

          <TextInput
            ref={ref}
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor={THEME.colors.placeholder}
            secureTextEntry={isSecure}
            keyboardType={keyboardType}
            autoCapitalize={autoCapitalize}
            editable={editable}
            multiline={multiline}
            onFocus={handleFocus}
            onBlur={handleBlur}
            style={[
              styles.input,
              multiline && styles.multilineInput,
              inputStyle,
            ]}
            {...rest}
          />

          {showTogglePassword ? (
            <TouchableOpacity
              onPress={togglePasswordVisibility}
              style={styles.toggleButton}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel={
                isPasswordVisible ? 'Ocultar senha' : 'Exibir senha'
              }
            >
              <Text style={styles.toggleText}>
                {isPasswordVisible ? 'Ocultar' : 'Mostrar'}
              </Text>
            </TouchableOpacity>
          ) : null}
        </View>

        {error ? (
          <Text style={styles.errorText} accessibilityRole="alert">
            {error}
          </Text>
        ) : null}
      </View>
    );
  }
);

InputComponent.displayName = 'Input';

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    minHeight: 52,
  },
  multilineWrapper: {
    minHeight: 100,
    alignItems: 'flex-start',
    paddingVertical: 12,
  },
  disabledWrapper: {
    opacity: 0.6,
    backgroundColor: '#F3F4F6',
  },
  leftIconContainer: {
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#111827',
    paddingVertical: 12,
  },
  multilineInput: {
    textAlignVertical: 'top',
  },
  toggleButton: {
    paddingVertical: 6,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleText: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
  },
  errorText: {
    fontSize: 12,
    color: '#DC2626',
    marginTop: 4,
    marginLeft: 2,
  },
});

export const Input = React.memo(InputComponent);
export default Input;
