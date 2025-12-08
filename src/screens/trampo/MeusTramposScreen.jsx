import { useEffect, useState } from 'react'
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
  FlatList,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { navigate } from '../../navigation/RootNavigation'
import CardTrampo from '../../components/CardTrampo'
import useLoginContext from '../../context/useLoginContext'
import useTrampoContext from '../../context/useTramposContext'
import FabButton from '../../components/FabButton'
import Separator from '../../components/FlatList/Separator'
import Header from '../../components/FlatList/Header'
import Empty from '../../components/FlatList/Empty'

export default function MeusTramposScreen() {
  const [isLoading, setIsLoading] = useState(true)
  // const [refreshing, setRefreshing] = useState(false);

  const {
    meusTrampos,
    getMeusTrampos,
    confirmarBoy,
    cancelarTrampo,
    rejeitarTrampo,
  } = useTrampoContext()
  const { user } = useLoginContext()

  useEffect(() => {
    getMeusTrampos()
  }, [])

  useEffect(() => {
    console.log('meus trampos: ', meusTrampos)

    if (
      meusTrampos !== null &&
      meusTrampos !== undefined &&
      Array.isArray(meusTrampos)
    ) {
      setIsLoading(false)
    }
  }, [meusTrampos])

  // const onRefresh = useCallback(() => {
  //   setRefreshing(true);

  //   setTimeout(async () => {
  //     await getMeusTrampos();
  //     setRefreshing(false);
  //   }, 1000);
  //   Toast.show({
  //     type: 'success',
  //     text1: 'Trampos atualizados! ✅',
  //   });
  // }, [getMeusTrampos]);

  const handleOnPress = (trampo) => {
    if (trampo.statusTrampo === 2) {
      confirmarBoy(trampo)
    }
  }

  const handleOnPressCancelamento = (trampo) => {
    if (trampo.statusTrampo === 1) {
      cancelarTrampo(trampo)
    } else if (trampo.statusTrampo === 2) {
      rejeitarTrampo(trampo)
    }
  }

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Carregando...</Text>
      </View>
    )
  }

  return (
    <SafeAreaView style={styles.safeAreaViewStyle} edges={['top']}>
      <View style={styles.inner}>
        <FlatList
          data={meusTrampos}
          // refreshing={refreshing}
          // onRefresh={onRefresh}
          style={{ flex: 1 }}
          contentContainerStyle={{ flexGrow: 1 }}
          renderItem={({ item }) => (
            <CardTrampo
              trampo={item}
              proprietario={item.userId === user}
              onPress={() => handleOnPress(item)}
              onPressCancelamento={() => handleOnPressCancelamento(item)}
            />
          )}
          keyExtractor={(trampo) => trampo.id}
          ItemSeparatorComponent={Separator}
          ListHeaderComponent={
            <Header title="Meus" style={{ marginBottom: 16 }} />
          }
          ListEmptyComponent={
            !isLoading ? (
              <Empty text="Você ainda não publicou nenhum trampo" />
            ) : null
          }
        />
        <FabButton
          onPress={() => navigate('AddTrampo', { screen: 'AddTrampoHorarios' })}
        />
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
  },
  inner: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  scrollContent: {
    flex: 1,
    flexGrow: 1,
  },
})
