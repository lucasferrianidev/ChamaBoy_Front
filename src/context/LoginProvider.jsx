import { createContext, useEffect, useRef, useState } from 'react';
import { PermissionsAndroid, Platform } from 'react-native'
import Geolocation from 'react-native-geolocation-service'
import Geocoder from 'react-native-geocoding'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { jwtDecode } from 'jwt-decode'
import { resetTo } from '../navigation/RootNavigation'
import {
  checkPhone,
  createUserName,
  login,
  updateUserPassword,
} from '../services/loginService'
import { listenLogout } from '../utils/logoutEvent'
import { getFcmToken } from '../notification/fcm'
import { useBottomAlert } from '../components/BottomAlert/useBottomAlert'

export const LoginContext = createContext()

export function LoginProvider({ children }) {
  const [token, setToken] = useState('')
  const [user, setUser] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [password, setPassword] = useState('')
  const [ufDispositivo, setUfDispositivo] = useState('')

  const isFirstRender = useRef(true)

  const alert = useBottomAlert()

  useEffect(() => {
    getToken()
    getLocation()
    const unsubscribe = listenLogout(() => logout(true))
    return unsubscribe
  }, [])

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    // if (!token) {
    //   navigate('Login')
    // }
  }, [token])

  async function getLocation() {
    const hasPermission = await requestPermission()

    if (!hasPermission) return

    Geolocation.getCurrentPosition(
      (position) => {
        Geocoder.init('AIzaSyAGv8pa8qadMMU35az0N-4jV7ACWlcBPuY')

        Geocoder.from(position.coords.latitude, position.coords.longitude)
          .then((json) => {
            const uf = json.results[0].address_components.find((c) =>
              c.types.includes('administrative_area_level_1'),
            ).short_name
            setUfDispositivo(uf)
          })
          .catch(console.warn)
      },
      (error) => {
        console.log('getCurrentPosition', error)
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
    )
  }

  async function requestPermission() {
    if (Platform.OS === 'ios') {
      return true
    }

    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    )

    return granted === PermissionsAndroid.RESULTS.GRANTED
  }

  const efetuaLogin = async (usuario) => {
    return login(usuario)
      .then(async (userToken) => {
        if (isTokenValid(userToken)) {
          await AsyncStorage.setItem('token', userToken)
          setToken(userToken)
          getUserId(userToken)
          getFcmToken()
        }
      })
      .catch((error) => {
        logout(true)
        throw error
      })
  }

  const verificaTelefone = async (telefone) => {
    return checkPhone(telefone).catch((error) => {
      throw error
    })
  }

  const getToken = async () => {
    const resultado = await AsyncStorage.getItem('token')

    if (resultado) {
      setToken(resultado)
      getUserId(resultado)
      return resultado
    }
    console.log('vai da logout()')
    logout(false)
  }

  function getUserId(tokenValidated) {
    try {
      const decoded = jwtDecode(tokenValidated)

      const userId =
        decoded[
          'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'
        ]
      setUser(userId)
    } catch (error) {
      throw error
    }
  }

  function isTokenValid(tokenToValidate) {
    try {
      const decoded = jwtDecode(tokenToValidate)

      if (!decoded.exp) return false

      const now = Math.floor(Date.now() / 1000)

      return decoded.exp > now // true se ainda não expirou
    } catch (e) {
      throw e // token inválido (mal formado)
    }
  }

  const logout = async (redirecionaLogin) => {
    console.log('entrou logout')

    if (!token || !isTokenValid(token)) {
      console.log('nao tinha token')

      AsyncStorage.removeItem('token')
      setToken(null)
      setUser(null)
      setPhoneNumber('')
      setPassword('')

      if (redirecionaLogin) resetTo('Login')
    }
  }

  const forceLogout = async (redirecionaLogin) => {
    console.log('forceLogout')

    alert.open({
      type: 'danger',
      title: 'Sair do app?',
      message: 'Deseja realmente sair?',
      onConfirm: () => {
        console.log('confirmou')

        // AsyncStorage.removeItem('token')
        // setToken(null)
        // setUser(null)
        // setPhoneNumber('')
        // setPassword('')
        // if (redirecionaLogin) resetTo('Login')
      },
      lock: true,
    })
  }

  const cadastraUserName = (usuario) => {
    return createUserName(usuario)
      .then(async (resp) => {
        return resp
      })
      .catch((error) => {
        logout(true)
        throw error
      })
  }

  const cadastraPassword = (usuario) => {
    return updateUserPassword(usuario)
      .then(async (resp) => {
        return resp
      })
      .catch((error) => {
        logout(true)
        throw error
      })
  }

  return (
    <LoginContext.Provider
      value={{
        token,
        user,
        phoneNumber,
        password,
        ufDispositivo,
        efetuaLogin,
        getToken,
        isTokenValid,
        verificaTelefone,
        setPhoneNumber,
        setPassword,
        logout,
        forceLogout,
        cadastraUserName,
        cadastraPassword,
      }}
    >
      {children}
    </LoginContext.Provider>
  )
}
