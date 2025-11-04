import { navigate } from '../../navigation/RootNavigation';
import { useEffect, useState } from 'react';
import {
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CardTrampo from '../../components/CardTrampo';
import useTrampoContext from '../../context/useTramposContext';
import FabButton from '../../components/FabButton';
import Separator from '../../components/FlatList/Separator';
import Header from '../../components/FlatList/Header';
import Empty from '../../components/FlatList/Empty';
// import Toast from 'react-native-toast-message';
import StatusTrampo from '../../enums/StatusTrampoEnum';
// import { Trampo } from '../../data/models/Trampo';
import { UpdateStatusTrampoDto } from '../../data/dtos/UpdateStatusTrampoDto';

export default function TramposDisponiveisScreen() {
  const [isLoading, setIsLoading] = useState(true);
  // const [refreshing, setRefreshing] = useState(false);

  const { tramposDisponiveis, getTrampos, aceitouTrampo } = useTrampoContext();

  useEffect(() => {
    getTrampos();
  }, []);

  useEffect(() => {
    if (
      tramposDisponiveis !== null &&
      tramposDisponiveis !== undefined &&
      Array.isArray(tramposDisponiveis)
    ) {
      setIsLoading(false);
    }
  }, [tramposDisponiveis]);

  const handleTrampoPress = (trampo: UpdateStatusTrampoDto) => {
    aceitouTrampo({ ...trampo, statusTrampo: StatusTrampo.Aceito });
    navigate('TramposAceitos');
  };

  // const onRefresh = useCallback(() => {
  //   setRefreshing(true);

  //   setTimeout(async () => {
  //     await getTrampos();
  //     setRefreshing(false);
  //   }, 1000);
  //   Toast.show({
  //     type: 'success',
  //     text1: 'Trampos atualizados! ✅',
  //   });
  // }, [getTrampos]);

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
      <View style={styles.inner}>
        <FlatList
          data={tramposDisponiveis}
          // refreshing={refreshing}
          // onRefresh={onRefresh}
          style={{ flex: 1 }}
          contentContainerStyle={{ flexGrow: 1 }}
          renderItem={({ item }) => (
            <CardTrampo
              trampo={item}
              proprietario={false}
              onPress={() => handleTrampoPress(item)}
              onPressCancelamento={handleTrampoPress}
            />
          )}
          keyExtractor={trampo => trampo.id}
          ItemSeparatorComponent={Separator}
          ListHeaderComponent={<Header title="Disponíveis" />}
          ListEmptyComponent={!isLoading ? Empty : null}
        />
      </View>
      <FabButton onPress={() => navigate('AddTrampo')} />
    </SafeAreaView>
  );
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
  },
  inner: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  title: {
    color: '#111827',
    fontSize: 24,
    textAlign: 'center',
    paddingTop: 18,
    fontWeight: '600',
  },
  text: {
    color: '#FFF',
    fontSize: 22,
    textAlign: 'center',
    paddingTop: 30,
  },
  scrollContent: {
    flex: 1,
    flexGrow: 1,
  },
});
