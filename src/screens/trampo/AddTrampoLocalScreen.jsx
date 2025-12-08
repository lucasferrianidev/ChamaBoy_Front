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
import useNewTrampoContext from '../../context/useNewTramposContext'
import { useIsFocused } from '@react-navigation/native'
import CidadeAutocomplete from '../../components/CBInputs/CidadeAutoComplete'

const AddTrampoLocalScreen = ({ navigation }) => {
  const { local, cidade, setLocal, criaNovoTrampo } = useNewTrampoContext()

  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isFocusedLocal, setIsFocusedLocal] = useState('')
  const [valoresPreenchidos, setValoresPreenchidos] = useState(false)

  const animatedLocal = useRef(new Animated.Value(local ? 1 : 0)).current

  const INPUT_FONT_SIZE = 22
  const LABEL_FONT_SIZE = 22
  const TOP_PADDING = -20
  const LEFT_PADDING = 10

  const initialLabelY = 0
  const finalLabelY = TOP_PADDING - LABEL_FONT_SIZE / 2 - 2

  const isFocused = useIsFocused()

  const animateToLocal = (toValue) => {
    Animated.timing(animatedLocal, {
      toValue,
      duration: 170,
      useNativeDriver: false,
    }).start()
  }

  useEffect(() => {
    setIsLoading(false)
  }, [])

  useEffect(() => {
    if (isFocused) {
      setIsLoading(false)
    }
  }, [isFocused])

  useEffect(() => {
    setValoresPreenchidos(local && cidade)
  }, [local, cidade])

  useEffect(() => {
    if (local) animateToLocal(1)
    else if (!isFocusedLocal) animateToLocal(0)
  }, [local, isFocusedLocal])

  const handleFocusLocal = () => {
    setIsFocusedLocal(true)
    animateToLocal(1)
    // if (local === '') {
    //   setIsFocusedLocal(false)
    // }
  }

  const handleBlurLocal = () => {
    setIsFocusedLocal(false)

    if (!local) {
      animateToLocal(0)
      return
    }
  }

  const translateYLocal = animatedLocal.interpolate({
    inputRange: [0, 1],
    outputRange: [initialLabelY, finalLabelY],
  })

  const fontSizeLocal = animatedLocal.interpolate({
    inputRange: [0, 1],
    outputRange: [INPUT_FONT_SIZE, LABEL_FONT_SIZE],
  })

  const labelColorLocal = animatedLocal.interpolate({
    inputRange: [0, 1],
    outputRange: ['#999', isFocusedLocal ? '#666' : '#666'],
  })

  const onSubmit = async () => {
    try {
      setIsLoading(true)
      setIsSubmitting(true)

      await criaNovoTrampo()
        .then(() => {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Tabs', params: { screen: 'MeusTrampos' } }],
          })
        })
        .catch((erro) => {
          throw new Error('Erro ao cadastrar novo trampo', erro)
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
        <Text>Publicando...</Text>
      </View>
    )
  }

  return (
    <SafeAreaView style={styles.safeAreaViewStyle} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.inner}>
          <Text style={styles.title}>Local</Text>
          <Text style={styles.subTitle}>
            Informe o local e a cidade do trampo
          </Text>

          <Animated.View
            style={[
              styles.containerInput,
              {
                borderWidth: animatedLocal.interpolate({
                  inputRange: [0, 1],
                  outputRange: [1.5, 2.5],
                }),
                borderColor: animatedLocal.interpolate({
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
                  transform: [{ translateY: translateYLocal }],
                  fontSize: fontSizeLocal,
                  color: labelColorLocal,
                  paddingHorizontal: 4,
                },
              ]}
            >
              Estabelecimento
            </Animated.Text>
            <TextInput
              style={styles.input}
              value={local}
              onChangeText={(text) => {
                setLocal(text)
              }}
              onFocus={handleFocusLocal}
              onBlur={handleBlurLocal}
              maxLength={30}
            />
          </Animated.View>

          <CidadeAutocomplete />

          <TouchableOpacity
            onPress={onSubmit}
            disabled={!valoresPreenchidos}
            style={[
              styles.buttonEntrar,
              !valoresPreenchidos && styles.buttonEntrarDesabilitado,
            ]}
          >
            <Text
              style={[
                styles.buttonText,
                !valoresPreenchidos && styles.buttonEntrarDesabilitado,
              ]}
            >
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
    zIndex: 10,
    backgroundColor: '#FFF',
    top: 15,
  },
  containerInput: {
    borderRadius: 8,
    marginVertical: 10,
    paddingTop: 3,
    paddingBottom: 3,
    paddingHorizontal: 6,
    backgroundColor: '#fff',
  },
  input: {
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
  buttonEntrarDesabilitado: {
    backgroundColor: '#9b8787', // cinza
    opacity: 0.6,
  },
})

export default AddTrampoLocalScreen
