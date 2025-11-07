import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

const BASE_URL = 'https://modulus-seventeen-backend-57bp.onrender.com/api/v1';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export function setAuthToken(token: string | null) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
}

// ✅ Automatically logout if token is expired or invalid
api.interceptors.response.use(
  response => response,
  async error => {
    const message = error?.response?.data?.message;

    if (message === 'Invalid or expired token. Please login again.') {
      console.log('⛔ Token expired or invalid — logging out');

      // clear storage
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('user');

      // remove token from axios
      setAuthToken(null);

      // Alert user
      Alert.alert('Session Expired', 'Please login again.');

      // You can't navigate here — AuthContext will handle UI after token removed
    }

    return Promise.reject(error);
  },
);

export default api;
