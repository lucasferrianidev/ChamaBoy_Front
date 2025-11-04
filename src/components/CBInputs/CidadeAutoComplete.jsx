import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

export default function CidadeAutocomplete(onChangeText, onBlur, value) {
  //   const [uf, setUf] = useState('SP'); // Estado padrão
  const [todasCidades, setTodasCidades] = useState([]);
  //   const [texto, setTexto] = useState('');
  const [sugestoes, setSugestoes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [filtrando, setFiltrando] = useState(true);

  useEffect(() => {
    carregarCidades();
  }, []);

  const carregarCidades = async () => {
    try {
      setCarregando(true);
      const response = await fetch(
        `https://servicodados.ibge.gov.br/api/v1/localidades/municipios`,
      );
      const data = await response.json();
      const nomes = data.map(c =>
        c.nome.normalize('NFD').replace(/[\u0300-\u036f]/g, ''),
      );
      setTodasCidades(nomes);
    } catch (error) {
      console.error('Erro ao carregar cidades:', error);
    } finally {
      setCarregando(false);
    }
  };

  // Debounce manual (espera 300ms após digitar)
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (value.length >= 2 && filtrando) filtrarCidades(value);
      else {
        setSugestoes([]);
        setFiltrando(true);
      }
    }, 300);

    return () => clearTimeout(timeout);
  }, [value]);

  const filtrarCidades = texto => {
    const normalizado = texto
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();

    const filtradas = todasCidades
      .filter(cidade => cidade.toLowerCase().startsWith(normalizado))
      .slice(0, 10);

    // console.log('filtradas: ', filtradas);

    setSugestoes(filtradas);
  };

  const handleSelect = cidade => {
    setFiltrando(false);
    // setTexto(cidade);
    setSugestoes([]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Cidade:</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite sua cidade..."
        value={value}
        onChangeText={onChangeText}
        onBlur={onBlur}
      />

      {carregando ? (
        <ActivityIndicator size="small" color="#000" />
      ) : (
        <FlatList
          data={sugestoes}
          keyExtractor={(item, index) => index.toString()}
          style={styles.lista}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.item}
              onPress={() => handleSelect(item)}
            >
              <Text>{item}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  lista: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    maxHeight: 250,
  },
  item: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
});
