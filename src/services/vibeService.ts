import { supabase } from './supabase';
import { encryptionService } from './encryptionService';
import { VibeToken, ChatSuggestion } from '@/types/vibe';
import { UserProfile } from '@/types/user';

export const vibeService = {
  async generateVibeToken(userId: string, isOneTime = false): Promise<VibeToken> {
    let publicKey = await encryptionService.getPublicKey();
    if (!publicKey) {
      const kp = await encryptionService.generateKeyPair();
      publicKey = kp.publicKey;
    }

    const token = Math.random().toString(36).substring(2) + Date.now().toString(36);
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

    const { error } = await supabase.from('vibe_tokens').insert({
      user_id: userId,
      token,
      public_key: publicKey,
      expires_at: expiresAt,
      is_one_time: isOneTime,
    });

    if (error) throw error;

    return { userId, token, expiresAt, isOneTime, publicKey };
  },

  async scanVibeToken(token: string, scannerUserId: string): Promise<UserProfile | null> {
    const { data: tokenData, error: tokenError } = await supabase
      .from('vibe_tokens')
      .select('*')
      .eq('token', token)
      .eq('used', false)
      .gt('expires_at', new Date().toISOString())
      .single();

    if (tokenError || !tokenData) return null;

    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', tokenData.user_id)
      .single();

    if (!profile) return null;

    if (tokenData.is_one_time) {
      await supabase.from('vibe_tokens').update({ used: true }).eq('id', tokenData.id);
    }

    await supabase.from('connections').upsert({
      from_user_id: scannerUserId,
      to_user_id: tokenData.user_id,
      status: 'accepted',
      connected_at: new Date().toISOString(),
    });

    return {
      id: profile.id,
      email: '',
      username: profile.username,
      displayName: profile.display_name,
      avatar: profile.avatar_url ?? undefined,
      bio: profile.bio ?? undefined,
      interests: profile.interests,
      vibeScore: profile.vibe_score,
      createdAt: profile.created_at,
      isPrivate: profile.is_private,
      connectionsCount: 0,
    };
  },

  async getMyProfile(userId: string): Promise<UserProfile | null> {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error || !data) return null;

    return {
      id: data.id,
      email: '',
      username: data.username,
      displayName: data.display_name,
      avatar: data.avatar_url ?? undefined,
      bio: data.bio ?? undefined,
      interests: data.interests,
      vibeScore: data.vibe_score,
      createdAt: data.created_at,
      isPrivate: data.is_private,
      connectionsCount: 0,
    };
  },

  async updateProfile(userId: string, updates: Partial<{
    displayName: string;
    bio: string;
    interests: string[];
    isPrivate: boolean;
  }>) {
    const { error } = await supabase.from('profiles').update({
      display_name: updates.displayName,
      bio: updates.bio,
      interests: updates.interests,
      is_private: updates.isPrivate,
      updated_at: new Date().toISOString(),
    }).eq('id', userId);

    if (error) throw error;
  },

  generateChatSuggestions(sharedInterests: string[]): ChatSuggestion[] {
    const suggestions: ChatSuggestion[] = [
      { id: '1', text: '你好！很高興認識你 👋', category: 'icebreaker' },
      { id: '2', text: '你平時喜歡做什麼？', category: 'question' },
    ];

    sharedInterests.slice(0, 2).forEach((interest, i) => {
      suggestions.push({
        id: `interest_${i}`,
        text: `我也很喜歡${interest}！你最近有什麼推薦嗎？`,
        category: 'interest',
      });
    });

    return suggestions;
  },
};
