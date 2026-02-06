import { useEffect, useState } from 'react'
import {
  ActivityIndicator,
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
import { AnimatedInputWrapper } from '../../components/CBInputs/AnimatedInputWrapper'

const AddTrampoLocalScreen = ({ navigation }) => {
  const { local, codIbge, setLocal } = useNewTrampoContext()

  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [valoresPreenchidos, setValoresPreenchidos] = useState(false)

  const isFocused = useIsFocused()

  useEffect(() => {
    setIsLoading(false)
  }, [])

  useEffect(() => {
    if (isFocused) {
      setIsLoading(false)
    }
  }, [isFocused])

  useEffect(() => {
    setValoresPreenchidos(local && codIbge)
  }, [local, codIbge])

  const onSubmit = async () => {
    try {
      setIsLoading(true)
      setIsSubmitting(true)

      navigation.push('AddTrampoOutros')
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
        <Text>Carregando...</Text>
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

          <AnimatedInputWrapper
            label="Estabelecimento"
            value={local}
            onChangeValue={setLocal}
            emptyState={''}
            initialState={''}
            onSelect={(text) => {
              setLocal(text)
            }}
          >
            {({ onFocus, onBlur }) => (
              <>
                <TextInput
                  style={styles.input}
                  value={local}
                  onChangeText={(text) => {
                    setLocal(text)
                  }}
                  onFocus={onFocus}
                  onBlur={onBlur}
                  touchable={false}
                />
              </>
            )}
          </AnimatedInputWrapper>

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
                !valoresPreenchidos && styles.buttonTextDesabilitado,
              ]}
            >
              {isSubmitting ? 'Publicando...' : 'Continuar'}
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

export default AddTrampoLocalScreen
