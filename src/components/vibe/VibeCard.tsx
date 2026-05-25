import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Avatar } from '@/components/ui/Avatar';
import { VibeScore } from '@/components/ui/Badge';
import { InterestTags } from './InterestTags';
import { colors, spacing, radius, typography } from '@/theme';
import { UserProfile } from '@/types/user';

interface VibeCardProps {
  profile: UserProfile;
  showMutual?: boolean;
}

export function VibeCard({ profile, showMutual }: VibeCardProps) {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.bg.card, colors.bg.secondary]}
        style={styles.card}
      >
        <View style={styles.header}>
          <Avatar uri={profile.avatar} name={profile.displayName} size={64} />
          <View style={styles.info}>
            <Text style={typography.h3}>{profile.displayName}</Text>
            <Text style={[typography.caption, { marginTop: 2 }]}>@{profile.username}</Text>
            <VibeScore score={profile.vibeScore} size="sm" />
          </View>
        </View>

        {profile.bio && (
          <Text style={[typography.body, styles.bio]}>{profile.bio}</Text>
        )}

        {profile.interests.length > 0 && (
          <View style={styles.interests}>
            <InterestTags interests={profile.interests} readonly max={6} />
          </View>
        )}

        {showMutual && profile.mutualInterests && profile.mutualInterests.length > 0 && (
          <View style={styles.mutual}>
            <Text style={styles.mutualLabel}>
              ✦ {profile.mutualInterests.length} 個共同興趣
            </Text>
          </View>
        )}
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: radius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border.brand,
    shadowColor: colors.brand.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 8,
  },
  card: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  info: {
    flex: 1,
    gap: 4,
  },
  bio: {
    lineHeight: 20,
  },
  interests: {
    marginTop: spacing.xs,
  },
  mutual: {
    backgroundColor: colors.brand.primary + '15',
    borderRadius: radius.sm,
    padding: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border.brand,
  },
  mutualLabel: {
    color: colors.brand.primary,
    fontSize: 12,
    fontWeight: '600',
  },
});
