import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import MeusTramposScreen from '../screens/trampo/MeusTramposScreen'
import TramposDisponiveisScreen from '../screens/trampo/TramposDisponiveisScreen'
import TramposAceitosScreen from '../screens/trampo/TramposAceitosScreen'
import { TramposProvider } from '../context/TrampoProvider'
import IconHome from '../components/Ionicons/homeIcon'
import useTrampoContext from '../context/useTramposContext'
import AddTrampoHorariosScreen from '../screens/trampo/AddTrampoHorariosScreen'
import { NewTrampoProvider } from '../context/NewTrampoProvider'
import AddTrampoValoresScreen from '../screens/trampo/AddTrampoValoresScreen'
import AddTrampoLocalScreen from '../screens/trampo/AddTrampoLocalScreen'
import AddTrampoOutrosScreen from '../screens/trampo/AddTrampoOutrosScreen'

const Tab = createBottomTabNavigator()
const Stack = createNativeStackNavigator()

const TabIcon = ({ color, size, focused, route }) => {
  let iconName

  switch (route.name) {
    case 'MeusTrampos':
      iconName = focused ? 'home' : 'home-outline'
      break
    case 'TramposDisponiveis':
      iconName = focused ? 'list' : 'list-outline'
      break
    case 'TramposAceitos':
      iconName = focused ? 'checkmark-circle' : 'checkmark-circle-outline'
      break
  }
  return <IconHome name={iconName} color={'black'} size={size} />
}

const TabRoutes = () => {
  const { meusTrampos, tramposDisponiveis, tramposAceitos } = useTrampoContext()

  // MEUS: pendente, aceito, aceiteConfirmado, aceiteRejeitado
  const badgeMeus = meusTrampos.filter((m) =>
    [1, 2, 4, 5].includes(m.statusTrampo),
  )
  const badgeMeusTotal = badgeMeus.length

  // DISPONÍVEIS: pendente
  const badgeDisponiveis = tramposDisponiveis.filter((m) =>
    [1].includes(m.statusTrampo),
  )
  const badgeDisponiveisTotal = badgeDisponiveis.length

  // ACEITOS: aceiteConfirmado, aceiteRejeitado
  const badgeAceitos = tramposAceitos.filter((m) =>
    [4, 5].includes(m.statusTrampo),
  )
  const badgeAceitosTotal = badgeAceitos.length

  return (
    <Tab.Navigator
      initialRouteName="MeusTrampos"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: 'tomato',
        tabBarInactiveTintColor: 'gray',
        tabBarIcon: ({ color, size, focused }) => (
          <TabIcon size={24} route={route} focused={focused} />
        ),
      })}
    >
      <Tab.Screen
        name="MeusTrampos"
        component={MeusTramposScreen}
        options={{
          tabBarLabel: 'Meus',
          tabBarBadge: badgeMeusTotal > 0 ? badgeMeusTotal : undefined,
        }}
      />
      <Tab.Screen
        name="TramposDisponiveis"
        component={TramposDisponiveisScreen}
        options={{
          tabBarLabel: 'Disponíveis',
          tabBarBadge:
            badgeDisponiveisTotal > 0 ? badgeDisponiveisTotal : undefined,
        }}
      />
      <Tab.Screen
        name="TramposAceitos"
        component={TramposAceitosScreen}
        options={{
          tabBarLabel: 'Aceitos',
          tabBarBadge: badgeAceitosTotal > 0 ? badgeAceitosTotal : undefined,
        }}
      />
    </Tab.Navigator>
  )
}

const AddTrampoRoutes = () => {
  return (
    <NewTrampoProvider>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name="AddTrampoHorarios"
          component={AddTrampoHorariosScreen}
        />
        <Stack.Screen
          name="AddTrampoValores"
          component={AddTrampoValoresScreen}
        />
        <Stack.Screen name="AddTrampoLocal" component={AddTrampoLocalScreen} />
        <Stack.Screen
          name="AddTrampoOutros"
          component={AddTrampoOutrosScreen}
        />
      </Stack.Navigator>
    </NewTrampoProvider>
  )
}

export default function TabsNavigator() {
  return (
    <TramposProvider>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="TabsRoute" component={TabRoutes} />
        <Stack.Screen name="AddTrampo" component={AddTrampoRoutes} />
      </Stack.Navigator>
    </TramposProvider>
  )
}
