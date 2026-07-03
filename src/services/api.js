import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { emitLogout } from '../utils/logoutEvent';

export const NGROK_URL = 'http://o13imou1qarerug0yfdswo91.187.127.42.66.sslip.io';
  // ? 'https://4936-2804-7f0-9181-5b3e-cddc-ded4-deda-9421.ngrok-free.app'
  // : 'http://o13imou1qarerug0yfdswo91.187.127.42.66.sslip.io/'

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
