import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, radius } from '@/theme';
import { VibeToken } from '@/types/vibe';

interface VibeQRCodeProps {
  token: VibeToken | null;
  loading?: boolean;
  size?: number;
}

export function VibeQRCode({ token, loading, size = 200 }: VibeQRCodeProps) {
  const expiresIn = token
    ? Math.max(0, Math.floor((new Date(token.expiresAt).getTime() - Date.now()) / 1000 / 60))
    : 0;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.brand.primary + '30', colors.brand.secondary + '20']}
        style={styles.gradient}
      >
        {loading ? (
          <ActivityIndicator color={colors.brand.primary} size="large" />
        ) : token ? (
          <>
            <View style={styles.qrWrapper}>
              <QRCode
                value={token.token}
                size={size}
                color={colors.text.primary}
                backgroundColor="transparent"
              />
            </View>
            <View style={styles.footer}>
              <Text style={styles.expiryLabel}>
                {expiresIn > 60
                  ? `${Math.floor(expiresIn / 60)}h 後過期`
                  : `${expiresIn} 分鐘後過期`}
              </Text>
              {token.isOneTime && (
                <Text style={styles.oneTimeLabel}>一次性 QR</Text>
              )}
            </View>
          </>
        ) : (
          <Text style={styles.placeholder}>點擊生成你的 Vibe QR</Text>
        )}
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  gradient: {
    borderRadius: radius.xl,
    padding: spacing.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border.brand,
    minWidth: 260,
    minHeight: 280,
    justifyContent: 'center',
  },
  qrWrapper: {
    backgroundColor: colors.white,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  footer: {
    marginTop: spacing.md,
    alignItems: 'center',
    gap: 4,
  },
  expiryLabel: {
    fontSize: 12,
    color: colors.text.tertiary,
    fontWeight: '500',
  },
  oneTimeLabel: {
    fontSize: 11,
    color: colors.brand.secondary,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  placeholder: {
    color: colors.text.tertiary,
    fontSize: 14,
    textAlign: 'center',
  },
});
