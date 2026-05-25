import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Modal, ScrollView } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/ui/Button';
import { VibeCard } from '@/components/vibe/VibeCard';
import { ChatSuggestions } from '@/components/vibe/ChatSuggestions';
import { ScreenHeader } from '@/components/layout/ScreenHeader';
import { useVibe } from '@/hooks/useVibe';
import { useAuth } from '@/hooks/useAuth';
import { vibeService } from '@/services/vibeService';
import { colors, spacing, radius, typography } from '@/theme';

export default function ScanScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const { scanToken, recentScanned, clearScanned } = useVibe();
  const { user } = useAuth();

  const handleBarCodeScanned = async ({ data }: { data: string }) => {
    if (scanned) return;
    setScanned(true);
    const profile = await scanToken(data);
    if (profile) setShowResult(true);
    else setTimeout(() => setScanned(false), 2000);
  };

  const handleClose = () => {
    setShowResult(false);
    setScanned(false);
    clearScanned();
  };

  if (!permission) return <View style={styles.container} />;

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.container}>
        <ScreenHeader title="掃描 Vibe" />
        <View style={styles.permissionBox}>
          <Text style={styles.permIcon}>📷</Text>
          <Text style={[typography.h3, styles.center]}>需要相機權限</Text>
          <Text style={[typography.body, styles.center]}>請允許 VibeLink 使用相機來掃描 QR 碼</Text>
          <Button label="允許相機" onPress={requestPermission} style={styles.permBtn} />
        </View>
      </SafeAreaView>
    );
  }

  const suggestions = recentScanned
    ? vibeService.generateChatSuggestions(recentScanned.mutualInterests ?? [])
    : [];

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.overlay}>
        <ScreenHeader title="掃描 Vibe" subtitle="對準對方的 QR 碼" />
      </SafeAreaView>

      <CameraView
        style={StyleSheet.absoluteFill}
        facing="back"
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
      />

      {/* Scan frame */}
      <View style={styles.scanFrame}>
        <View style={[styles.corner, styles.tl]} />
        <View style={[styles.corner, styles.tr]} />
        <View style={[styles.corner, styles.bl]} />
        <View style={[styles.corner, styles.br]} />
        {scanned && <Text style={styles.scanning}>掃描中...</Text>}
      </View>

      {/* Result modal */}
      <Modal visible={showResult} animationType="slide" transparent>
        <View style={styles.modalBg}>
          <View style={styles.modalSheet}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={[typography.h3, styles.modalTitle]}>✦ Vibe 連結成功！</Text>
              {recentScanned && <VibeCard profile={recentScanned} showMutual />}
              {suggestions.length > 0 && (
                <View style={styles.suggestionsBox}>
                  <ChatSuggestions suggestions={suggestions} onSelect={() => {}} />
                </View>
              )}
              <Button label="關閉" onPress={handleClose} variant="secondary" style={styles.closeBtn} />
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const FRAME = 220;
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg.primary },
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 },
  permissionBox: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.lg, paddingHorizontal: spacing.xl },
  permIcon: { fontSize: 48 },
  center: { textAlign: 'center' },
  permBtn: { width: '100%' },
  scanFrame: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -FRAME / 2,
    marginLeft: -FRAME / 2,
    width: FRAME,
    height: FRAME,
    alignItems: 'center',
    justifyContent: 'center',
  },
  corner: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderColor: colors.brand.primary,
    borderWidth: 3,
  },
  tl: { top: 0, left: 0, borderRightWidth: 0, borderBottomWidth: 0 },
  tr: { top: 0, right: 0, borderLeftWidth: 0, borderBottomWidth: 0 },
  bl: { bottom: 0, left: 0, borderRightWidth: 0, borderTopWidth: 0 },
  br: { bottom: 0, right: 0, borderLeftWidth: 0, borderTopWidth: 0 },
  scanning: { color: colors.brand.accent, fontSize: 13, fontWeight: '600' },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
  modalSheet: {
    backgroundColor: colors.bg.secondary,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    padding: spacing.xl,
    maxHeight: '85%',
    gap: spacing.lg,
  },
  modalTitle: { textAlign: 'center', marginBottom: spacing.md },
  suggestionsBox: { marginTop: spacing.md },
  closeBtn: { marginTop: spacing.lg },
});
