import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, radius } from '@/theme';

// Badge
interface BadgeProps {
  label: string;
  color?: string;
}
export function Badge({ label, color = colors.brand.primary }: BadgeProps) {
  return (
    <View style={[styles.badge, { backgroundColor: color + '25', borderColor: color + '50' }]}>
      <Text style={[styles.badgeText, { color }]}>{label}</Text>
    </View>
  );
}

// Tag
interface TagProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}
export function Tag({ label, selected, onPress }: TagProps) {
  const { TouchableOpacity } = require('react-native');
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[styles.tag, selected && styles.tagSelected]}
    >
      <Text style={[styles.tagText, selected && styles.tagTextSelected]}>{label}</Text>
    </TouchableOpacity>
  );
}

// VibeScore
interface VibeScoreProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
}
export function VibeScore({ score, size = 'md' }: VibeScoreProps) {
  const fontSize = { sm: 12, md: 16, lg: 22 }[size];
  const pad = { sm: 4, md: 8, lg: 12 }[size];
  const color = score >= 80 ? colors.status.success : score >= 50 ? colors.brand.primary : colors.brand.secondary;

  return (
    <View style={[styles.vibeScore, { paddingHorizontal: pad, paddingVertical: pad / 2, borderColor: color + '50', backgroundColor: color + '15' }]}>
      <Text style={[styles.vibeScoreText, { fontSize, color }]}>✦ {score}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: radius.full,
    borderWidth: 1,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  tag: {
    backgroundColor: colors.bg.tertiary,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border.default,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  tagSelected: {
    backgroundColor: colors.brand.primary + '25',
    borderColor: colors.brand.primary,
  },
  tagText: {
    fontSize: 13,
    color: colors.text.secondary,
    fontWeight: '500',
  },
  tagTextSelected: {
    color: colors.brand.primary,
    fontWeight: '600',
  },
  vibeScore: {
    borderRadius: radius.full,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  vibeScoreText: {
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
