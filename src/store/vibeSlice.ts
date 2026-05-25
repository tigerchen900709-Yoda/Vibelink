import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { VibeToken, VibeConnection } from '@/types/vibe';
import { UserProfile } from '@/types/user';

interface VibeState {
  currentToken: VibeToken | null;
  connections: VibeConnection[];
  recentScanned: UserProfile | null;
  isGenerating: boolean;
  isScanning: boolean;
  error: string | null;
}

const initialState: VibeState = {
  currentToken: null,
  connections: [],
  recentScanned: null,
  isGenerating: false,
  isScanning: false,
  error: null,
};

const vibeSlice = createSlice({
  name: 'vibe',
  initialState,
  reducers: {
    setCurrentToken(state, action: PayloadAction<VibeToken | null>) {
      state.currentToken = action.payload;
      state.isGenerating = false;
    },
    setGenerating(state, action: PayloadAction<boolean>) {
      state.isGenerating = action.payload;
    },
    setScanning(state, action: PayloadAction<boolean>) {
      state.isScanning = action.payload;
    },
    setRecentScanned(state, action: PayloadAction<UserProfile | null>) {
      state.recentScanned = action.payload;
      state.isScanning = false;
    },
    setConnections(state, action: PayloadAction<VibeConnection[]>) {
      state.connections = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
      state.isGenerating = false;
      state.isScanning = false;
    },
  },
});

export const {
  setCurrentToken,
  setGenerating,
  setScanning,
  setRecentScanned,
  setConnections,
  setError,
} = vibeSlice.actions;
export default vibeSlice.reducer;
