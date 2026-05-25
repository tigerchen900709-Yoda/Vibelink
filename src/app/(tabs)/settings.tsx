import React from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity } from 'react-native';
import { SafeContainer } from '@/components/layout/SafeContainer';
import { ScreenHeader } from '@/components/layout/ScreenHeader';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import {
  toggleNotifications, setQrExpiry,
  toggleOneTimeQR, toggleShowInterests, toggleShowBio,
} from '@/store/settingsSlice';
import { colors, spacing, radius, typography } from '@/theme';

function SettingRow({
  label, sub, value, onToggle,
}: { label: string; sub?: string; value: boolean; onToggle: () => void }) {
  return (
    <View style={styles.row}>
      <View style={styles.rowText}>
        <Text style={typography.bodyBold}>{label}</Text>
        {sub && <Text style={typography.caption}>{sub}</Text>}
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: colors.bg.tertiary, true: colors.brand.primary }}
        thumbColor={colors.white}
      />
    </View>
  );
}

function ExpiryOption({ label, value, current, onSelect }: {
  label: string; value: '1h' | '24h' | '7d'; current: string; onSelect: () => void;
}) {
  const active = current === value;
  return (
    <TouchableOpacity
      onPress={onSelect}
      activeOpacity={0.7}
      style={[styles.expiryOpt, active && styles.expiryOptActive]}
    >
      <Text style={[styles.expiryText, active && styles.expiryTextActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

export default function SettingsScreen() {
  const dispatch = useDispatch();
  const s = useSelector((state: RootState) => state.settings);

  return (
    <SafeContainer scrollable>
      <ScreenHeader title="設定" />
      <View style={styles.content}>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>通知</Text>
          <SettingRow
            label="推送通知"
            sub="新連結和訊息提醒"
            value={s.notifications}
            onToggle={() => dispatch(toggleNotifications())}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>QR 碼設定</Text>
          <SettingRow
            label="一次性 QR"
            sub="掃描後立即失效"
            value={s.oneTimeQR}
            onToggle={() => dispatch(toggleOneTimeQR())}
          />
          <View style={styles.expiryRow}>
            <Text style={typography.bodyBold}>QR 有效期限</Text>
            <View style={styles.expiryOptions}>
              {(['1h', '24h', '7d'] as const).map(v => (
                <ExpiryOption
                  key={v}
                  label={{ '1h': '1 小時', '24h': '24 小時', '7d': '7 天' }[v]}
                  value={v}
                  current={s.qrExpiry}
                  onSelect={() => dispatch(setQrExpiry(v))}
                />
              ))}
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>隱私設定</Text>
          <SettingRow
            label="顯示興趣標籤"
            sub="讓其他人看到你的興趣"
            value={s.showInterests}
            onToggle={() => dispatch(toggleShowInterests())}
          />
          <SettingRow
            label="顯示個人簡介"
            sub="讓其他人看到你的簡介"
            value={s.showBio}
            onToggle={() => dispatch(toggleShowBio())}
          />
        </View>

        <View style={styles.version}>
          <Text style={[typography.caption, { textAlign: 'center' }]}>
            VibeLink v1.0.0 · 用 ✦ 打造
          </Text>
        </View>
      </View>
    </SafeContainer>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: spacing.lg, gap: spacing.lg, paddingBottom: spacing.xl },
  section: {
    backgroundColor: colors.bg.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    overflow: 'hidden',
  },
  sectionTitle: {
    ...typography.label,
    color: colors.text.tertiary,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border.subtle,
  },
  rowText: { flex: 1, gap: 2 },
  expiryRow: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border.subtle,
    gap: spacing.sm,
  },
  expiryOptions: { flexDirection: 'row', gap: spacing.sm },
  expiryOpt: {
    flex: 1,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border.default,
    alignItems: 'center',
    backgroundColor: colors.bg.secondary,
  },
  expiryOptActive: {
    backgroundColor: colors.brand.primary + '25',
    borderColor: colors.brand.primary,
  },
  expiryText: { fontSize: 13, color: colors.text.secondary, fontWeight: '500' },
  expiryTextActive: { color: colors.brand.primary, fontWeight: '600' },
  version: { paddingVertical: spacing.lg },
});
