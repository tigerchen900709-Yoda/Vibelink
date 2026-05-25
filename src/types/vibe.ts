export interface VibeToken {
  userId: string;
  token: string;
  expiresAt: string;
  isOneTime: boolean;
  publicKey: string;
}

export interface VibeConnection {
  id: string;
  fromUserId: string;
  toUserId: string;
  status: 'pending' | 'accepted' | 'blocked';
  connectedAt: string;
  sharedInterests: string[];
  vibeScore: number;
}

export interface ChatSuggestion {
  id: string;
  text: string;
  category: 'icebreaker' | 'interest' | 'question';
}

export const INTEREST_OPTIONS = [
  '音樂', '電影', '旅行', '美食', '運動', '閱讀',
  '攝影', '遊戲', '藝術', '科技', '瑜伽', '烹飪',
  '健身', '寵物', '時尚', '自然', '咖啡', '植物',
  '動漫', '戶外', '設計', '創業', '冥想', '舞蹈',
];
