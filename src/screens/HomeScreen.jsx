import { useEffect } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import useLoginContext from '../context/useLoginContext';

export default function HomeScreen({ navigation }) {
  const { isTokenValid, logout, token, getToken } = useLoginContext();

  useEffect(() => {
    getToken();
  }, []);

  const entrar = () => {
    if (token && isTokenValid(token)) {
      navigation.navigate('Tabs');
    } else {
      logout();
      navigation.navigate('Login');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.inner}>
        <Image
          style={styles.image}
          resizeMode="cover"
          source={require('../assets/images/moto.png')}
        />
        <View style={styles.logo}>
          <Text style={styles.text}>Chama Boy!!!</Text>
          <TouchableOpacity style={styles.button} onPress={entrar}>
            <Text style={styles.buttonText}>Iniciar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  inner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: '80%',
    gap: 48,
  },
  image: {
    flex: 1,
    justifyContent: 'center',
  },
  text: {
    color: '#FFF',
    fontSize: 26,
    textAlign: 'center',
  },
  button: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 20,
    backgroundColor: '#800000',
    width: '100%',
    alignItems: 'center',
    borderRadius: 32,
    paddingVertical: 8,
    textAlign: 'center',
  },
  logo: {
    position: 'absolute',
    gap: 16,
    width: '90%',
    justifyContent: 'center',
  },
});
