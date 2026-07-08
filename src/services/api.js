import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { emitLogout } from '../utils/logoutEvent';

// prod 
export const NGROK_URL = 'http://o13imou1qarerug0yfdswo91.187.127.42.66.sslip.io';

// // debug 
// export const NGROK_URL = 'https://7f2e-2804-7f0-9182-3c7a-9ee9-8dff-7686-396e.ngrok-free.app';

const api = axios.create({
  baseURL: NGROK_URL, // coloque a URL base da sua API
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(async config => {
  const token = await AsyncStorage.getItem('token');
  if (token) {
    const decoded = jwtDecode(token);
    const now = Math.floor(Date.now() / 1000);

    if (decoded.exp && decoded.exp > now) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      AsyncStorage.removeItem('token');
    }
  } else {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axios.defaults.headers.common['Authorization'] = undefined;

api.interceptors.response.use(
  response => response,
  async error => {
    if (error.response?.status === 401) {
      // token inválido ou expirado
      console.log('retornou 401');
      emitLogout();
    }
    return Promise.reject(error);
  },
);

export default api;
