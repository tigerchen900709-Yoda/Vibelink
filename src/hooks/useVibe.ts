import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@/store';
import {
  setCurrentToken, setGenerating, setScanning,
  setRecentScanned, setError,
} from '@/store/vibeSlice';
import { vibeService } from '@/services/vibeService';

export function useVibe() {
  const dispatch = useDispatch<AppDispatch>();
  const { currentToken, recentScanned, isGenerating, isScanning, error } = useSelector(
    (state: RootState) => state.vibe
  );
  const user = useSelector((state: RootState) => state.auth.user);
  const settings = useSelector((state: RootState) => state.settings);

  const generateToken = async () => {
    if (!user) return;
    dispatch(setGenerating(true));
    try {
      const token = await vibeService.generateVibeToken(user.id, settings.oneTimeQR);
      dispatch(setCurrentToken(token));
    } catch (err: any) {
      dispatch(setError(err.message));
    }
  };

  const scanToken = async (token: string) => {
    if (!user) return;
    dispatch(setScanning(true));
    try {
      const profile = await vibeService.scanVibeToken(token, user.id);
      dispatch(setRecentScanned(profile));
      return profile;
    } catch (err: any) {
      dispatch(setError(err.message));
      return null;
    }
  };

  const clearScanned = () => dispatch(setRecentScanned(null));

  return {
    currentToken, recentScanned, isGenerating, isScanning, error,
    generateToken, scanToken, clearScanned,
  };
}
