import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert } from 'react-native';
import { SafeContainer } from '@/components/layout/SafeContainer';
import { ScreenHeader } from '@/components/layout/ScreenHeader';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { InterestTags } from '@/components/vibe/InterestTags';
import { VibeScore } from '@/components/ui/Badge';
import { useAuth } from '@/hooks/useAuth';
import { vibeService } from '@/services/vibeService';
import { INTEREST_OPTIONS } from '@/types/vibe';
import { colors, spacing, radius, typography } from '@/theme';

export default function ProfileScreen() {
  const { user, signOut } = useAuth();
  const [editing, setEditing] = useState(false);
  const [displayName, setDisplayName] = useState(user?.displayName ?? '');
  const [bio, setBio] = useState(user?.bio ?? '');
  const [interests, setInterests] = useState<string[]>(user?.interests ?? []);
  const [saving, setSaving] = useState(false);

  const toggleInterest = (i: string) => {
    setInterests(prev =>
      prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i].slice(0, 10)
    );
  };

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    try {
      await vibeService.updateProfile(user.id, { displayName, bio, interests });
      setEditing(false);
      Alert.alert('已儲存');
    } catch (err: any) {
      Alert.alert('儲存失敗', err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeContainer scrollable>
      <ScreenHeader
        title="個人資料"
        right={
          editing ? (
            <Button label="儲存" onPress={handleSave} loading={saving} size="sm" />
          ) : (
            <Button label="編輯" onPress={() => setEditing(true)} variant="ghost" size="sm" />
          )
        }
      />

      <View style={styles.content}>
        {/* Avatar */}
        <View style={styles.avatarSection}>
          <Avatar uri={user?.avatar} name={user?.displayName} size={88} />
          <View style={styles.nameBox}>
            {editing ? (
              <TextInput
                style={styles.nameInput}
                value={displayName}
                onChangeText={setDisplayName}
                placeholder="顯示名稱"
                placeholderTextColor={colors.text.tertiary}
              />
            ) : (
              <Text style={typography.h2}>{user?.displayName}</Text>
            )}
            <Text style={typography.caption}>@{user?.username}</Text>
            <VibeScore score={user?.vibeScore ?? 0} size="md" />
          </View>
        </View>

        {/* Bio */}
        <View style={styles.section}>
          <Text style={[typography.label, styles.sectionLabel]}>個人簡介</Text>
          {editing ? (
            <TextInput
              style={styles.bioInput}
              value={bio}
              onChangeText={setBio}
              placeholder="介紹一下你自己..."
              placeholderTextColor={colors.text.tertiary}
              multiline
              numberOfLines={3}
            />
          ) : (
            <Text style={typography.body}>{user?.bio || '還沒有簡介'}</Text>
          )}
        </View>

        {/* Interests */}
        <View style={styles.section}>
          <Text style={[typography.label, styles.sectionLabel]}>
            興趣標籤 {interests.length}/10
          </Text>
          <InterestTags
            interests={editing ? INTEREST_OPTIONS : interests}
            selected={interests}
            onToggle={editing ? toggleInterest : undefined}
            readonly={!editing}
          />
        </View>

        {/* Sign out */}
        <Button
          label="登出"
          onPress={signOut}
          variant="danger"
          style={styles.signOut}
        />
      </View>
    </SafeContainer>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: spacing.lg, gap: spacing.xl, paddingBottom: spacing.xl },
  avatarSection: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  nameBox: { flex: 1, gap: spacing.xs },
  nameInput: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text.primary,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.brand,
    paddingVertical: 4,
  },
  section: { gap: spacing.sm },
  sectionLabel: { color: colors.text.tertiary },
  bioInput: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border.default,
    padding: spacing.md,
    color: colors.text.primary,
    fontSize: 15,
    textAlignVertical: 'top',
    minHeight: 80,
  },
  signOut: { marginTop: spacing.lg },
});
