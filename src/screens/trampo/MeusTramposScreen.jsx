import { useEffect, useState } from 'react'
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
  FlatList,
} from 'react-native'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { SafeAreaView } from 'react-native-safe-area-context'
import { navigate } from '../../navigation/RootNavigation'
import CardTrampo from '../../components/CardTrampo'
import useLoginContext from '../../context/useLoginContext'
import useTrampoContext from '../../context/useTramposContext'
import FabButton from '../../components/FabButton'
import Separator from '../../components/FlatList/Separator'
import Header from '../../components/FlatList/Header'
import Empty from '../../components/FlatList/Empty'
import {
  blue100,
  grey100,
  yellow100,
} from 'react-native-paper/lib/typescript/styles/themes/v2/colors'
// import InfoBottomSheet from '../../components/CBInfoBottomSheet'

export default function MeusTramposScreen() {
  const {
    meusTrampos,
    getMeusTrampos,
    confirmarBoy,
    cancelarTrampo,
    rejeitarTrampo,
    isLoading,
    setIsLoading,
    carregarTrampo,
  } = useTrampoContext()

  const [open, setOpen] = useState(false)

  const { user } = useLoginContext()

  useEffect(() => {
    getMeusTrampos()
  }, [])

  useEffect(() => {
    if (
      meusTrampos !== null &&
      meusTrampos !== undefined &&
      Array.isArray(meusTrampos)
    ) {
      setIsLoading(false)
    }
  }, [meusTrampos])

  const handleOnPress = (trampo) => {
    switch (trampo.statusTrampo) {
      case 1:
        setOpen(true)
        break
      case 2:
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

  const handleOnPressEditar = (trampo) => {
    console.log('carregarTrampo - trampo.id: ', trampo.id)

    carregarTrampo(trampo.id)
    if (trampo.statusTrampo === 1) {
      navigate('AddTrampo', {
        screen: 'AddTrampoHorarios',
        params: {
          trampoId: trampo.id,
        },
      })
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
          style={{ flex: 1 }}
          contentContainerStyle={{ flexGrow: 1 }}
          renderItem={({ item }) => (
            <CardTrampo
              trampo={item}
              proprietario={item.userId === user}
              onPress={() => handleOnPress(item)}
              onPressCancelamento={() => handleOnPressCancelamento(item)}
              onPressEditar={() => handleOnPressEditar(item)}
            />
          )}
          keyExtractor={(trampo) => trampo.id}
          ItemSeparatorComponent={Separator}
          ListHeaderComponent={<Header title="Meus" />}
          ListEmptyComponent={
            !isLoading ? (
              <Empty text="Você ainda não publicou nenhum trampo" />
            ) : null
          }
        />
        <FabButton
          onPress={() => navigate('AddTrampo', { screen: 'AddTrampoHorarios' })}
        />
        {/* <InfoBottomSheet isOpen={open} onClose={() => setOpen(false)} /> */}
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
