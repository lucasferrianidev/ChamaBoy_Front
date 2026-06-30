import { useEffect, useState } from 'react'
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import DateTimePickerModal from 'react-native-modal-datetime-picker'
import { SafeAreaView } from 'react-native-safe-area-context'
import useNewTrampoContext from '../../context/useNewTramposContext'
import { useIsFocused, useRoute } from '@react-navigation/native'
import { AnimatedInputWrapper } from '../../components/CBInputs/AnimatedInputWrapper'

const AddTrampoHorariosScreen = ({ navigation }) => {
  const {
    data,
    horarioInicio,
    horarioFim,
    setData,
    setHorarioInicio,
    setHorarioFim,
  } = useNewTrampoContext()

  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    setIsLoading(false)
  }, [])

  // const route = useRoute()
  // useEffect(() => {
  //   if (!route.params?.trampoId) return
  //   carregarTrampo(route.params.trampoId)
  // }, [route.params?.trampoId])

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

      navigation.push('AddTrampoValores')
    } catch (error) {
      setIsLoading(false)
      console.log(`error onSubmit ${error}`)
      throw error
    } finally {
      setIsSubmitting(false)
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
          <Text style={styles.title}>Informações de horários</Text>
          <Text style={styles.subTitle}>
            Informe a data do trampo e os horários
          </Text>

          <AnimatedInputWrapper
            label="Data"
            type="date"
            value={data}
            onChangeValue={setData}
            emptyState={new Date()}
            initialState={new Date()}
            touchable={true}
            onSelect={(text) => {
              setData(text)
            }}
          >
            {({ onFocus, onBlur, isVisible, onConfirm }) => (
              <>
                <TextInput
                  style={styles.input}
                  value={data ? data.toLocaleDateString('pt-BR') : ''}
                  onFocus={onFocus}
                  onPress={onFocus}
                  onBlur={onBlur}
                  editable={false}
                />
                <DateTimePickerModal
                  date={data ?? new Date()}
                  isVisible={isVisible}
                  mode="date"
                  onConfirm={(date) => onConfirm(date)}
                  onCancel={onBlur}
                />
              </>
            )}
          </AnimatedInputWrapper>

          <View style={styles.innerWrapper}>
            <AnimatedInputWrapper
              label="Hora Início"
              type="date"
              value={horarioInicio}
              onChangeValue={setHorarioInicio}
              emptyState={new Date()}
              initialState={new Date()}
              touchable={true}
              touchableFlex={true}
              onSelect={(text) => {
                setHorarioInicio(text)
              }}
            >
              {({ onFocus, onBlur, isVisible, onConfirm }) => (
                <>
                  <TextInput
                    style={styles.input}
                    value={
                      horarioInicio
                        ? horarioInicio.toLocaleTimeString('pt-BR', {
                            hour: '2-digit',
                            minute: '2-digit',
                            hour12: false,
                          })
                        : ''
                    }
                    onFocus={onFocus}
                    onPress={onFocus}
                    onBlur={onBlur}
                    editable={false}
                  />
                  <DateTimePickerModal
                    date={horarioInicio ?? new Date()}
                    isVisible={isVisible}
                    mode="time"
                    onConfirm={(time) => onConfirm(time)}
                    // onConfirm={(time) =>
                    //   onConfirm(
                    //     time.toLocaleTimeString('pt-BR', {
                    //       hour: '2-digit',
                    //       minute: '2-digit',
                    //       hour12: false,
                    //     }),
                    //   )
                    // }
                    onCancel={onBlur}
                  />
                </>
              )}
            </AnimatedInputWrapper>

            <AnimatedInputWrapper
              label="Hora Fim"
              type="date"
              value={horarioFim}
              onChangeValue={setHorarioFim}
              emptyState={new Date()}
              initialState={new Date()}
              touchable={true}
              touchableFlex={true}
              onSelect={(text) => {
                setHorarioFim(text)
              }}
            >
              {({ onFocus, onBlur, isVisible, onConfirm }) => (
                <>
                  <TextInput
                    style={styles.input}
                    value={
                      horarioFim
                        ? horarioFim.toLocaleTimeString('pt-BR', {
                            hour: '2-digit',
                            minute: '2-digit',
                            hour12: false,
                          })
                        : ''
                    }
                    onFocus={onFocus}
                    onPress={onFocus}
                    onBlur={onBlur}
                    editable={false}
                  />
                  <DateTimePickerModal
                    date={horarioFim ?? new Date()}
                    isVisible={isVisible}
                    mode="time"
                    onConfirm={(time) => onConfirm(time)}
                    // onConfirm={(time) =>
                    //   onConfirm(
                    //     time.toLocaleTimeString('pt-BR', {
                    //       hour: '2-digit',
                    //       minute: '2-digit',
                    //       hour12: false,
                    //     }),
                    //   )
                    // }
                    onCancel={onBlur}
                  />
                </>
              )}
            </AnimatedInputWrapper>
          </View>

          <TouchableOpacity
            onPress={onSubmit}
            disabled={!(data && horarioInicio && horarioFim)}
            style={[
              styles.buttonEntrar,
              !(data && horarioInicio && horarioFim) &&
                styles.buttonEntrarDesabilitado,
            ]}
          >
            <Text
              style={[
                styles.buttonText,
                !(data && horarioInicio && horarioFim) &&
                  styles.buttonTextDesabilitado,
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

export default AddTrampoHorariosScreen
