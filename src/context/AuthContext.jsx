import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getStoredSession, saveSession, clearSession } from '../helpers/storage';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loadingSession, setLoadingSession] = useState(true);

  useEffect(() => {
    loadSession();
  }, []);

  const loadSession = async () => {
    try {
      const session = await getStoredSession();
      if (session) {
        setUser(session);
      }
    } catch (error) {
      console.log('Error loading session:', error);
    } finally {
      setLoadingSession(false);
    }
  };

  const login = async (userData) => {
    setUser(userData);
    await saveSession(userData);
  };

  const logout = async () => {
    setUser(null);
    await clearSession();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loadingSession,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => useContext(AuthContext);