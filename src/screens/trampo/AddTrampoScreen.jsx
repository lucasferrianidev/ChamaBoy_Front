import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { TextInput } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { yupResolver } from '@hookform/resolvers/yup';
import { format, isToday, isTomorrow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { navigate } from '../../navigation/RootNavigation';
import * as yup from 'yup';
import useTrampoContext from '../../context/useTramposContext';
import CidadeAutocomplete from '../../components/CBInputs/CidadeAutoComplete';

const formatarMoeda = texto => {
  const numero = texto.replace(/\D/g, ''); // Remove tudo que não for número

  if (!numero) return '';

  // Divide por 100 para posicionar as casas decimais
  const valorNumerico = (parseInt(numero, 10) / 100).toFixed(2);

  // Formata no padrão brasileiro: vírgula e R$
  const [inteiro, decimal] = valorNumerico.split('.');
  const inteiroFormatado = inteiro.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  return `R$ ${inteiroFormatado},${decimal}`;
};

const schema = yup
  .object({
    local: yup.string().required('O local é obrigatório'),
    dataDoTrampo: yup.date().required('A data é obrigatório'),
    horarioInicio: yup.date().required('A hora que começa é obrigatória'),
    horarioFim: yup.date().required('A hora que termina é obrigatória'),
    diaria: yup
      .string()
      .required('Coloque a diária')
      .test('not-zero', 'O valor deve ser maior que 0', value => {
        const numeric = parseFloat(
          value.replace(/[R$\s.]/g, '').replace(',', '.'),
        );
        return numeric > 0;
      }),
    taxaMinima: yup
      .string()
      .required('Coloque a taxa mínima')
      .test('not-zero', 'O valor deve ser maior que 0', value => {
        // transforma "R$ 0,00" em número pra validar
        const numeric = parseFloat(
          value.replace(/[R$\s.]/g, '').replace(',', '.'),
        );
        return numeric > 0;
      }),
    taxaMaxima: yup
      .string()
      .required('Coloque a taxa máxima')
      .test('not-zero', 'O valor deve ser maior que 0', value => {
        // transforma "R$ 0,00" em número pra validar
        const numeric = parseFloat(
          value.replace(/[R$\s.]/g, '').replace(',', '.'),
        );
        return numeric > 0;
      }),
    cidade: yup.string().required('A cidade é obrigatória'),
  })
  .required();

const AddTrampoScreen = () => {
  const [isVisibleData, setIsVisibleData] = useState(false);
  const [isVisibleHoraInicio, setIsVisibleHoraInicio] = useState(false);
  const [isVisibleHoraFim, setIsVisibleHoraFim] = useState(false);

  const { addTrampo } = useTrampoContext();
  const navigation = useNavigation();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      local: '',
      dataDoTrampo: new Date(),
      horarioInicio: new Date(new Date().setHours(18, 0, 0, 0)),
      horarioFim: new Date(new Date().setHours(0, 0, 0, 0)),
      diaria: '',
      janta: '',
      taxaMinima: '',
      taxaMaxima: '',
    },
  });

  function capitalize(text) {
    if (!text) return '';
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  }

  const getDiaDaSemana = data => {
    if (isToday(data)) {
      return ' (Hoje)';
    } else if (isTomorrow(data)) {
      return ' (Amanhã)';
    } else {
      return ` (${capitalize(format(data, 'EEEE', { locale: ptBR }))})`;
    }
  };

  const onSubmit = data => {
    try {
      data.dataDoTrampo = format(data.dataDoTrampo, 'yyyy-MM-dd');
      data.horarioInicio = format(data.horarioInicio, 'HH:mm');
      data.horarioFim = format(data.horarioFim, 'HH:mm');
      data.diaria = parseFloat(
        data.diaria.replace(/[R$\s.]/g, '').replace(',', '.'),
      );
      data.taxaMinima = parseFloat(
        data.taxaMinima.replace(/[R$\s.]/g, '').replace(',', '.'),
      );
      data.taxaMaxima = parseFloat(
        data.taxaMaxima.replace(/[R$\s.]/g, '').replace(',', '.'),
      );

      addTrampo(data);
      reset();
      navigation.reset({
        index: 0,
        routes: [{ name: 'Tabs', params: { screen: 'MeusTrampos' } }],
      });
    } catch (error) {
      // console.log('erro ao submeter o formulário', error);
      throw error;
    }
  };

  return (
    <SafeAreaView style={styles.safeAreaViewStyle} edges={['top']}>
      <View style={styles.inner}>
        <Text style={styles.title}>Anunciar Trampo</Text>
        <Text style={styles.sectionTitle}>Informações gerais</Text>
        <Controller
          control={control}
          name="dataDoTrampo"
          render={({ field: { onChange, onBlur, value } }) => (
            <>
              <View>
                <TouchableOpacity
                  style={[
                    styles.controles,
                    styles.buttonDate,
                    styles.primeiroElemento,
                  ]}
                  onPress={() => setIsVisibleData(true)}
                >
                  <Text style={styles.label}>Data:</Text>
                  <Text style={styles.value}>
                    {value.toLocaleDateString('pt-BR', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                    })}
                    {getDiaDaSemana(value)}
                  </Text>
                </TouchableOpacity>
                <DateTimePickerModal
                  date={value}
                  isVisible={isVisibleData}
                  mode="date"
                  onConfirm={selectedDate => {
                    setIsVisibleData(false);
                    onChange(selectedDate);
                  }}
                  onCancel={() => setIsVisibleData(false)}
                />
              </View>
              {errors.dataDoTrampo && (
                <Text style={{ color: 'red' }}>
                  {errors.dataDoTrampo.message}
                </Text>
              )}
            </>
          )}
        />
        <Controller
          label={'Local'}
          control={control}
          name="local"
          render={({ field: { onChange, onBlur, value } }) => (
            <>
              <View>
                <TextInput
                  label={'Local'}
                  // placeholder="Local"
                  autoCapitalize="words"
                  keyboardType="default"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  style={[
                    styles.controles,
                    {
                      backgroundColor: errors.local ? '#FFF8F6' : 'white',
                      borderColor: errors.local ? '#C13515' : '#8C8C8C',
                    },
                  ]}
                />
              </View>
              {errors.local && (
                <Text style={{ color: 'red' }}>{errors.local.message}</Text>
              )}
            </>
          )}
        />
        <View style={styles.innerCamposDeData}>
          <Controller
            control={control}
            name="horarioInicio"
            render={({ field: { onChange, onBlur, value } }) => (
              <>
                <TouchableOpacity
                  style={[styles.controles, styles.buttonTime]}
                  onPress={() => setIsVisibleHoraInicio(true)}
                >
                  <Text style={styles.label}>Hora Início:</Text>
                  <Text style={styles.value}>
                    {value.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                      hour12: false,
                    })}
                  </Text>
                </TouchableOpacity>
                <DateTimePickerModal
                  date={value}
                  isVisible={isVisibleHoraInicio}
                  mode="time"
                  is24Hour={true}
                  onConfirm={selectedTime => {
                    setIsVisibleHoraInicio(false);
                    onChange(selectedTime);
                  }}
                  onCancel={() => setIsVisibleHoraInicio(false)}
                />

                {errors.horarioInicio && (
                  <Text style={{ color: 'red' }}>
                    {errors.horarioInicio.message}
                  </Text>
                )}
              </>
            )}
          />
          <Controller
            control={control}
            name="horarioFim"
            render={({ field: { onChange, onBlur, value } }) => (
              <>
                <TouchableOpacity
                  style={[styles.controles, styles.buttonTime]}
                  onPress={() => setIsVisibleHoraFim(true)}
                >
                  <Text style={styles.label}>Hora Fim:</Text>
                  <Text style={styles.value}>
                    {value.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                      hour12: false,
                    })}
                  </Text>
                </TouchableOpacity>
                <DateTimePickerModal
                  date={value}
                  isVisible={isVisibleHoraFim}
                  mode="time"
                  is24Hour={true}
                  onConfirm={selectedTime => {
                    setIsVisibleHoraFim(false);
                    onChange(selectedTime);
                  }}
                  onCancel={() => setIsVisibleHoraFim(false)}
                />
                {errors.horarioFim && (
                  <Text style={{ color: 'red' }}>
                    {errors.horarioFim.message}
                  </Text>
                )}
              </>
            )}
          />
        </View>
        <Controller
          control={control}
          name="diaria"
          render={({ field: { onChange, onBlur, value } }) => (
            <>
              <TextInput
                label={'Diária'}
                placeholder="R$ 0,00"
                autoCapitalize="words"
                keyboardType="default"
                onBlur={onBlur}
                onChangeText={text => onChange(formatarMoeda(text))}
                value={value}
                style={styles.controles}
              />
              {errors.diaria && (
                <Text style={{ color: 'red' }}>{errors.diaria.message}</Text>
              )}
            </>
          )}
        />
        <Controller
          control={control}
          name="janta"
          render={({ field: { onChange, onBlur, value } }) => (
            <>
              <TextInput
                label={'Janta'}
                placeholder="Janta"
                autoCapitalize="words"
                keyboardType="default"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                style={styles.controles}
              />
              {errors.janta && (
                <Text style={{ color: 'red' }}>{errors.janta.message}</Text>
              )}
            </>
          )}
        />
        <View style={styles.innerCamposDeData}>
          <Controller
            control={control}
            name="taxaMinima"
            render={({ field: { onChange, onBlur, value } }) => (
              <>
                <View style={{ flex: 1 }}>
                  <TextInput
                    label={'Taxa Mínima'}
                    placeholder="R$ 0,00"
                    autoCapitalize="words"
                    keyboardType="default"
                    onBlur={onBlur}
                    onChangeText={text => onChange(formatarMoeda(text))}
                    value={value}
                    style={styles.inputTaxa}
                  />
                  {errors.taxaMinima && (
                    <Text style={{ color: 'red' }}>
                      {errors.taxaMinima.message}
                    </Text>
                  )}
                </View>
              </>
            )}
          />
          <Controller
            control={control}
            name="taxaMaxima"
            render={({ field: { onChange, onBlur, value } }) => (
              <>
                <View style={{ flex: 1 }}>
                  <TextInput
                    label={'Taxa Máxima'}
                    placeholder="R$ 0,00"
                    autoCapitalize="words"
                    keyboardType="default"
                    onBlur={onBlur}
                    onChangeText={text => onChange(formatarMoeda(text))}
                    value={value}
                    style={styles.inputTaxa}
                  />
                  {errors.taxaMaxima && (
                    <Text style={{ color: 'red' }}>
                      {errors.taxaMaxima.message}
                    </Text>
                  )}
                </View>
              </>
            )}
          />
        </View>
        <Controller
          control={control}
          name="cidade"
          render={({ field: { onChange, onBlur, value } }) => (
            <>
              {/* <CidadeAutocomplete
                onChangeText={onChange}
                onBlur={onBlur}
                value={value}
              /> */}
              <TextInput
                label={'Cidade'}
                placeholder="Cidade"
                autoCapitalize="words"
                keyboardType="default"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                style={[styles.controles, styles.ultimoElemento]}
              />
              {errors.cidade && (
                <Text style={{ color: 'red' }}>{errors.cidade.message}</Text>
              )}
            </>
          )}
        />
        <TouchableOpacity
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
          style={styles.botaoSubmit}
        >
          <Text style={{ color: 'white' }}>
            {isSubmitting ? 'Anunciando...' : 'Anunciar'}
          </Text>
        </TouchableOpacity>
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
  },
  innerCamposDeData: {
    flexDirection: 'row',
  },
  controles: {
    borderTopEndRadius: 0,
    borderBottomEndRadius: 0,
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
    backgroundColor: '#f9f9f9',
    fontSize: 20,
  },
  buttonDate: {
    width: '100%',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
  },
  buttonTime: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
  },
  inputTaxa: {
    backgroundColor: '#FFF',
    fontSize: 20,
  },
  title: {
    color: '#FFF',
    fontSize: 26,
    textAlign: 'center',
    paddingTop: 18,
  },
  label: {
    fontSize: 14,
    color: '#555',
    marginBottom: 4,
  },
  value: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  scrollContent: {
    flex: 1,
    flexGrow: 1,
  },
  primeiroElemento: {
    borderTopLeftRadius: 20,
    borderTopEndRadius: 20,
  },
  ultimoElemento: {
    borderBottomLeftRadius: 20,
    borderBottomEndRadius: 20,
  },
  botaoSubmit: {
    marginTop: 12,
    height: 44,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#106ebe',
  },
});

export default AddTrampoScreen;
