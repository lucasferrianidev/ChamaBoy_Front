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
import useLoginContext from '../../context/useLoginContext'

const SignupScreen = ({ navigation }) => {
  const { cadastraUserName, phoneNumber } = useLoginContext()

  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [isFocusedName, setIsFocusedName] = useState(false)
  const [isFocusedEmail, setIsFocusedEmail] = useState(false)

  const [nomePreenchido, setNomePreenchido] = useState(false)
  const [emailPreenchido, setEmailPreenchido] = useState(false)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const animatedNome = useRef(new Animated.Value(name ? 1 : 0)).current
  const animatedEmail = useRef(new Animated.Value(email ? 1 : 0)).current

  const INPUT_FONT_SIZE = 22
  const LABEL_FONT_SIZE = 22
  const TOP_PADDING = -20
  const LEFT_PADDING = 10

  const initialLabelY = 0
  const finalLabelY = TOP_PADDING - LABEL_FONT_SIZE / 2 - 2

  const animateNomeTo = (toValue) => {
    Animated.timing(animatedNome, {
      toValue,
      duration: 170,
      useNativeDriver: false,
    }).start()
  }
  const animateEmailTo = (toValue) => {
    Animated.timing(animatedEmail, {
      toValue,
      duration: 170,
      useNativeDriver: false,
    }).start()
  }

  useEffect(() => {
    setIsLoading(false)
  }, [])

  useEffect(() => {
    if (name) animateNomeTo(1)
    else if (!isFocusedName) animateNomeTo(0)
  }, [name, isFocusedName])

  useEffect(() => {
    if (email) animateEmailTo(1)
    else if (!isFocusedEmail) animateEmailTo(0)
  }, [email, isFocusedEmail])

  const handleFocusName = () => {
    setIsFocusedName(true)
    animateNomeTo(1)
  }

  const handleBlurName = () => {
    setIsFocusedName(false)
    if (!name) animateNomeTo(0)
  }

  const handleFocusEmail = () => {
    setIsFocusedEmail(true)
    animateEmailTo(1)
  }

  const handleBlurEmail = () => {
    setIsFocusedEmail(false)
    if (!email) animateEmailTo(0)
  }

  const translateYNome = animatedNome.interpolate({
    inputRange: [0, 1],
    outputRange: [initialLabelY, finalLabelY],
  })

  const fontSizeNome = animatedNome.interpolate({
    inputRange: [0, 1],
    outputRange: [INPUT_FONT_SIZE, LABEL_FONT_SIZE],
  })

  const labelColorNome = animatedNome.interpolate({
    inputRange: [0, 1],
    outputRange: ['#999', isFocusedName ? '#666' : '#666'],
  })

  const translateYEmail = animatedEmail.interpolate({
    inputRange: [0, 1],
    outputRange: [initialLabelY, finalLabelY],
  })

  const fontSizeEmail = animatedEmail.interpolate({
    inputRange: [0, 1],
    outputRange: [INPUT_FONT_SIZE, LABEL_FONT_SIZE],
  })

  const labelColorEmail = animatedEmail.interpolate({
    inputRange: [0, 1],
    outputRange: ['#999', isFocusedEmail ? '#666' : '#666'],
  })

  const onSubmit = async () => {
    try {
      setIsLoading(true)
      setIsSubmitting(true)

      await cadastraUserName({ name, email, phoneNumber })
        .then((resp) => {
          console.log('resp', resp)

          if (resp.succeded) navigation.navigate('SignupPassword')
          else navigation.navigate('Login')
        })
        .catch((erro) => {
          throw new Error('Erro em SignupName', erro)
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
          <Text style={styles.title}>Faça seu cadastro</Text>
          <Text style={styles.subTitle}>Informe seu nome e e-mail</Text>

          <Animated.View
            style={[
              styles.containerInput,
              {
                borderWidth: animatedNome.interpolate({
                  inputRange: [0, 1],
                  outputRange: [1.5, 2.5],
                }),
                borderColor: animatedNome.interpolate({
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
                  transform: [{ translateY: translateYNome }],
                  fontSize: fontSizeNome,
                  color: labelColorNome,
                  paddingHorizontal: 4,
                },
              ]}
            >
              Nome
            </Animated.Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={(text) => {
                setName(text)
                setNomePreenchido(text.length > 0 ? true : false)
              }}
              onFocus={handleFocusName}
              onBlur={handleBlurName}
              maxLength={40}
            />
          </Animated.View>

          <Animated.View
            style={[
              styles.containerInput,
              {
                borderWidth: animatedEmail.interpolate({
                  inputRange: [0, 1],
                  outputRange: [1.5, 2.5],
                }),
                borderColor: animatedEmail.interpolate({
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
                  transform: [{ translateY: translateYEmail }],
                  fontSize: fontSizeEmail,
                  color: labelColorEmail,
                  paddingHorizontal: 4,
                },
              ]}
            >
              E-mail
            </Animated.Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={(text) => {
                setEmail(text)
                setEmailPreenchido(text.length > 0 ? true : false)
              }}
              onFocus={handleFocusEmail}
              onBlur={handleBlurEmail}
              maxLength={150}
            />
          </Animated.View>

          <TouchableOpacity
            onPress={onSubmit}
            disabled={!nomePreenchido || !emailPreenchido}
            style={[
              styles.buttonEntrar,
              (!nomePreenchido || !emailPreenchido) &&
                styles.buttonEntrarDesabilitado,
            ]}
          >
            <Text
              style={[
                styles.buttonText,
                (!nomePreenchido || !emailPreenchido) &&
                  styles.buttonTextDesabilitado,
              ]}
            >
              {isSubmitting ? 'Gravando...' : 'Próximo'}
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
    gap: 8,
  },
  label: {
    position: 'absolute',
    zIndex: 10,
    backgroundColor: '#FFF',
    top: 15,
  },
  containerInput: {
    borderRadius: 6,
    marginVertical: 10,
    paddingTop: 3,
    paddingBottom: 3,
    paddingHorizontal: 6,
    backgroundColor: '#fff',
  },
  input: {
    borderWidth: 0,
    borderRadius: 8,
    padding: 12,
    fontSize: 22,
    color: '#35383980',
    backgroundColor: '#fff',
  },
  title: {
    color: '#111827',
    fontSize: 24,
    paddingTop: 18,
    fontWeight: 'bold',
  },
  subTitle: {
    color: '#111827',
    fontSize: 16,
    paddingBottom: 18,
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
})

export default SignupScreen
