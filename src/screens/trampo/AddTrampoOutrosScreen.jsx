import { useEffect, useState } from 'react'
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Switch,
  TextInput,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import useNewTrampoContext from '../../context/useNewTramposContext'
import { useIsFocused } from '@react-navigation/native'
import { AnimatedInputWrapper } from '../../components/CBInputs/AnimatedInputWrapper'
import useTrampoContext from '../../context/useTramposContext'

const AddTrampoOutrosScreen = ({ navigation }) => {
  const {
    criaNovoTrampo,
    precisaBag,
    setPrecisaBag,
    precisaInternet,
    setPrecisaInternet,
    janta,
    setJanta,
    temJanta,
    setTemJanta,
    atualizarTrampo,
  } = useNewTrampoContext()

  const { trampo } = useTrampoContext()

  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [valoresPreenchidos, setValoresPreenchidos] = useState(false)

  const isFocused = useIsFocused()

  useEffect(() => {
    if (isFocused) {
      setIsLoading(false)
    }
  }, [isFocused])

  useEffect(() => {
    setValoresPreenchidos(!temJanta || (temJanta && janta))
  }, [temJanta, janta])

  const onSubmit = async () => {
    try {
      setIsLoading(true)
      setIsSubmitting(true)

      if (trampo.id) {
        await atualizarTrampo()
          .then(() => {
            navigation.reset({
              index: 0,
              routes: [{ name: 'Tabs', params: { screen: 'MeusTrampos' } }],
            })
          })
          .catch((erro) => {
            throw new Error('Erro ao atualizar o trampo', erro)
          })
          .finally(() => {
            setIsLoading(false)
            setIsSubmitting(false)
            return
          })
      } else {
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
      }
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
          <Text style={styles.title}>Outros</Text>
          <Text style={styles.subTitle}>Informe outras opções</Text>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              alignContent: 'space-around',
            }}
          >
            <Text style={{ flex: 8, fontSize: 22 }}>Tem janta?</Text>

            <Switch
              style={{ flex: 2 }}
              value={temJanta}
              onValueChange={(tem) => setTemJanta(tem)}
            />
          </View>

          {temJanta && (
            <AnimatedInputWrapper
              label="Janta"
              value={janta}
              onChangeValue={setJanta}
              emptyState={''}
              initialState={''}
              onSelect={(text) => {
                setJanta(text)
              }}
            >
              {({ onFocus, onBlur }) => (
                <>
                  <TextInput
                    style={styles.input}
                    value={janta}
                    onChangeText={(text) => {
                      setJanta(text)
                    }}
                    onFocus={onFocus}
                    onBlur={onBlur}
                    touchable={false}
                  />
                </>
              )}
            </AnimatedInputWrapper>
          )}

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              alignContent: 'space-around',
            }}
          >
            <Text style={{ flex: 8, fontSize: 22 }}>Precisa de BAG?</Text>

            <Switch
              style={{ flex: 2 }}
              value={precisaBag}
              onValueChange={(precisa) => setPrecisaBag(precisa)}
            />
          </View>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              alignContent: 'space-around',
            }}
          >
            <Text style={{ flex: 8, fontSize: 22 }}>Precisa de Internet?</Text>

            <Switch
              style={{ flex: 2 }}
              value={precisaInternet}
              onValueChange={(precisa) => setPrecisaInternet(precisa)}
            />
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
              {isSubmitting ? 'Publicando...' : 'Publicar'}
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

export default AddTrampoOutrosScreen
