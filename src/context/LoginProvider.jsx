import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions'
import { createContext, useEffect, useRef, useState } from 'react'
import {
  PermissionsAndroid,
  Platform,
  Alert,
  InteractionManager,
  AppState,
} from 'react-native'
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

export const LoginContext = createContext()

export function LoginProvider({ children }) {
  const [token, setToken] = useState('')
  const [user, setUser] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [password, setPassword] = useState('')
  const [ufDispositivo, setUfDispositivo] = useState('')

  const isFirstRender = useRef(true)

  const estados = {
    Acre: 'AC',
    Alagoas: 'AL',
    Amapá: 'AP',
    Amazonas: 'AM',
    Bahia: 'BA',
    Ceará: 'CE',
    'Distrito Federal': 'DF',
    'Espírito Santo': 'ES',
    Goiás: 'GO',
    Maranhão: 'MA',
    'Mato Grosso': 'MT',
    'Mato Grosso do Sul': 'MS',
    'Minas Gerais': 'MG',
    Pará: 'PA',
    Paraíba: 'PB',
    Paraná: 'PR',
    Pernambuco: 'PE',
    Piauí: 'PI',
    'Rio de Janeiro': 'RJ',
    'Rio Grande do Norte': 'RN',
    'Rio Grande do Sul': 'RS',
    Rondônia: 'RO',
    Roraima: 'RR',
    'Santa Catarina': 'SC',
    'São Paulo': 'SP',
    Sergipe: 'SE',
    Tocantins: 'TO',
  }

  useEffect(() => {
    getToken()
    let requested = false
    let count = 0
    console.log('requested: ', requested)
    AppState.addEventListener('change', (state) => {
      console.log('count: ', count++)
      console.log('state: ', state)
      if (state === 'active' && !requested) {
        requested = true

        setTimeout(() => {
          getLocation()
        }, 300)
      }
    })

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
      async (position) => {
        Geocoder.init('AIzaSyAGv8pa8qadMMU35az0N-4jV7ACWlcBPuY')
        const latitude = position.coords.latitude
        const longitude = position.coords.longitude

        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`,
          {
            headers: {
              'User-Agent': 'ChamaBoy/1.0',
            },
          },
        )

        const json = await response.json()
        setUfDispositivo(estados[json.address.state])
      },
      (error) => {
        console.log('getCurrentPosition', error)
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
      },
    )
  }

  async function requestPermission() {
    try {
      if (Platform.OS === 'ios') {
        return true
      }

      const result = await request(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION)

      return result === RESULTS.GRANTED
    } catch (err) {
      console.log('erro em requestPermissions', err)
    }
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
    if (token && isTokenValid(token)) {
      AsyncStorage.removeItem('token')
      setToken(null)
      setUser(null)
      setPhoneNumber('')
      setPassword('')
    }
    if (redirecionaLogin) resetTo('Login')
  }

  const forceLogout = async (redirecionaLogin) => {
    Alert.alert('Sair', 'Deseja realmente sair do ChamaBoy?', [
      {
        text: 'Cancelar',
        style: 'cancel',
      },
      {
        text: 'Sair',
        onPress: () => {
          logout(true)
        },
      },
    ])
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
