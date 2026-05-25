import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeContainer } from '@/components/layout/SafeContainer';
import { ScreenHeader } from '@/components/layout/ScreenHeader';
import { Avatar } from '@/components/ui/Avatar';
import { VibeScore } from '@/components/ui/Badge';
import { useAuth } from '@/hooks/useAuth';
import { colors, spacing, typography, radius } from '@/theme';

const MOCK_FEED = [
  { id: '1', name: '陳小明', username: 'ming88', score: 92, interests: ['音樂', '攝影'], time: '10 分鐘前' },
  { id: '2', name: 'Sarah Lin', username: 'sarahlin', score: 78, interests: ['旅行', '美食'], time: '1 小時前' },
  { id: '3', name: '王大偉', username: 'david_w', score: 65, interests: ['科技', '遊戲'], time: '3 小時前' },
];

export default function HomeScreen() {
  const { user } = useAuth();

  return (
    <SafeContainer>
      <ScreenHeader
        title={`嗨，${user?.displayName?.split(' ')[0] ?? 'Viber'} 👋`}
        subtitle="你的最新連結"
        right={<Avatar uri={user?.avatar} name={user?.displayName} size={36} />}
      />

      <View style={styles.stats}>
        <View style={styles.statCard}>
          <Text style={styles.statNum}>0</Text>
          <Text style={styles.statLabel}>連結數</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.statCard}>
          <VibeScore score={user?.vibeScore ?? 0} size="lg" />
          <Text style={styles.statLabel}>Vibe 評分</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.statCard}>
          <Text style={styles.statNum}>0</Text>
          <Text style={styles.statLabel}>共同興趣</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[typography.label, styles.sectionLabel]}>最近連結</Text>
        <FlatList
          data={MOCK_FEED}
          keyExtractor={i => i.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <View style={styles.feedItem}>
              <Avatar name={item.name} size={44} />
              <View style={styles.feedInfo}>
                <Text style={typography.bodyBold}>{item.name}</Text>
                <Text style={typography.caption}>@{item.username} · {item.time}</Text>
                <View style={styles.feedTags}>
                  {item.interests.map(t => (
                    <View key={t} style={styles.tag}>
                      <Text style={styles.tagText}>{t}</Text>
                    </View>
                  ))}
                </View>
              </View>
              <VibeScore score={item.score} size="sm" />
            </View>
          )}
          ItemSeparatorComponent={() => <View style={styles.sep} />}
          ListEmptyComponent={
            <Text style={[typography.body, styles.empty]}>還沒有連結，去掃描別人的 Vibe 吧！</Text>
          }
        />
      </View>
    </SafeContainer>
  );
}

const styles = StyleSheet.create({
  stats: {
    flexDirection: 'row',
    marginHorizontal: spacing.lg,
    backgroundColor: colors.bg.card,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border.subtle,
  },
  statCard: { flex: 1, alignItems: 'center', gap: 4 },
  statNum: { fontSize: 22, fontWeight: '700', color: colors.text.primary },
  statLabel: { ...typography.caption },
  divider: { width: 1, backgroundColor: colors.border.subtle },
  section: { paddingHorizontal: spacing.lg, gap: spacing.md },
  sectionLabel: { color: colors.text.tertiary },
  feedItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  feedInfo: { flex: 1, gap: 2 },
  feedTags: { flexDirection: 'row', gap: spacing.xs, marginTop: 4 },
  tag: {
    backgroundColor: colors.brand.primary + '20',
    borderRadius: radius.full,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  tagText: { fontSize: 11, color: colors.brand.primary, fontWeight: '500' },
  sep: { height: 1, backgroundColor: colors.border.subtle, marginVertical: spacing.sm },
  empty: { textAlign: 'center', paddingVertical: spacing.xl },
});
