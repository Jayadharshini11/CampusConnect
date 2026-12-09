import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authApi } from '../api/services';
import { setAccessToken, getAccessToken, setOnUnauthorized } from '../api/axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const clearSession = useCallback(() => {
    setAccessToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    setOnUnauthorized(clearSession);
  }, [clearSession]);

  useEffect(() => {
    let mounted = true;
    const restoreSession = async () => {
      const urlParams = new URLSearchParams(window.location.search);
      const urlToken = urlParams.get('token');
      if (urlToken) {
        setAccessToken(urlToken);
        try {
          const meRes = await authApi.me();
          if (mounted) {
            setUser(meRes.data.data.user);
            window.history.replaceState({}, '', window.location.pathname);
            return;
          }
        } catch {
          setAccessToken(null);
        } finally {
          if (mounted) setLoading(false);
        }
        return;
      }

      try {
        const res = await authApi.refresh();
        const { user: fetchedUser, accessToken } = res.data.data;
        if (mounted) {
          setAccessToken(accessToken);
          setUser(fetchedUser);
        }
      } catch {
        const existingToken = getAccessToken();
        if (existingToken) {
          try {
            const meRes = await authApi.me();
            if (mounted) {
              setUser(meRes.data.data.user);
              return;
            }
          } catch {
            // fall through to clear session
          }
        }
        if (mounted) {
          setAccessToken(null);
          setUser(null);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };
    restoreSession();
    return () => {
      mounted = false;
    };
  }, []);

  const login = async (credentials) => {
    const res = await authApi.login(credentials);
    const { user: loggedInUser, accessToken } = res.data.data;
    setAccessToken(accessToken);
    setUser(loggedInUser);
    return loggedInUser;
  };

  const register = async (payload) => {
    const res = await authApi.register(payload);
    const { user: newUser, accessToken } = res.data.data;
    setAccessToken(accessToken);
    setUser(newUser);
    return newUser;
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } finally {
      clearSession();
    }
  };

  const refreshUser = async () => {
    const res = await authApi.getMe();
    setUser(res.data.data.user);
    return res.data.data.user;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
        setUser,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
