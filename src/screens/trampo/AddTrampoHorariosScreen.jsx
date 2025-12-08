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
import DateTimePickerModal from 'react-native-modal-datetime-picker'
import { SafeAreaView } from 'react-native-safe-area-context'
import useNewTrampoContext from '../../context/useNewTramposContext'
import { useIsFocused } from '@react-navigation/native'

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

  const [isFocusedData, setIsFocusedData] = useState(false)
  const [isFocusedHorarioInicio, setIsFocusedHorarioInicio] = useState(false)
  const [isFocusedHorarioFim, setIsFocusedHorarioFim] = useState(false)

  // const [isFillData, setIsFillData] = useState(false)
  // const [isFillHorarioInicio, setIsFillHorarioInicio] = useState(false)
  // const [isFillHorarioFim, setIsFillHorarioFim] = useState(false)

  const [isVisibleData, setIsVisibleData] = useState(false)
  const [isVisibleHoraInicio, setIsVisibleHoraInicio] = useState(false)
  const [isVisibleHoraFim, setIsVisibleHoraFim] = useState(false)

  const animatedData = useRef(new Animated.Value(data ? 1 : 0)).current
  const animatedHorarioInicio = useRef(
    new Animated.Value(horarioInicio ? 1 : 0),
  ).current
  const animatedHorarioFim = useRef(
    new Animated.Value(horarioFim ? 1 : 0),
  ).current

  const INPUT_FONT_SIZE = 22
  const LABEL_FONT_SIZE = 22
  const TOP_PADDING = -20
  const LEFT_PADDING = 10

  const initialLabelY = 0
  const finalLabelY = TOP_PADDING - LABEL_FONT_SIZE / 2 - 2

  const animateDataTo = (toValue) => {
    Animated.timing(animatedData, {
      toValue,
      duration: 170,
      useNativeDriver: false,
    }).start()
  }
  const animateHorarioInicioTo = (toValue) => {
    Animated.timing(animatedHorarioInicio, {
      toValue,
      duration: 170,
      useNativeDriver: false,
    }).start()
  }
  const animateHorarioFimTo = (toValue) => {
    Animated.timing(animatedHorarioFim, {
      toValue,
      duration: 170,
      useNativeDriver: false,
    }).start()
  }

  useEffect(() => {
    setIsLoading(false)
  }, [])

  useEffect(() => {
    if (data) animateDataTo(1)
    else if (!isFocusedData) animateDataTo(0)
  }, [data, isFocusedData])

  useEffect(() => {
    if (horarioInicio) animateHorarioInicioTo(1)
    else if (!isFocusedHorarioInicio) animateHorarioInicioTo(0)
  }, [horarioInicio, isFocusedHorarioInicio])

  useEffect(() => {
    if (horarioFim) animateHorarioFimTo(1)
    else if (!isFocusedHorarioFim) animateHorarioFimTo(0)
  }, [horarioFim, isFocusedHorarioFim])

  const isFocused = useIsFocused()

  useEffect(() => {
    if (isFocused) {
      setIsLoading(false)
    }
  }, [isFocused])

  const handleFocusData = () => {
    setIsFocusedData(true)
    setIsVisibleData(true)
    animateDataTo(1)
  }

  const handleFocusHorarioInicio = () => {
    setIsFocusedHorarioInicio(true)
    setIsVisibleHoraInicio(true)
    animateHorarioInicioTo(1)
  }

  const handleFocusHorarioFim = () => {
    setIsFocusedHorarioFim(true)
    setIsVisibleHoraFim(true)
    animateHorarioFimTo(1)
  }

  const handleBlurData = () => {
    setIsFocusedData(false)
    if (!data) animateDataTo(0)
  }

  const handleBlurHorarioInicio = () => {
    setIsFocusedHorarioInicio(false)
    if (!horarioInicio) animateHorarioInicioTo(0)
  }

  const handleBlurHorarioFim = () => {
    setIsFocusedHorarioFim(false)
    if (!horarioInicio) animateHorarioFimTo(0)
  }

  const translateYData = animatedData.interpolate({
    inputRange: [0, 1],
    outputRange: [initialLabelY, finalLabelY],
  })

  const fontSizeData = animatedData.interpolate({
    inputRange: [0, 1],
    outputRange: [INPUT_FONT_SIZE, LABEL_FONT_SIZE],
  })

  const labelColorData = animatedData.interpolate({
    inputRange: [0, 1],
    outputRange: ['#999', isFocusedData ? '#666' : '#666'],
  })

  const translateYHorarioInicio = animatedHorarioInicio.interpolate({
    inputRange: [0, 1],
    outputRange: [initialLabelY, finalLabelY],
  })

  const fontSizeHorarioInicio = animatedHorarioInicio.interpolate({
    inputRange: [0, 1],
    outputRange: [INPUT_FONT_SIZE, LABEL_FONT_SIZE],
  })

  const labelColorHorarioInicio = animatedHorarioInicio.interpolate({
    inputRange: [0, 1],
    outputRange: ['#999', isFocusedHorarioInicio ? '#666' : '#666'],
  })

  const translateYHorarioFim = animatedHorarioFim.interpolate({
    inputRange: [0, 1],
    outputRange: [initialLabelY, finalLabelY],
  })

  const fontSizeHorarioFim = animatedHorarioFim.interpolate({
    inputRange: [0, 1],
    outputRange: [INPUT_FONT_SIZE, LABEL_FONT_SIZE],
  })

  const labelColorHorarioFim = animatedHorarioFim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#999', isFocusedHorarioInicio ? '#666' : '#666'],
  })

  const onSubmit = async () => {
    try {
      setIsLoading(true)
      setIsSubmitting(true)

      navigation.push('AddTrampoValores')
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
          <Text style={styles.title}>Informações de horários</Text>
          <Text style={styles.subTitle}>
            Informe a data do trampo e os horários
          </Text>

          <TouchableOpacity onPress={handleFocusData}>
            <Animated.View
              style={[
                styles.containerInput,
                {
                  borderWidth: animatedData.interpolate({
                    inputRange: [0, 1],
                    outputRange: [1.5, 2.5],
                  }),
                  borderColor: animatedData.interpolate({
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
                    transform: [{ translateY: translateYData }],
                    fontSize: fontSizeData,
                    color: labelColorData,
                    paddingHorizontal: 4,
                  },
                ]}
              >
                Data
              </Animated.Text>
              <TextInput
                style={styles.input}
                value={data ? data.toLocaleDateString() : ''}
                onFocus={handleFocusData}
                onPress={handleFocusData}
                onBlur={handleBlurData}
                editable={false}
              />
              <DateTimePickerModal
                date={data ?? new Date()}
                isVisible={isVisibleData}
                mode="date"
                onConfirm={(date) => {
                  setData(date)
                  setIsVisibleData(false)
                }}
                onCancel={() => setIsVisibleData(false)}
              />
            </Animated.View>
          </TouchableOpacity>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              gap: 24,
            }}
          >
            <TouchableOpacity
              style={{ flex: 1 }}
              onPress={handleFocusHorarioInicio}
            >
              <Animated.View
                style={[
                  styles.containerInput,
                  {
                    flex: 1,
                    borderWidth: animatedHorarioInicio.interpolate({
                      inputRange: [0, 1],
                      outputRange: [1.5, 2.5],
                    }),
                    borderColor: animatedHorarioInicio.interpolate({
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
                      transform: [{ translateY: translateYHorarioInicio }],
                      fontSize: fontSizeHorarioInicio,
                      color: labelColorHorarioInicio,
                      paddingHorizontal: 4,
                    },
                  ]}
                >
                  Começa às
                </Animated.Text>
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
                  onChangeText={(text) => {
                    setHorarioInicio(text)
                    // setIsFillHorarioInicio(true)
                  }}
                  onFocus={handleFocusHorarioInicio}
                  onPress={handleFocusHorarioInicio}
                  onBlur={handleBlurHorarioInicio}
                  editable={false}
                  pointerEvents="none"
                />
                <DateTimePickerModal
                  editable={false}
                  date={horarioInicio ?? new Date()}
                  isVisible={isVisibleHoraInicio}
                  mode="time"
                  onConfirm={(resp) => {
                    setIsVisibleHoraInicio(false)
                    setHorarioInicio(resp)
                  }}
                  onCancel={() => setIsVisibleHoraInicio(false)}
                />
              </Animated.View>
            </TouchableOpacity>
            <TouchableOpacity
              style={{ flex: 1 }}
              onPress={handleFocusHorarioFim}
            >
              <Animated.View
                style={[
                  styles.containerInput,
                  {
                    borderWidth: animatedHorarioFim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [1.5, 2.5],
                    }),
                    borderColor: animatedHorarioFim.interpolate({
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
                      transform: [{ translateY: translateYHorarioFim }],
                      fontSize: fontSizeHorarioFim,
                      color: labelColorHorarioFim,
                      paddingHorizontal: 4,
                    },
                  ]}
                >
                  Termina às
                </Animated.Text>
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
                  onChangeText={(text) => {
                    setHorarioFim(text)
                    // setIsFillHorarioFim(true)
                  }}
                  onFocus={handleFocusHorarioFim}
                  onPress={handleFocusHorarioFim}
                  onBlur={handleBlurHorarioFim}
                  editable={false}
                  pointerEvents="none"
                />
                <DateTimePickerModal
                  editable={false}
                  date={horarioFim ?? new Date()}
                  isVisible={isVisibleHoraFim}
                  mode="time"
                  onConfirm={(resp) => {
                    setIsVisibleHoraFim(false)
                    setHorarioFim(resp)
                  }}
                  onCancel={() => setIsVisibleHoraFim(false)}
                />
              </Animated.View>
            </TouchableOpacity>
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
            <Text style={[styles.buttonText]}>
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
    // flexGrow: 1,
    // marginVertical: 8,
    // paddingTop: 14,
    // paddingBottom: 6,
    // alignItems: 'center',
    borderRadius: 8,
    marginVertical: 10,
    paddingTop: 3,
    paddingBottom: 3,
    paddingHorizontal: 6, // espaço interno para texto e label
    backgroundColor: '#fff',
  },
  input: {
    // borderWidth: 0,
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
  textError: {
    color: '#800000',
  },
  buttonDate: {
    // width: '100%',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 0,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
  },
})

export default AddTrampoHorariosScreen
