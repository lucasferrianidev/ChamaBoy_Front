import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { SafeAreaView } from 'react-native-safe-area-context';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import useLoginContext from '../../context/useLoginContext';

const schema = yup
  .object({
    codeNumber: yup.string().max(4).required(),
  })
  .required();

const CodeScreen = ({ navigation }) => {
  const [isLoading, setIsLoading] = useState(true);
  const { verificarCodigo } = useLoginContext();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      codeNumber: '',
    },
  });

  useEffect(() => {
    setIsLoading(false);
  }, []);

  const onSubmit = async code => {
    try {
      setIsLoading(true);
      await verificarCodigo(code)
        .then(() => {
          Alert.alert('codigo válido');
        })
        .catch(erro => {
          setIsLoading(false);
        });
    } catch (error) {
      setIsLoading(false);
      reset();
      console.log(`error onSubmit ${error}`);
      throw error;
    }
  };

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Carregando...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeAreaViewStyle} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.inner}>
          <Text style={styles.title}>Valide seu Número</Text>
          <Controller
            control={control}
            name="codeNumber"
            render={({ field: { onChange, onBlur, value } }) => (
              <>
                <TextInput
                  keyboardType="number-pad"
                  maxLength={4}
                  onBlur={onBlur}
                  onChangeText={text => {
                    const onlyNums = text.replace(/[^0-9]/g, '');
                    if (onlyNums.length === 4) handleSubmit(onSubmit);
                    else onChange(onlyNums);
                  }}
                  value={value}
                  style={styles.controles}
                />
                {errors.local && (
                  <Text style={styles.textError}>{errors.local.message}</Text>
                )}
              </>
            )}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeAreaViewStyle: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  container: {
    flex: 1,
    alignItems: 'center',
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
  title: {
    color: '#111827',
    fontSize: 26,
    textAlign: 'center',
    paddingTop: 18,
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
    height: 44,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#be0001',
  },
  buttonText: {
    color: '#FFF',
  },
  textError: {
    color: '#800000',
  },
});

export default CodeScreen;
