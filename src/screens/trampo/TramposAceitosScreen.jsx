import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import { navigate } from '../../navigation/RootNavigation';
import CardTrampo from '../../components/CardTrampo';
import useTrampoContext from '../../context/useTramposContext';
import FabButton from '../../components/FabButton';
import Separator from '../../components/FlatList/Separator';
import Header from '../../components/FlatList/Header';
import Empty from '../../components/FlatList/Empty';

export default function TramposAceitosScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const { tramposAceitos, getTramposAceitos } = useTrampoContext();

  const flatListTopoRef = useRef(null);

  useEffect(() => {
    getTramposAceitos();
  }, []);

  useEffect(() => {
    if (
      tramposAceitos !== null &&
      tramposAceitos !== undefined &&
      Array.isArray(tramposAceitos)
    ) {
      setIsLoading(false);
    }
  }, [tramposAceitos]);

  const handleTrampoPress = trampo => {};

  const onRefresh = useCallback(() => {
    setRefreshing(true);

    setTimeout(async () => {
      await getTramposAceitos();
      setRefreshing(false);
    }, 1000);
    Toast.show({
      type: 'success',
      text1: 'Trampos atualizados! ✅',
    });
  }, [getTramposAceitos]);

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
          data={tramposAceitos}
          // refreshing={refreshing}
          // onRefresh={onRefresh}
          style={{ flex: 1 }}
          contentContainerStyle={{ flexGrow: 1 }}
          ref={flatListTopoRef}
          renderItem={({ item }) => (
            <CardTrampo
              trampo={item}
              proprietario={false}
              onPress={() => handleTrampoPress(item)}
            />
          )}
          keyExtractor={trampo => trampo.id}
          ItemSeparatorComponent={Separator}
          ListHeaderComponent={<Header title="Aceitos" />}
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
    // alignItems: "center",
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
    flexGrow: 1, // Permite que o conteúdo cresça e ocupe o espaço
    // padding: 20,
  },
});
