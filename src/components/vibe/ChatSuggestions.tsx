import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { colors, spacing, radius, typography } from '@/theme';
import { ChatSuggestion } from '@/types/vibe';

interface ChatSuggestionsProps {
  suggestions: ChatSuggestion[];
  onSelect: (text: string) => void;
}

export function ChatSuggestions({ suggestions, onSelect }: ChatSuggestionsProps) {
  return (
    <View style={styles.container}>
      <Text style={[typography.label, styles.label]}>開場話題建議</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {suggestions.map((s) => (
          <TouchableOpacity
            key={s.id}
            onPress={() => onSelect(s.text)}
            activeOpacity={0.7}
            style={styles.chip}
          >
            <Text style={styles.chipText}>{s.text}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
  },
  label: {
    color: colors.text.tertiary,
  },
  scroll: {
    gap: spacing.sm,
    paddingRight: spacing.md,
  },
  chip: {
    backgroundColor: colors.bg.tertiary,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border.default,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    maxWidth: 220,
  },
  chipText: {
    color: colors.text.secondary,
    fontSize: 13,
    fontWeight: '500',
  },
});
