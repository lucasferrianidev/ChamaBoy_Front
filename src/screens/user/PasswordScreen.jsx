import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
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
    phoneNumber: yup.string().max(11).required('Digite o número de celular'),
    password: yup.string().required('Digite a senha'),
  })
  .required();

const LoginScreen = ({ navigation }) => {
  const { efetuaLogin } = useLoginContext();
  const phoneNumberRef = useRef(null);

  const [isLoading, setIsLoading] = useState(true);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      phoneNumber: '',
      password: '',
    },
  });

  useEffect(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      phoneNumberRef.current.focus();
    }
  }, [isLoading]);

  const onSubmit = async usuario => {
    try {
      setIsLoading(true);
      await efetuaLogin(usuario)
        .then(() => {
          navigation.navigate('Tabs');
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
        <Text>Entrando...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeAreaViewStyle} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.inner}>
          <Text style={styles.title}>Login</Text>
          <Controller
            control={control}
            name="phoneNumber"
            render={({ field: { onChange, onBlur, value } }) => (
              <>
                <TextInput
                  ref={phoneNumberRef}
                  placeholder="Celular"
                  autoComplete="cc-number"
                  keyboardType="number-pad"
                  maxLength={11}
                  onBlur={onBlur}
                  onChangeText={text => {
                    const onlyNums = text.replace(/[^0-9]/g, '');
                    onChange(onlyNums);
                  }}
                  value={value}
                  textContentType="telephoneNumber"
                  style={styles.controles}
                  importantForAutofill="yes"
                />
                {errors.local && (
                  <Text style={styles.textError}>{errors.local.message}</Text>
                )}
              </>
            )}
          />
          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <>
                <TextInput
                  placeholder="Senha"
                  autoCapitalize="words"
                  keyboardType="default"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  style={styles.controles}
                />
                {errors.horarioInicio && (
                  <Text style={styles.textError}>
                    {errors.horarioInicio.message}
                  </Text>
                )}
              </>
            )}
          />
          <TouchableOpacity
            onPress={handleSubmit(onSubmit)}
            disabled={isSubmitting}
            style={styles.buttonEntrar}
          >
            <Text style={styles.buttonText}>
              {isSubmitting ? 'Entrando...' : 'Entrar'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('signup')}
            style={styles.buttonSignUp}
          >
            <Text style={styles.buttonText}>{'Cadastre-se'}</Text>
          </TouchableOpacity>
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
    color: '#FFF',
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

export default LoginScreen;
