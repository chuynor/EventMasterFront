import AsyncStorage from '@react-native-async-storage/async-storage';

const SESSION_KEY = 'eventmaster_session';

export const saveSession = async (sessionData) => {
  try {
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
  } catch (error) {
    console.log('Error saving session:', error);
  }
};

export const getStoredSession = async () => {
  try {
    const session = await AsyncStorage.getItem(SESSION_KEY);
    return session ? JSON.parse(session) : null;
  } catch (error) {
    console.log('Error getting session:', error);
    return null;
  }
};

export const clearSession = async () => {
  try {
    await AsyncStorage.removeItem(SESSION_KEY);
  } catch (error) {
    console.log('Error clearing session:', error);
  }
};