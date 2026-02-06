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
import useLoginContext from '../../context/useLoginContext'
import { AnimatedInputWrapper } from '../../components/CBInputs/AnimatedInputWrapper'

const SignupScreen = ({ navigation }) => {
  const { cadastraUserName, phoneNumber } = useLoginContext()

  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [nomePreenchido, setNomePreenchido] = useState(false)
  const [emailValido, setEmailValido] = useState(false)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  useEffect(() => {
    setIsLoading(false)
  }, [])

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  function isValidEmail(data) {
    return emailRegex.test(data)
  }

  const handleEmail = (data) => {
    setEmailValido(isValidEmail(data))
    setEmail(data)
  }

  const handleName = (data) => {
    setName(data)
    setNomePreenchido(data.length > 0 ? true : false)
  }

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

          <AnimatedInputWrapper
            label="Nome"
            value={name}
            onChangeValue={setName}
            emptyState={''}
            initialState={''}
            onSelect={(text) => {
              setName(text)
            }}
          >
            {({ onFocus, onBlur }) => (
              <>
                <TextInput
                  style={styles.input}
                  value={name}
                  onChangeText={handleName}
                  onFocus={onFocus}
                  onBlur={onBlur}
                  touchable={false}
                />
              </>
            )}
          </AnimatedInputWrapper>
          <AnimatedInputWrapper
            type="email"
            label="E-mail"
            value={email}
            onChangeValue={setEmail}
            emptyState={''}
            initialState={''}
            onSelect={(text) => {
              setEmail(text)
            }}
          >
            {({ onFocus, onBlur }) => (
              <>
                <TextInput
                  style={styles.input}
                  value={email}
                  onChangeText={handleEmail}
                  onFocus={onFocus}
                  onBlur={onBlur}
                  touchable={false}
                />
              </>
            )}
          </AnimatedInputWrapper>

          <TouchableOpacity
            onPress={onSubmit}
            disabled={!nomePreenchido || !emailValido}
            style={[
              styles.buttonEntrar,
              (!nomePreenchido || !emailValido) &&
                styles.buttonEntrarDesabilitado,
            ]}
          >
            <Text
              style={[
                styles.buttonText,
                (!nomePreenchido || !emailValido) &&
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
