import React from 'react';
import {
  TouchableOpacity, Text, StyleSheet, ActivityIndicator,
  ViewStyle, TextStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, radius } from '@/theme';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export function Button({
  label, onPress, variant = 'primary', size = 'md',
  loading, disabled, style, textStyle,
}: ButtonProps) {
  const sizeStyles = {
    sm: { paddingVertical: spacing.xs, paddingHorizontal: spacing.md, borderRadius: radius.sm },
    md: { paddingVertical: spacing.sm + 4, paddingHorizontal: spacing.lg, borderRadius: radius.md },
    lg: { paddingVertical: spacing.md, paddingHorizontal: spacing.xl, borderRadius: radius.lg },
  }[size];

  const textSizes = { sm: 13, md: 15, lg: 17 }[size];

  if (variant === 'primary') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.8}
        style={[styles.base, sizeStyles, disabled && styles.disabled, style]}
      >
        <LinearGradient
          colors={[colors.brand.primary, colors.brand.secondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.gradient, sizeStyles]}
        >
          {loading
            ? <ActivityIndicator color={colors.white} size="small" />
            : <Text style={[styles.text, { fontSize: textSizes }, textStyle]}>{label}</Text>
          }
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  const variantStyles = {
    secondary: { backgroundColor: colors.bg.tertiary, borderWidth: 1, borderColor: colors.border.default },
    ghost: { backgroundColor: colors.transparent },
    danger: { backgroundColor: colors.status.error + '20', borderWidth: 1, borderColor: colors.status.error },
  }[variant as 'secondary' | 'ghost' | 'danger'];

  const variantTextColors = {
    secondary: colors.text.primary,
    ghost: colors.brand.primary,
    danger: colors.status.error,
  }[variant as 'secondary' | 'ghost' | 'danger'];

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      style={[styles.base, sizeStyles, variantStyles, disabled && styles.disabled, style]}
    >
      {loading
        ? <ActivityIndicator color={variantTextColors} size="small" />
        : <Text style={[styles.text, { fontSize: textSizes, color: variantTextColors }, textStyle]}>{label}</Text>
      }
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  gradient: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  text: {
    fontWeight: '600',
    color: colors.white,
    letterSpacing: 0.2,
  },
  disabled: {
    opacity: 0.5,
  },
});
