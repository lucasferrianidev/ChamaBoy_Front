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
import useNewTrampoContext from '../../context/useNewTramposContext'
import MaskInput, { Masks } from 'react-native-mask-input'
import CurrencyInputBRL from '../../components/CBInputs/CurrencyInputBRL'
import { useIsFocused } from '@react-navigation/native'

const AddTrampoValoresScreen = ({ navigation }) => {
  const { diaria, taxaMinima, taxaMaxima, setDiaria, setTaxaMin, setTaxaMax } =
    useNewTrampoContext()

  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [isFocusedDiaria, setIsFocusedDiaria] = useState(false)
  const [isFocusedTaxaMin, setIsFocusedTaxaMin] = useState(false)
  const [isFocusedTaxaMax, setIsFocusedTaxaMax] = useState(false)

  const [valoresPreenchidos, setValoresPreenchidos] = useState(false)

  const animatedDiaria = useRef(new Animated.Value(diaria ? 1 : 0)).current
  const animatedTaxaMin = useRef(new Animated.Value(taxaMinima ? 1 : 0)).current
  const animatedTaxaMax = useRef(new Animated.Value(taxaMaxima ? 1 : 0)).current

  const INPUT_FONT_SIZE = 22
  const LABEL_FONT_SIZE = 22
  const TOP_PADDING = -20
  const LEFT_PADDING = 10

  const initialLabelY = 0
  const finalLabelY = TOP_PADDING - LABEL_FONT_SIZE / 2 - 2

  const animateToDiaria = (toValue) => {
    Animated.timing(animatedDiaria, {
      toValue,
      duration: 170,
      useNativeDriver: false,
    }).start()
  }
  const animateToTaxaMin = (toValue) => {
    Animated.timing(animatedTaxaMin, {
      toValue,
      duration: 170,
      useNativeDriver: false,
    }).start()
  }
  const animateToTaxaMax = (toValue) => {
    Animated.timing(animatedTaxaMax, {
      toValue,
      duration: 170,
      useNativeDriver: false,
    }).start()
  }

  useEffect(() => {
    setIsLoading(false)
  }, [])

  useEffect(() => {
    const valorDiaria = Number(diaria.replace(/\D/g, '')) / 100
    const valorTaxaMin = Number(taxaMinima.replace(/\D/g, '')) / 100
    const valorTaxaMaxa = Number(taxaMaxima.replace(/\D/g, '')) / 100
    setValoresPreenchidos(valorDiaria && valorTaxaMin && valorTaxaMaxa)
  }, [diaria, taxaMinima, taxaMaxima])

  useEffect(() => {
    if (diaria) animateToDiaria(1)
    else if (!isFocusedDiaria) animateToDiaria(0)
  }, [diaria, isFocusedDiaria])

  useEffect(() => {
    if (taxaMinima) animateToTaxaMin(1)
    else if (!isFocusedTaxaMin) animateToTaxaMin(0)
  }, [taxaMinima, isFocusedTaxaMin])

  useEffect(() => {
    if (taxaMaxima) animateToTaxaMax(1)
    else if (!isFocusedTaxaMax) animateToTaxaMax(0)
  }, [taxaMaxima, isFocusedTaxaMax])

  const isFocused = useIsFocused()

  useEffect(() => {
    if (isFocused) {
      setIsLoading(false)
    }
  }, [isFocused])

  const handleFocusDiaria = () => {
    setIsFocusedDiaria(true)
    animateToDiaria(1)
    if (diaria === '') {
      setIsFocusedDiaria(false)
      setDiaria('R$ 0,00')
    }
  }

  const handleFocusTaxaMin = () => {
    setIsFocusedTaxaMin(true)
    animateToTaxaMin(1)
    if (taxaMinima === '') {
      setIsFocusedTaxaMin(false)
      setTaxaMin('R$ 0,00')
    }
  }

  const handleFocusTaxaMax = () => {
    setIsFocusedTaxaMax(true)
    animateToTaxaMax(1)
    if (taxaMaxima === '') {
      setIsFocusedTaxaMax(false)
      setTaxaMax('R$ 0,00')
    }
  }

  const handleBlurDiaria = () => {
    setIsFocusedDiaria(false)
    const numeric = Number(diaria.replace(/\D/g, '')) / 100

    if (numeric === 0) {
      setDiaria('')
      animateToDiaria(0)
      return
    }
  }

  const handleBlurTaxaMin = () => {
    setIsFocusedTaxaMin(false)
    const numeric = Number(taxaMinima.replace(/\D/g, '')) / 100
    if (numeric === 0) {
      setTaxaMin('')
      animateToTaxaMin(0)
      return
    }
  }

  const handleBlurTaxaMax = () => {
    setIsFocusedTaxaMax(false)
    const numeric = Number(taxaMaxima.replace(/\D/g, '')) / 100
    if (numeric === 0) {
      setTaxaMax('')
      animateToTaxaMax(0)
      return
    }
  }

  const translateYDiaria = animatedDiaria.interpolate({
    inputRange: [0, 1],
    outputRange: [initialLabelY, finalLabelY],
  })

  const fontSizeDiaria = animatedDiaria.interpolate({
    inputRange: [0, 1],
    outputRange: [INPUT_FONT_SIZE, LABEL_FONT_SIZE],
  })

  const labelColorDiaria = animatedDiaria.interpolate({
    inputRange: [0, 1],
    outputRange: ['#999', isFocusedDiaria ? '#666' : '#666'],
  })

  const translateYTaxaMin = animatedTaxaMin.interpolate({
    inputRange: [0, 1],
    outputRange: [initialLabelY, finalLabelY],
  })

  const fontSizeTaxaMin = animatedTaxaMin.interpolate({
    inputRange: [0, 1],
    outputRange: [INPUT_FONT_SIZE, LABEL_FONT_SIZE],
  })

  const labelColorTaxaMin = animatedTaxaMin.interpolate({
    inputRange: [0, 1],
    outputRange: ['#999', isFocusedTaxaMin ? '#666' : '#666'],
  })

  const translateYTaxaMax = animatedTaxaMax.interpolate({
    inputRange: [0, 1],
    outputRange: [initialLabelY, finalLabelY],
  })

  const fontSizeTaxaMax = animatedTaxaMax.interpolate({
    inputRange: [0, 1],
    outputRange: [INPUT_FONT_SIZE, LABEL_FONT_SIZE],
  })

  const labelColorTaxaMax = animatedTaxaMax.interpolate({
    inputRange: [0, 1],
    outputRange: ['#999', isFocusedTaxaMax ? '#666' : '#666'],
  })

  const onSubmit = async () => {
    try {
      setIsLoading(true)
      setIsSubmitting(true)

      navigation.navigate('AddTrampoLocal')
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
        <Text>Enviando...</Text>
      </View>
    )
  }

  return (
    <SafeAreaView style={styles.safeAreaViewStyle} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.inner}>
          <Text style={styles.title}>Informações de valores</Text>
          <Text style={styles.subTitle}>Informe a diária e as taxas</Text>

          <Animated.View
            style={[
              styles.containerInput,
              {
                borderWidth: animatedDiaria.interpolate({
                  inputRange: [0, 1],
                  outputRange: [1.5, 2.5],
                }),
                borderColor: animatedDiaria.interpolate({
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
                  transform: [{ translateY: translateYDiaria }],
                  fontSize: fontSizeDiaria,
                  color: labelColorDiaria,
                  paddingHorizontal: 4,
                },
              ]}
            >
              Diária
            </Animated.Text>
            <CurrencyInputBRL
              value={diaria}
              onChangeValue={setDiaria}
              style={styles.input}
              onFocus={handleFocusDiaria}
              onBlur={handleBlurDiaria}
            />
          </Animated.View>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              gap: 24,
            }}
          >
            <View style={{ flex: 1 }}>
              <Animated.View
                style={[
                  styles.containerInput,
                  {
                    borderWidth: animatedTaxaMin.interpolate({
                      inputRange: [0, 1],
                      outputRange: [1.5, 2.5],
                    }),
                    borderColor: animatedTaxaMin.interpolate({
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
                      transform: [{ translateY: translateYTaxaMin }],
                      fontSize: fontSizeTaxaMin,
                      color: labelColorTaxaMin,
                      paddingHorizontal: 4,
                    },
                  ]}
                >
                  Taxa Min.
                </Animated.Text>
                <CurrencyInputBRL
                  value={taxaMinima}
                  onChangeValue={setTaxaMin}
                  style={styles.input}
                  onFocus={handleFocusTaxaMin}
                  onBlur={handleBlurTaxaMin}
                />
              </Animated.View>
            </View>
            <View style={{ flex: 1 }}>
              <Animated.View
                style={[
                  styles.containerInput,
                  {
                    borderWidth: animatedTaxaMax.interpolate({
                      inputRange: [0, 1],
                      outputRange: [1.5, 2.5],
                    }),
                    borderColor: animatedTaxaMax.interpolate({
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
                      transform: [{ translateY: translateYTaxaMax }],
                      fontSize: fontSizeTaxaMax,
                      color: labelColorTaxaMax,
                      paddingHorizontal: 4,
                    },
                  ]}
                >
                  Taxa Max.
                </Animated.Text>
                <CurrencyInputBRL
                  value={taxaMaxima}
                  onChangeValue={setTaxaMax}
                  style={styles.input}
                  onFocus={handleFocusTaxaMax}
                  onBlur={handleBlurTaxaMax}
                />
              </Animated.View>
            </View>
          </View>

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

export default AddTrampoValoresScreen
