import { createContext, useEffect, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { jwtDecode } from 'jwt-decode';
import { navigate } from '../navigation/RootNavigation';
import { login } from '../services/loginService';
import { listenLogout } from '../utils/logoutEvent';
import { getFcmToken } from '../notification/fcm';

export const LoginContext = createContext();

export function LoginProvider({ children }) {
  const [token, setToken] = useState('');
  const [user, setUser] = useState('');

  const isFirstRender = useRef(true);

  useEffect(() => {
    getToken();
    const unsubscribe = listenLogout(() => logout());
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (!token) {
      navigate('Login');
    }
  }, [token]);

  useEffect(() => {
    if (!user) {
      logout();
    }
  }, [user]);

  const efetuaLogin = async usuario => {
    return login(usuario)
      .then(async userToken => {
        if (isTokenValid(userToken)) {
          await AsyncStorage.setItem('token', userToken);
          setToken(userToken);
          getUserId(userToken);
          getFcmToken();
        }
      })
      .catch(error => {
        logout();
        throw error;
      });
  };

  const getToken = async () => {
    const resultado = await AsyncStorage.getItem('token');

    if (resultado) {
      setToken(resultado);
      getUserId(resultado);
      return resultado;
    }
    logout();
  };

  function getUserId(tokenValidated) {
    try {
      const decoded = jwtDecode(tokenValidated);

      const userId =
        decoded[
          'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'
        ];
      console.log('userId no login:', userId);
      if (!userId) {
        logout();
        return;
      }
      setUser(userId);
    } catch (error) {
      throw error;
    }
  }

  function isTokenValid(tokenToValidate) {
    try {
      const decoded = jwtDecode(tokenToValidate);

      if (!decoded.exp) return false;

      const now = Math.floor(Date.now() / 1000);

      return decoded.exp > now; // true se ainda não expirou
    } catch (e) {
      throw e; // token inválido (mal formado)
    }
  }

  const logout = async () => {
    if (!token || !isTokenValid(token)) {
      console.log('vai remover o token:', token);

      AsyncStorage.removeItem('token');
      setToken(null);
      setUser(null);
      navigate('Login');
    }
  };

  return (
    <LoginContext.Provider
      value={{
        token,
        user,
        efetuaLogin,
        getToken,
        isTokenValid,
        logout,
      }}
    >
      {children}
    </LoginContext.Provider>
  );
}
