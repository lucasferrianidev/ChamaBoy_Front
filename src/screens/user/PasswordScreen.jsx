import { useEffect, useRef, useState } from 'react'
import {
  ActivityIndicator,
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { SafeAreaView } from 'react-native-safe-area-context'
import MaskInput from 'react-native-mask-input'
import useLoginContext from '../../context/useLoginContext'

const PasswordScreen = ({ navigation }) => {
  const { phoneNumber, password, setPassword, efetuaLogin } = useLoginContext()

  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const animated = useRef(new Animated.Value(password ? 1 : 0)).current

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
    if (password) animateTo(1)
    else if (!isFocused) animateTo(0)
  }, [password, isFocused])

  const handleFocus = () => {
    setIsFocused(true)
    animateTo(1)
  }

  const handleBlur = () => {
    setIsFocused(false)
    if (!password) animateTo(0)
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
  }, [])

  const onSubmit = async () => {
    try {
      console.log('onSubmit')

      setIsLoading(true)
      setIsSubmitting(true)
      await efetuaLogin({ phoneNumber, password })
        .then(() => {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Tabs', params: { screen: 'MeusTrampos' } }],
          })
        })
        .catch((erro) => {
          throw new Error('Erro em Password', erro)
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
          <Text style={styles.title}>Coloque sua senha</Text>
          <Text style={styles.subTitle}>Para continuar, informe sua senha</Text>

          <Animated.View
            style={[
              styles.containerAnimated,
              {
                borderWidth: animated.interpolate({
                  inputRange: [0, 1],
                  outputRange: [1.5, 2.5],
                }),
                borderColor: animated.interpolate({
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
                  transform: [{ translateY }],
                  fontSize,
                  color: labelColor,
                  paddingHorizontal: 4,
                },
              ]}
            >
              Senha
            </Animated.Text>
            <View style={styles.innerMaskInput}>
              <MaskInput
                style={styles.input}
                value={password}
                onChangeText={(text) => setPassword(text)}
                onFocus={handleFocus}
                onBlur={handleBlur}
                maxLength={16}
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
            </View>
          </Animated.View>
          <TouchableOpacity onPress={onSubmit} style={styles.buttonEntrar}>
            <Text style={styles.buttonText}>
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
  label: {
    position: 'absolute',
    // zIndex para ficar acima do input
    zIndex: 10,
    backgroundColor: '#FFF',
    top: 15,
  },
  containerAnimated: {
    // marginVertical: 8,
    // paddingTop: 14,
    // paddingBottom: 6,
    // flexDirection: 'row',
    borderRadius: 6,
    marginVertical: 10,
    paddingTop: 3,
    paddingBottom: 3,
    paddingHorizontal: 6, // espaço interno para texto e label
    backgroundColor: '#fff',
  },
  innerMaskInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // alignSelf: 'flex-end',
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
})

export default PasswordScreen
