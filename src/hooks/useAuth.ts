import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@/store';
import { setUser, setLoading, setError, logout as logoutAction } from '@/store/authSlice';
import { authService } from '@/services/authService';
import { vibeService } from '@/services/vibeService';

export function useAuth() {
  const dispatch = useDispatch<AppDispatch>();
  const { user, isLoading, isAuthenticated, error } = useSelector(
    (state: RootState) => state.auth
  );

  const signIn = async (email: string, password: string) => {
    dispatch(setLoading(true));
    try {
      const data = await authService.signIn(email, password);
      if (data.user) {
        const profile = await vibeService.getMyProfile(data.user.id);
        if (profile) {
          dispatch(setUser({
            ...profile,
            email: data.user.email ?? '',
          }));
        }
      }
    } catch (err: any) {
      dispatch(setError(err.message));
      throw err;
    }
  };

  const signUp = async (email: string, password: string, username: string, displayName: string) => {
    dispatch(setLoading(true));
    try {
      await authService.signUp(email, password, username, displayName);
    } catch (err: any) {
      dispatch(setError(err.message));
      throw err;
    }
  };

  const signOut = async () => {
    await authService.signOut();
    dispatch(logoutAction());
  };

  return { user, isLoading, isAuthenticated, error, signIn, signUp, signOut };
}
