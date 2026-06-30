import React, { useState, useEffect } from 'react'
import {
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  View,
} from 'react-native'
import Header from '../../components/FlatList/Header'
import Empty from '../../components/FlatList/Empty'
import useNewTrampoContext from '../../context/useNewTramposContext'
import { AnimatedInputWrapper } from './AnimatedInputWrapper'
import useTrampoContext from '../../context/useTramposContext'

export default function CidadeAutocomplete() {
  const [sugestoes, setSugestoes] = useState([])
  const [filtrando, setFiltrando] = useState(true)

  const { cidade, setCidade, setCodIbge } = useNewTrampoContext()
  const { todasCidades } = useTrampoContext()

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

  const filtrarCidades = (texto) => {
    const normalizado = texto
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()

      console.log('todasCidades:', todasCidades)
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

  return (
    <>
      <AnimatedInputWrapper
        label="Cidade"
        value={cidade}
        onChangeValue={setCidade}
        emptyState={''}
        initialState={''}
        onSelect={(text) => {
          setCidade(text)
        }}
      >
        {({ onFocus, onBlur }) => (
          <>
            <TextInput
              style={styles.input}
              value={cidade}
              onChangeText={(text) => {
                setCidade(text)
              }}
              onFocus={onFocus}
              onBlur={onBlur}
              touchable={false}
            />
          </>
        )}
      </AnimatedInputWrapper>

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
