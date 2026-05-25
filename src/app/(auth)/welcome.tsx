import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/ui/Button';
import { colors, spacing, typography } from '@/theme';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient colors={['#0A0A0F', '#12091A', '#0A0A0F']} style={styles.bg}>
        {/* Glow effects */}
        <View style={styles.glowTop} />
        <View style={styles.glowBottom} />

        <View style={styles.content}>
          <View style={styles.hero}>
            <Text style={styles.logo}>✦</Text>
            <Text style={styles.brand}>VibeLink</Text>
            <Text style={styles.tagline}>用 QR 碼連結，用共鳴交友</Text>
            <Text style={styles.sub}>
              掃描彼此的 Vibe，發現共同興趣{'\n'}開始真實的連結
            </Text>
          </View>

          <View style={styles.actions}>
            <Button
              label="開始使用"
              onPress={() => router.push('/(auth)/register')}
              size="lg"
              style={styles.btn}
            />
            <Button
              label="已有帳號？登入"
              onPress={() => router.push('/(auth)/login')}
              variant="ghost"
              size="lg"
              style={styles.btn}
            />
          </View>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg.primary },
  bg: { flex: 1 },
  glowTop: {
    position: 'absolute',
    top: -100,
    left: '50%',
    marginLeft: -150,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: colors.brand.primary,
    opacity: 0.12,
  },
  glowBottom: {
    position: 'absolute',
    bottom: -80,
    right: -60,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: colors.brand.secondary,
    opacity: 0.1,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    justifyContent: 'space-between',
    paddingTop: spacing.xxxl,
    paddingBottom: spacing.xl,
  },
  hero: {
    alignItems: 'center',
    gap: spacing.md,
  },
  logo: {
    fontSize: 56,
    color: colors.brand.primary,
  },
  brand: {
    fontSize: 42,
    fontWeight: '800',
    color: colors.text.primary,
    letterSpacing: -1,
  },
  tagline: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.brand.accent,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  sub: {
    ...typography.body,
    textAlign: 'center',
    lineHeight: 24,
  },
  actions: {
    gap: spacing.md,
  },
  btn: {
    width: '100%',
  },
});
