import { useSelector, useDispatch } from 'react-redux';
import { useCallback } from 'react';
import { login, register, logout, getMe, clearError } from '../redux/slices/authSlice';

export const useAuth = () => {
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);

  const handleLogin = useCallback(
    (credentials) => {
      return dispatch(login(credentials));
    },
    [dispatch]
  );

  const handleRegister = useCallback(
    (userData) => {
      return dispatch(register(userData));
    },
    [dispatch]
  );

  const handleLogout = useCallback(() => {
    return dispatch(logout());
  }, [dispatch]);

  const handleGetMe = useCallback(() => {
    return dispatch(getMe());
  }, [dispatch]);

  const handleClearError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  return {
    user: auth.user,
    token: auth.token,
    isAuthenticated: auth.isAuthenticated,
    isLoading: auth.isLoading,
    error: auth.error,
    success: auth.success,
    login: handleLogin,
    register: handleRegister,
    logout: handleLogout,
    getMe: handleGetMe,
    clearError: handleClearError,
  };
};

export default useAuth;
