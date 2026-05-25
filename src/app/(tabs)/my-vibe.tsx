import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import { SafeContainer } from '@/components/layout/SafeContainer';
import { ScreenHeader } from '@/components/layout/ScreenHeader';
import { VibeQRCode } from '@/components/vibe/VibeQRCode';
import { Button } from '@/components/ui/Button';
import { useVibe } from '@/hooks/useVibe';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { toggleOneTimeQR } from '@/store/settingsSlice';
import { colors, spacing, typography, radius } from '@/theme';

export default function MyVibeScreen() {
  const { currentToken, isGenerating, generateToken } = useVibe();
  const dispatch = useDispatch();
  const { oneTimeQR } = useSelector((s: RootState) => s.settings);

  useEffect(() => {
    if (!currentToken) generateToken();
  }, []);

  return (
    <SafeContainer scrollable>
      <ScreenHeader title="My Vibe" subtitle="分享你的 QR 碼" />

      <View style={styles.content}>
        <VibeQRCode token={currentToken} loading={isGenerating} size={200} />

        <View style={styles.options}>
          <View style={styles.optRow}>
            <View>
              <Text style={typography.bodyBold}>一次性 QR 碼</Text>
              <Text style={typography.caption}>掃描一次後自動失效</Text>
            </View>
            <Switch
              value={oneTimeQR}
              onValueChange={() => dispatch(toggleOneTimeQR())}
              trackColor={{ false: colors.bg.tertiary, true: colors.brand.primary }}
              thumbColor={colors.white}
            />
          </View>
        </View>

        <View style={styles.actions}>
          <Button
            label="重新生成 QR 碼"
            onPress={generateToken}
            loading={isGenerating}
            style={styles.btn}
          />
          <Button
            label="分享我的 Vibe"
            onPress={() => {}}
            variant="secondary"
            style={styles.btn}
          />
        </View>

        <View style={styles.tip}>
          <Text style={styles.tipText}>
            💡 讓對方掃描你的 QR 碼，即可自動比對共同興趣並建立連結
          </Text>
        </View>
      </View>
    </SafeContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.lg,
    gap: spacing.xl,
    alignItems: 'center',
    paddingBottom: spacing.xl,
  },
  options: {
    width: '100%',
    backgroundColor: colors.bg.card,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border.subtle,
  },
  optRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  actions: { width: '100%', gap: spacing.md },
  btn: { width: '100%' },
  tip: {
    backgroundColor: colors.brand.accent + '10',
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.brand.accent + '30',
    width: '100%',
  },
  tipText: {
    color: colors.brand.accent,
    fontSize: 13,
    lineHeight: 18,
  },
});
