import React, { useState, useEffect, useRef } from 'react'
import {
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Animated,
  View,
} from 'react-native'
import Header from '../../components/FlatList/Header'
import Empty from '../../components/FlatList/Empty'
import useNewTrampoContext from '../../context/useNewTramposContext'
import useLoginContext from '../../context/useLoginContext'

export default function CidadeAutocomplete(onChangeText, onBlur, value) {
  const [isFocusedCidade, setIsFocusedCidade] = useState(false)
  const [sugestoes, setSugestoes] = useState([])
  const [filtrando, setFiltrando] = useState(true)

  const { cidade, setCidade, setCodIbge, todasCidades } = useNewTrampoContext()
  const { ufDispositivo } = useLoginContext()

  const animatedCidade = useRef(new Animated.Value(cidade ? 1 : 0)).current

  const INPUT_FONT_SIZE = 22
  const LABEL_FONT_SIZE = 22
  const TOP_PADDING = -20
  const LEFT_PADDING = 10

  const initialLabelY = 0
  const finalLabelY = TOP_PADDING - LABEL_FONT_SIZE / 2 - 2

  useEffect(() => {
    if (cidade) animateToCidade(1)
    else if (!isFocusedCidade) animateToCidade(0)
  }, [cidade, isFocusedCidade])

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (cidade.length >= 2 && filtrando) filtrarCidades(cidade)
      else {
        setSugestoes([])
        setFiltrando(true)
      }
    }, 300)

    return () => clearTimeout(timeout)
  }, [cidade])

  // function ordenarMunicipios(municipios, ufDoDispositivo) {
  //   setIsLoading(true)
  //   console.log('antes da ordenacao', new Date().toLocaleTimeString())
  //   const municipiosOrdenados = municipios.sort((a, b) => {
  //     const aEhDaUF = a.uf === ufDoDispositivo
  //     const bEhDaUF = b.uf === ufDoDispositivo

  //     // 1️⃣ Prioriza cidades da UF do dispositivo
  //     if (aEhDaUF && !bEhDaUF) return -1
  //     if (!aEhDaUF && bEhDaUF) return 1

  //     // 2️⃣ Se ambos são da UF do dispositivo → ordena por cidade
  //     if (aEhDaUF && bEhDaUF) {
  //       return a.cidade.localeCompare(b.cidade)
  //     }

  //     // 3️⃣ Se nenhum é da UF do dispositivo → ordena por UF
  //     if (a.uf !== b.uf) {
  //       return a.uf.localeCompare(b.uf)
  //     }

  //     // 4️⃣ Se UF é igual → ordena por cidade da cidade
  //     return a.cidade.localeCompare(b.cidade)
  //   })
  //   console.log('depois da ordenacao', new Date().toLocaleTimeString())
  //   setIsLoading(false)
  //   return municipiosOrdenados
  // }

  const animateToCidade = (toValue) => {
    Animated.timing(animatedCidade, {
      toValue,
      duration: 170,
      useNativeDriver: false,
    }).start()
  }

  // async function getLocation() {
  //   const hasPermission = await requestPermission()

  //   if (!hasPermission) return

  //   Geolocation.getCurrentPosition(
  //     (position) => {
  //       console.log('position', position)
  //     },
  //     (error) => {
  //       console.log(error)
  //     },
  //     { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
  //   )
  // }

  // async function requestPermission() {
  //   if (Platform.OS === 'ios') {
  //     return true
  //   }

  //   const granted = await PermissionsAndroid.request(
  //     PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
  //   )

  //   console.log('granted', granted)

  //   return granted === PermissionsAndroid.RESULTS.GRANTED
  // }

  // const carregarCidades = async () => {
  //   try {
  //     const response = await fetch(
  //       `https://servicodados.ibge.gov.br/api/v1/localidades/municipios`,
  //     )
  //     const data = await response.json()

  //     const municipios = data.map((c) => ({
  //       codIbge: c.id,
  //       cidade: c.nome.normalize('NFD').replace(/[\u0300-\u036f]/g, ''),
  //       uf: c.microrregiao?.mesorregiao?.UF?.sigla || '',
  //     }))

  //     setTodasCidades(ordenarMunicipios(municipios, 'SP'))
  //   } catch (error) {
  //     console.error('Erro ao carregar cidades:', error)
  //   } finally {
  //     // setCarregando(false)
  //   }
  // }

  const filtrarCidades = (texto) => {
    const normalizado = texto
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()

    const filtradas = todasCidades
      .filter((city) => city.municipio.toLowerCase().startsWith(normalizado))
      .slice(0, 10)

    setSugestoes(filtradas)
  }

  const handleSelectCidade = (cidadeSelecionada) => {
    setFiltrando(false)
    setCidade(cidadeSelecionada.municipio + ' - ' + cidadeSelecionada.uf)
    setCodIbge(cidadeSelecionada.codIbge)
    setSugestoes([])
  }

  const handleFocusCidade = () => {
    setIsFocusedCidade(true)
    animateToCidade(1)
  }

  const handleBlurCidade = () => {
    setIsFocusedCidade(false)
    if (!cidade) animateToCidade(0)
  }

  const translateYCidade = animatedCidade.interpolate({
    inputRange: [0, 1],
    outputRange: [initialLabelY, finalLabelY],
  })

  const fontSizeCidade = animatedCidade.interpolate({
    inputRange: [0, 1],
    outputRange: [INPUT_FONT_SIZE, LABEL_FONT_SIZE],
  })

  const labelColorCidade = animatedCidade.interpolate({
    inputRange: [0, 1],
    outputRange: ['#999', isFocusedCidade ? '#666' : '#666'],
  })

  // if (isLoading) {
  //   return (
  //     <View
  //       style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center' }}
  //     >
  //       <ActivityIndicator size="large" color="#0000ff" />
  //       <Text>Carregando...</Text>
  //     </View>
  //   )
  // }

  return (
    <>
      <Animated.View
        style={[
          styles.containerInput,
          {
            borderWidth: animatedCidade.interpolate({
              inputRange: [0, 1],
              outputRange: [1.5, 2.5],
            }),
            borderColor: animatedCidade.interpolate({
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
              transform: [{ translateY: translateYCidade }],
              fontSize: fontSizeCidade,
              color: labelColorCidade,
              paddingHorizontal: 4,
            },
          ]}
        >
          Cidade
        </Animated.Text>
        <TextInput
          style={styles.input}
          value={cidade}
          onChangeText={(text) => {
            setCidade(text)
          }}
          onFocus={handleFocusCidade}
          onBlur={handleBlurCidade}
          maxLength={40}
        />
      </Animated.View>
      {sugestoes.length > 0 && (
        <View style={styles.listContainer}>
          <FlatList
            data={sugestoes}
            keyExtractor={(item, index) => index.toString()}
            style={styles.flatList}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.item}
                onPress={() => handleSelectCidade(item)}
              >
                <Text style={styles.itemText}>
                  {item.municipio} - {item.uf}
                </Text>
              </TouchableOpacity>
            )}
            ItemSeparatorComponent={() => (
              <View
                style={{
                  height: 2,
                  backgroundColor: '#ccc',
                  marginHorizontal: 10,
                }}
              />
            )}
            ListHeaderComponent={<Header style={{ marginBottom: 0 }} />}
            ListEmptyComponent={Empty}
          />
        </View>
      )}
    </>
  )
}

const styles = StyleSheet.create({
  containerInput: {
    borderRadius: 8,
    marginTop: 10,
    paddingTop: 3,
    paddingBottom: 3,
    paddingHorizontal: 6,
    backgroundColor: '#fff',
  },
  label: {
    position: 'absolute',
    zIndex: 10,
    backgroundColor: '#FFF',
    top: 15,
  },
  input: {
    borderRadius: 8,
    paddingTop: 12,
    paddingLeft: 12,
    paddingRight: 12,
    fontSize: 22,
    color: '#35383980',
    backgroundColor: '#fff',
  },
  listContainer: {
    backgroundColor: '#fff',
    margin: 10,
    paddingVertical: 6,
    borderRadius: 10,

    // Sombra iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,

    // Sombra Android
    elevation: 5,

    maxHeight: 250,
  },
  item: {
    padding: 10,
    paddingLeft: 15,
    paddingBottom: 10,
    marginVertical: 5,
    borderColor: '#35383980',
  },
  itemText: {
    fontSize: 20,
    color: '#35383970',
  },
  flatList: {
    maxHeight: 250,
  },
})
