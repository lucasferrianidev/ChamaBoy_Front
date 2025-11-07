import Ionicons from 'react-native-vector-icons/Ionicons';
import React from 'react';
import { createStaticNavigation } from '@react-navigation/native';
import { Screen } from 'react-native-screens';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MeusTramposScreen from '../screens/trampo/MeusTramposScreen';
import TramposDisponiveisScreen from '../screens/trampo/TramposDisponiveisScreen';
import TramposAceitosScreen from '../screens/trampo/TramposAceitosScreen';
import { TramposProvider } from '../context/TrampoProvider';
import AddTrampoScreen from '../screens/trampo/AddTrampoScreen';
import HomeIcon from '../components/Ionicons/homeIcon';
import useTrampoContext from '../context/useTramposContext';
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const TabIcon = ({ color, size, focused, route }) => {
  let iconName;

  switch (route.name) {
    case 'MeusTrampos':
      iconName = focused ? 'home' : 'home-outline';
      break;
    case 'TramposDisponiveis':
      iconName = focused ? 'list' : 'list-outline';
      break;
    case 'TramposAceitos':
      iconName = focused ? 'checkmark-circle' : 'checkmark-circle-outline';
      break;
  }
  return <HomeIcon name={iconName} color={'black'} size={size} />;
};

const TabRoutes = () => {
  const { meusTrampos, tramposDisponiveis, tramposAceitos } =
    useTrampoContext();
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
          tabBarBadge: meusTrampos.length > 0 ? meusTrampos.length : undefined,
        }}
      />
      <Tab.Screen
        name="TramposDisponiveis"
        component={TramposDisponiveisScreen}
        options={{
          tabBarLabel: 'Disponíveis',
          tabBarBadge:
            tramposDisponiveis.length > 0
              ? tramposDisponiveis.length
              : undefined,
        }}
      />
      <Tab.Screen
        name="TramposAceitos"
        component={TramposAceitosScreen}
        options={{
          tabBarLabel: 'Aceitos',
          tabBarBadge:
            tramposAceitos.length > 0 ? tramposAceitos.length : undefined,
        }}
      />
    </Tab.Navigator>
  );
};

export default function TabsNavigator() {
  return (
    <TramposProvider>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Tabs" component={TabRoutes} />
        <Stack.Screen name="AddTrampo" component={AddTrampoScreen} />
      </Stack.Navigator>
    </TramposProvider>
  );
}
