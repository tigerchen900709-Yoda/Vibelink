import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SettingsState {
  theme: 'dark' | 'light';
  notifications: boolean;
  qrExpiry: '1h' | '24h' | '7d';
  oneTimeQR: boolean;
  showInterests: boolean;
  showBio: boolean;
}

const initialState: SettingsState = {
  theme: 'dark',
  notifications: true,
  qrExpiry: '24h',
  oneTimeQR: false,
  showInterests: true,
  showBio: true,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setTheme(state, action: PayloadAction<'dark' | 'light'>) {
      state.theme = action.payload;
    },
    toggleNotifications(state) {
      state.notifications = !state.notifications;
    },
    setQrExpiry(state, action: PayloadAction<'1h' | '24h' | '7d'>) {
      state.qrExpiry = action.payload;
    },
    toggleOneTimeQR(state) {
      state.oneTimeQR = !state.oneTimeQR;
    },
    toggleShowInterests(state) {
      state.showInterests = !state.showInterests;
    },
    toggleShowBio(state) {
      state.showBio = !state.showBio;
    },
  },
});

export const {
  setTheme,
  toggleNotifications,
  setQrExpiry,
  toggleOneTimeQR,
  toggleShowInterests,
  toggleShowBio,
} = settingsSlice.actions;
export default settingsSlice.reducer;
