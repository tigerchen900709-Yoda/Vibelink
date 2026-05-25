import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { ScreenHeader } from '@/components/layout/ScreenHeader';
import { useAuth } from '@/hooks/useAuth';
import { colors, spacing, radius, typography } from '@/theme';

export default function RegisterScreen() {
  const router = useRouter();
  const { signUp } = useAuth();
  const [form, setForm] = useState({ email: '', password: '', username: '', displayName: '' });
  const [loading, setLoading] = useState(false);

  const update = (key: string, val: string) => setForm(f => ({ ...f, [key]: val }));

  const handleRegister = async () => {
    const { email, password, username, displayName } = form;
    if (!email || !password || !username || !displayName) {
      Alert.alert('請填寫所有欄位');
      return;
    }
    setLoading(true);
    try {
      await signUp(email, password, username, displayName);
      Alert.alert('成功！', '請確認您的電子郵件後登入', [
        { text: '好', onPress: () => router.replace('/(auth)/login') },
      ]);
    } catch (err: any) {
      Alert.alert('註冊失敗', err.message);
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { key: 'displayName', label: '顯示名稱', placeholder: '你的名字' },
    { key: 'username', label: '使用者名稱', placeholder: '@username', autoCapitalize: 'none' as const },
    { key: 'email', label: '電子郵件', placeholder: 'your@email.com', keyboardType: 'email-address' as const, autoCapitalize: 'none' as const },
    { key: 'password', label: '密碼', placeholder: '至少 8 個字元', secureTextEntry: true },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.flex}>
        <ScreenHeader title="建立帳號" showBack />
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.form}>
            {fields.map(f => (
              <View key={f.key} style={styles.field}>
                <Text style={styles.label}>{f.label}</Text>
                <TextInput
                  style={styles.input}
                  value={(form as any)[f.key]}
                  onChangeText={v => update(f.key, v)}
                  placeholder={f.placeholder}
                  placeholderTextColor={colors.text.tertiary}
                  keyboardType={f.keyboardType}
                  autoCapitalize={f.autoCapitalize ?? 'words'}
                  secureTextEntry={f.secureTextEntry}
                  autoCorrect={false}
                />
              </View>
            ))}
          </View>

          <View style={styles.actions}>
            <Button label="建立帳號" onPress={handleRegister} loading={loading} size="lg" style={styles.btn} />
            <Button
              label="已有帳號？登入"
              onPress={() => router.replace('/(auth)/login')}
              variant="ghost"
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg.primary },
  flex: { flex: 1 },
  content: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xl, gap: spacing.xl },
  form: { gap: spacing.md, marginTop: spacing.lg },
  field: { gap: spacing.xs },
  label: { ...typography.label, color: colors.text.secondary },
  input: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border.default,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    color: colors.text.primary,
    fontSize: 15,
  },
  actions: { gap: spacing.sm, alignItems: 'center' },
  btn: { width: '100%' },
});
