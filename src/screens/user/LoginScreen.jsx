import { useEffect, useRef, useState } from 'react'
import {
  ActivityIndicator,
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import MaskInput from 'react-native-mask-input'
import useLoginContext from '../../context/useLoginContext'

const LoginScreen = ({ navigation }) => {
  const { verificaTelefone, phoneNumber, setPhoneNumber } = useLoginContext()

  const [isLoading, setIsLoading] = useState(true)
  const [telefonePreenchido, setTelefonePreenchido] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const phoneMask = [
    '(',
    /\d/,
    /\d/,
    ')',
    ' ',
    /\d/,
    /\d/,
    /\d/,
    /\d/,
    /\d/,
    '-',
    /\d/,
    /\d/,
    /\d/,
    /\d/,
  ]

  const animated = useRef(new Animated.Value(phoneNumber ? 1 : 0)).current

  const INPUT_FONT_SIZE = 22
  const LABEL_FONT_SIZE = 22
  const TOP_PADDING = -20 // distância quando a label sobe (borda superior)
  const LEFT_PADDING = 10

  // calcula posição inicial (centro) e final (top)
  const initialLabelY = 0
  const finalLabelY = TOP_PADDING - LABEL_FONT_SIZE / 2 - 2

  const animateTo = (toValue) => {
    Animated.timing(animated, {
      toValue,
      duration: 170,
      useNativeDriver: false,
    }).start()
  }
  useEffect(() => {
    if (phoneNumber) animateTo(1)
    else if (!isFocused) animateTo(0)
  }, [phoneNumber, isFocused])

  const handleFocus = () => {
    setIsFocused(true)
    animateTo(1)
  }

  const handleBlur = () => {
    setIsFocused(false)
    if (!phoneNumber) animateTo(0)
  }

  const translateY = animated.interpolate({
    inputRange: [0, 1],
    outputRange: [initialLabelY, finalLabelY],
  })

  const fontSize = animated.interpolate({
    inputRange: [0, 1],
    outputRange: [INPUT_FONT_SIZE, LABEL_FONT_SIZE],
  })

  const labelColor = animated.interpolate({
    inputRange: [0, 1],
    outputRange: ['#999', isFocused ? '#666' : '#666'],
  })

  useEffect(() => {
    setIsLoading(false)
    if (phoneNumber.length === 11) setTelefonePreenchido(true)
  }, [])

  const onSubmit = async () => {
    try {
      console.log('onSubmit')

      setIsLoading(true)
      setIsSubmitting(true)
      await verificaTelefone(phoneNumber)
        .then((resp) => {
          if (resp.exists)
            if (resp.complete) navigation.navigate('Password')
              else navigation.navigate('SignupPassword')
          else navigation.navigate('SignupName')
        })
        .catch((erro) => {
          throw new Error('Erro em Login', erro)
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
          <Text style={styles.title}>Entre ou crie sua conta</Text>
          <Text style={styles.subTitle}>
            Para começar, informe seu telefone
          </Text>
          <Animated.View
            style={[
              styles.containerInput,
              {
                borderWidth: animated.interpolate({
                  inputRange: [0, 1],
                  outputRange: [1.5, 2.5],
                }),
                borderColor: animated.interpolate({
                  inputRange: [0, 1],
                  outputRange: ["#35383920", "#35383990"]
                })
              },
            ]}
          >
            <Animated.Text
              numberOfLines={1}
              style={[
                styles.label,
                {
                  left: LEFT_PADDING,
                  transform: [{ translateY }],
                  fontSize,
                  color: labelColor,
                  paddingHorizontal: 4,
                },
              ]}
            >
              Telefone
            </Animated.Text>
            <MaskInput
              // ref={phoneNumberRef}
              style={styles.input}
              value={phoneNumber}
              onChangeText={(masked, unmasked) => {
                console.log('unmasked', unmasked)

                if (unmasked.length > 11) return
                if (unmasked.length <= 11) setPhoneNumber(unmasked)
                setTelefonePreenchido(unmasked.length === 11 ? true : false)
              }}
              mask={phoneMask} // Mascara "(99) 99999-9999"
              // mask={Masks.BRL_PHONE} // Mascara "(99) 99999-9999"
              keyboardType="phone-pad"
              placeholder={isFocused ? '(00) 00000-0000' : ''}
              placeholderTextColor="#35383980"
              onFocus={handleFocus}
              onBlur={handleBlur}
              maxLength={15}
            />
          </Animated.View>
          <TouchableOpacity
            onPress={onSubmit}
            disabled={!telefonePreenchido}
            style={[styles.buttonEntrar, !telefonePreenchido && styles.buttonEntrarDesabilitado]}
          >
            <Text style={[styles.buttonText, !telefonePreenchido && styles.buttonTextDesabilitado]}>
              {isSubmitting ? 'Entrando...' : 'Continuar'}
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
        borderRadius: 6,
    marginVertical: 10,
    paddingTop: 3,
    paddingBottom: 3,
    paddingHorizontal: 6, // espaço interno para texto e label
    backgroundColor: "#fff",
  },
  input: {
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
    fontWeight: 'bold'
  },
  buttonTextDesabilitado: {
    color: '#242020',
    fontWeight: 'bold'
  },
  buttonEntrarDesabilitado: {
    backgroundColor: "#9b8787", // cinza
    opacity: 0.6,
  },
  textError: {
    color: '#800000',
  },
})

export default LoginScreen
