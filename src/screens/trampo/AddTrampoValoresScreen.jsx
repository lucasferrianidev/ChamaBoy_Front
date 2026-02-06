import { useEffect, useState } from 'react'
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import useNewTrampoContext from '../../context/useNewTramposContext'
import CurrencyInputBRL from '../../components/CBInputs/CurrencyInputBRL'
import { useIsFocused } from '@react-navigation/native'
import { AnimatedInputWrapper } from '../../components/CBInputs/AnimatedInputWrapper'

const AddTrampoValoresScreen = ({ navigation }) => {
  const {
    diaria,
    taxaMinima,
    taxaMaxima,
    setDiaria,
    setTaxaMinima,
    setTaxaMaxima,
  } = useNewTrampoContext()

  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [valoresPreenchidos, setValoresPreenchidos] = useState(false)

  useEffect(() => {
    setIsLoading(false)
  }, [])

  useEffect(() => {
    setValoresPreenchidos(diaria > 0 && taxaMinima > 0 && taxaMaxima > 0)
  }, [diaria, taxaMinima, taxaMaxima])

  const isFocused = useIsFocused()

  useEffect(() => {
    if (isFocused) {
      setIsLoading(false)
    }
  }, [isFocused])

  const onSubmit = async () => {
    try {
      setIsLoading(true)
      setIsSubmitting(true)

      navigation.navigate('AddTrampoLocal')
      setIsLoading(false)
      setIsSubmitting(false)
    } catch (error) {
      setIsLoading(false)
      console.log(`error onSubmit ${error}`)
      throw error
    } finally {
      setIsLoading(false)
      setIsSubmitting(false)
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

          <AnimatedInputWrapper
            label="Diária"
            value={diaria}
            onChangeValue={setDiaria}
            emptyState={''}
            initialState={'R$ 0,00'}
            onSelect={(text) => {
              setDiaria(text)
            }}
          >
            {({ onFocus, onBlur }, ref) => (
              <CurrencyInputBRL
                ref={ref}
                value={diaria}
                onChangeValue={setDiaria}
                style={styles.input}
                onFocus={onFocus}
                onBlur={onBlur}
                touchable={false}
              />
            )}
          </AnimatedInputWrapper>

          <View style={styles.innerWrapper}>
            <View style={{ flex: 1 }}>
              <AnimatedInputWrapper
                label="Taxa Min."
                value={taxaMinima}
                onChangeValue={setTaxaMinima}
                emptyState={''}
                initialState={'R$ 0,00'}
                onSelect={(text) => {
                  setTaxaMinima(text)
                }}
              >
                {({ onFocus, onBlur }, ref) => (
                  <CurrencyInputBRL
                    ref={ref}
                    value={taxaMinima}
                    onChangeValue={setTaxaMinima}
                    style={styles.input}
                    onFocus={onFocus}
                    onBlur={onBlur}
                    touchable={false}
                  />
                )}
              </AnimatedInputWrapper>
            </View>
            <View style={{ flex: 1 }}>
              <AnimatedInputWrapper
                label="Taxa Max."
                value={taxaMaxima}
                onChangeValue={setTaxaMaxima}
                emptyState={''}
                initialState={'R$ 0,00'}
                onSelect={(text) => {
                  setTaxaMaxima(text)
                }}
              >
                {({ onFocus, onBlur }, ref) => (
                  <CurrencyInputBRL
                    ref={ref}
                    value={taxaMaxima}
                    onChangeValue={setTaxaMaxima}
                    style={styles.input}
                    onFocus={onFocus}
                    onBlur={onBlur}
                    touchable={false}
                  />
                )}
              </AnimatedInputWrapper>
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
                !valoresPreenchidos && styles.buttonTextDesabilitado,
              ]}
            >
              {isSubmitting ? 'Carregando...' : 'Continuar'}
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
  innerWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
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
  buttonTextDesabilitado: {
    color: '#242020',
    fontWeight: 'bold',
  },
  buttonEntrarDesabilitado: {
    backgroundColor: '#9b8787',
    opacity: 0.6,
  },
})

export default AddTrampoValoresScreen
