import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Tag } from '@/components/ui/Badge';
import { spacing } from '@/theme';

interface InterestTagsProps {
  interests: string[];
  selected?: string[];
  onToggle?: (interest: string) => void;
  readonly?: boolean;
  max?: number;
}

export function InterestTags({ interests, selected = [], onToggle, readonly, max }: InterestTagsProps) {
  const displayed = max ? interests.slice(0, max) : interests;

  return (
    <View style={styles.container}>
      {displayed.map((interest) => (
        <Tag
          key={interest}
          label={interest}
          selected={selected.includes(interest)}
          onPress={readonly ? undefined : () => onToggle?.(interest)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
});
