import { useEffect, useRef, useState } from 'react'
import {
  ActivityIndicator,
  Animated,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import Ionicons from 'react-native-vector-icons/Ionicons'
import useLoginContext from '../../context/useLoginContext'

const SignupPasswordScreen = ({ navigation }) => {
  const { cadastraPassword, efetuaLogin, phoneNumber } = useLoginContext()

  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [isFocusedPassword, setIsFocusedPassword] = useState(false)
  const [isFocusedRePassword, setIsFocusedRePassword] = useState(false)

  const [password, setPassword] = useState('')
  const [rePassword, setRePassword] = useState('')

  const [showPassword, setShowPassword] = useState('')
  const [showRePassword, setShowRePassword] = useState('')

  const [passwordValidMinLength, setPasswordValidMinLength] = useState(false)
  const [passwordValidNumero, setPasswordValidNumero] = useState(false)
  const [passwordValidCharEspecial, setPasswordValidCharEspecial] =
    useState(false)
  const [passwordValidRePassword, setPasswordValidRePassword] = useState(false)

  const animatedPassword = useRef(new Animated.Value(password ? 1 : 0)).current
  const animatedRePassword = useRef(
    new Animated.Value(rePassword ? 1 : 0),
  ).current

  const INPUT_FONT_SIZE = 22
  const LABEL_FONT_SIZE = 22
  const TOP_PADDING = -20
  const LEFT_PADDING = 10

  const initialLabelY = 0
  const finalLabelY = TOP_PADDING - LABEL_FONT_SIZE / 2 - 2

  const animateToPassword = (toValue) => {
    Animated.timing(animatedPassword, {
      toValue,
      duration: 170,
      useNativeDriver: false,
    }).start()
  }
  const animateToRePassword = (toValue) => {
    Animated.timing(animatedRePassword, {
      toValue,
      duration: 170,
      useNativeDriver: false,
    }).start()
  }

  useEffect(() => {
    setIsLoading(false)
  }, [])

  useEffect(() => {
    if (password) animateToPassword(1)
    else if (!isFocusedPassword) animateToPassword(0)
  }, [password, isFocusedPassword])

  useEffect(() => {
    if (rePassword) animateToRePassword(1)
    else if (!isFocusedRePassword) animateToRePassword(0)
  }, [rePassword, isFocusedRePassword])

  const handleFocusPassword = () => {
    setIsFocusedPassword(true)
    animateToPassword(1)
  }

  const handleBlurPassword = () => {
    setIsFocusedPassword(false)
    if (!password) animateToPassword(0)
  }

  const handleFocusRePassword = () => {
    setIsFocusedRePassword(true)
    animateToRePassword(1)
  }

  const handleBlurRePassword = () => {
    setIsFocusedRePassword(false)
    if (!rePassword) animateToRePassword(0)
  }

  const translateYPassword = animatedPassword.interpolate({
    inputRange: [0, 1],
    outputRange: [initialLabelY, finalLabelY],
  })

  const fontSizePassword = animatedPassword.interpolate({
    inputRange: [0, 1],
    outputRange: [INPUT_FONT_SIZE, LABEL_FONT_SIZE],
  })

  const labelColorPassword = animatedPassword.interpolate({
    inputRange: [0, 1],
    outputRange: ['#999', isFocusedPassword ? '#666' : '#666'],
  })

  const translateYRePassword = animatedRePassword.interpolate({
    inputRange: [0, 1],
    outputRange: [initialLabelY, finalLabelY],
  })

  const fontSizeRePassword = animatedRePassword.interpolate({
    inputRange: [0, 1],
    outputRange: [INPUT_FONT_SIZE, LABEL_FONT_SIZE],
  })

  const labelColorRePassword = animatedRePassword.interpolate({
    inputRange: [0, 1],
    outputRange: ['#999', isFocusedRePassword ? '#666' : '#666'],
  })

  const handlePassword = (text) => {
    setPassword(text)

    setPasswordValidMinLength(text.length >= 8 ? true : false)
    setPasswordValidNumero(/[0-9]/.test(text) ? true : false)
    setPasswordValidCharEspecial(
      /[!@#$%^&*(),.?":{}|<>]/.test(text) ? true : false,
    )
    console.log('handlePassword: text: ', text)
    console.log('setPasswordValidNumero: ', text)
    console.log('setPasswordValidCharEspecial: ', text)
  }

  const handleRePassword = (text) => {
    setRePassword(text)

    setPasswordValidRePassword(text === password ? true : false)
  }

  useEffect(() => {
    console.log('setPasswordValidMinLength: ', passwordValidMinLength)
  }, [passwordValidMinLength])

  useEffect(() => {
    console.log('setPasswordValidNumero: ', passwordValidNumero)
  }, [passwordValidNumero])

  useEffect(() => {
    console.log('setPasswordValidCharEspecial: ', passwordValidCharEspecial)
  }, [passwordValidCharEspecial])

  const onSubmit = async () => {
    try {
      setIsLoading(true)
      setIsSubmitting(true)

      await cadastraPassword({ password, phoneNumber })
        .then((resp) => {
          if (resp.succeded) {
            efetuaLogin({ password, phoneNumber })
              .then(() => {
                navigation.reset({
                  index: 0,
                  routes: [{ name: 'Tabs', params: { screen: 'MeusTrampos' } }],
                })
              })
              .catch((erro) => {
                throw new Error('Erro em Password', erro)
              })
          }
        })
        .catch((erro) => {
          throw new Error('Erro em SignupPassword', erro)
        })
        .finally(() => {
          setIsLoading(false)
          setIsSubmitting(false)
        })
    } catch (error) {
      setIsLoading(false)
      console.log(`error onSubmit ${error}`)
      throw error
    }
  }

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Entrando...</Text>
      </View>
    )
  }

  return (
    <SafeAreaView style={styles.safeAreaViewStyle} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.inner}>
          <Text style={styles.title}>Crie sua senha</Text>
          <Text style={styles.subTitle}>
            Essa senha você vai usar para entrar no aplicativo
          </Text>
          <View style={{ marginBottom: 8 }}>
            <Animated.View
              style={[
                styles.containerInput,
                {
                  borderWidth: animatedPassword.interpolate({
                    inputRange: [0, 1],
                    outputRange: [1.5, 2.5],
                  }),
                  borderColor: animatedPassword.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['#35383920', '#35383990'],
                  }),
                },
              ]}
            >
              <Animated.Text
                numberOfLines={1}
                style={[
                  styles.label,
                  {
                    left: LEFT_PADDING,
                    transform: [{ translateY: translateYPassword }],
                    fontSize: fontSizePassword,
                    color: labelColorPassword,
                    paddingHorizontal: 4,
                  },
                ]}
              >
                Senha
              </Animated.Text>
              <TextInput
                style={styles.input}
                value={password}
                onChangeText={handlePassword}
                onFocus={handleFocusPassword}
                onBlur={handleBlurPassword}
                maxLength={40}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity
                style={{ paddingRight: 8 }}
                onPress={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <Ionicons name={'eye-off-outline'} color={'#555'} size={24} />
                ) : (
                  <Ionicons name={'eye-outline'} color={'#555'} size={24} />
                )}
              </TouchableOpacity>
            </Animated.View>
            <View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons
                  name={
                    passwordValidMinLength
                      ? 'checkmark-circle-outline'
                      : 'close-circle-outline'
                  }
                  color={'#555'}
                  size={24}
                  style={[
                    styles.validMinLength,
                    passwordValidMinLength && { color: '#008000' },
                  ]}
                />
                <Text
                  style={[
                    styles.validMinLength,
                    { paddingLeft: 4 },
                    passwordValidMinLength && { color: '#008000' },
                  ]}
                >
                  Mínimo 8 caracteres
                </Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons
                  name={
                    passwordValidNumero
                      ? 'checkmark-circle-outline'
                      : 'close-circle-outline'
                  }
                  color={'#555'}
                  size={24}
                  style={[
                    styles.validMinLength,
                    passwordValidNumero && { color: '#008000' },
                  ]}
                />
                <Text
                  style={[
                    styles.validNumero,
                    { paddingLeft: 4 },
                    passwordValidNumero && { color: '#008000' },
                  ]}
                >
                  Um número no mínimo
                </Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons
                  name={
                    passwordValidCharEspecial
                      ? 'checkmark-circle-outline'
                      : 'close-circle-outline'
                  }
                  color={'#555'}
                  size={24}
                  style={[
                    styles.validMinLength,
                    passwordValidCharEspecial && { color: '#008000' },
                  ]}
                />
                <Text
                  style={[
                    styles.validCharEspecial,
                    { paddingLeft: 4 },
                    passwordValidCharEspecial && { color: '#008000' },
                  ]}
                >
                  Um caracter especial no mínimo
                </Text>
              </View>
            </View>
          </View>
          <View>
            <Animated.View
              style={[
                styles.containerInput,
                {
                  borderWidth: animatedRePassword.interpolate({
                    inputRange: [0, 1],
                    outputRange: [1.5, 2.5],
                  }),
                  borderColor: animatedRePassword.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['#35383920', '#35383990'],
                  }),
                },
              ]}
            >
              <Animated.Text
                numberOfLines={1}
                style={[
                  styles.label,
                  {
                    left: LEFT_PADDING,
                    transform: [{ translateY: translateYRePassword }],
                    fontSize: fontSizeRePassword,
                    color: labelColorRePassword,
                    paddingHorizontal: 4,
                  },
                ]}
              >
                Confirme a senha
              </Animated.Text>
              <TextInput
                style={styles.input}
                value={rePassword}
                onChangeText={handleRePassword}
                onFocus={handleFocusRePassword}
                onBlur={handleBlurRePassword}
                maxLength={150}
                secureTextEntry={!showRePassword}
              />
              <TouchableOpacity
                style={{ paddingRight: 8 }}
                onPress={() => setShowRePassword(!showRePassword)}
              >
                {showRePassword ? (
                  <Ionicons name={'eye-off-outline'} color={'#555'} size={24} />
                ) : (
                  <Ionicons name={'eye-outline'} color={'#555'} size={24} />
                )}
              </TouchableOpacity>
            </Animated.View>
            <View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons
                  name={
                    passwordValidRePassword
                      ? 'checkmark-circle-outline'
                      : 'close-circle-outline'
                  }
                  color={'#555'}
                  size={24}
                  style={[
                    styles.validRePassword,
                    passwordValidRePassword && { color: '#008000' },
                  ]}
                />

                <Text
                  style={[
                    styles.validRePassword,
                    { paddingLeft: 4 },
                    passwordValidRePassword && { color: '#008000' },
                  ]}
                >
                  {passwordValidRePassword
                    ? 'As senhas são iguais'
                    : 'As senhas não são iguais'}
                </Text>
              </View>
            </View>
          </View>
          <TouchableOpacity
            onPress={onSubmit}
            disabled={
              !passwordValidMinLength ||
              !passwordValidNumero ||
              !passwordValidCharEspecial ||
              !passwordValidRePassword
            }
            style={[
              styles.buttonEntrar,
              (!passwordValidMinLength ||
                !passwordValidNumero ||
                !passwordValidCharEspecial ||
                !passwordValidRePassword) &&
                styles.buttonEntrarDesabilitado,
            ]}
          >
            <Text
              style={[
                styles.buttonText,
                (!passwordValidMinLength ||
                  !passwordValidNumero ||
                  !passwordValidCharEspecial ||
                  !passwordValidRePassword) &&
                  styles.buttonTextDesabilitado,
              ]}
            >
              {isSubmitting ? 'Concluindo...' : 'Concluir'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeAreaViewStyle: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#FFF',
  },
  inner: {
    flex: 1,
    justifyContent: 'flex-start',
    width: '90%',
    gap: 6,
  },
  controles: {
    height: 44,
    borderWidth: 1,
    borderRadius: 6,
    padding: 8,
    backgroundColor: '#FFF',
  },
  label: {
    position: 'absolute',
    // zIndex para ficar acima do input
    zIndex: 10,
    backgroundColor: '#FFF',
    top: 15,
  },
  containerInput: {
    // marginVertical: 8,
    // paddingTop: 14,
    // paddingBottom: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    borderRadius: 6,
    marginVertical: 10,
    paddingTop: 3,
    paddingBottom: 3,
    paddingHorizontal: 6, // espaço interno para texto e label
    backgroundColor: '#fff',
  },
  input: {
    flex: 1,
    borderWidth: 0,
    // borderColor: '#999',
    borderRadius: 8,
    padding: 12,
    fontSize: 22,
    // fontWeight: 'bold',
    color: '#35383980',
    backgroundColor: '#fff',
  },
  title: {
    color: '#111827',
    fontSize: 24,
    // textAlign: 'center',
    paddingTop: 18,
    fontWeight: 'bold',
  },
  subTitle: {
    color: '#111827',
    fontSize: 16,
    // textAlign: 'center',
    // paddingTop: 4,
    paddingBottom: 18,
  },
  buttonSignUp: {
    marginTop: 12,
    height: 44,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#595b5a',
  },
  buttonEntrar: {
    marginTop: 12,
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#be0001',
  },
  buttonText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  buttonTextDesabilitado: {
    color: '#242020',
    fontWeight: 'bold',
  },
  buttonEntrarDesabilitado: {
    backgroundColor: '#9b8787', // cinza
    opacity: 0.6,
  },
  textError: {
    color: '#800000',
  },
  validMinLength: {
    paddingLeft: 20,
    color: '#FF0000',
    fontSize: 12,
  },
  validNumero: {
    paddingLeft: 20,
    color: '#FF0000',
    fontSize: 12,
  },
  validCharEspecial: {
    paddingLeft: 20,
    color: '#FF0000',
    fontSize: 12,
  },
  validRePassword: {
    paddingLeft: 20,
    color: '#FF0000',
    fontSize: 12,
  },
})

export default SignupPasswordScreen
