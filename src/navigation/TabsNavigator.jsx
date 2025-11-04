import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MeusTramposScreen from '../screens/trampo/MeusTramposScreen';
import TramposDisponiveisScreen from '../screens/trampo/TramposDisponiveisScreen';
import TramposAceitosScreen from '../screens/trampo/TramposAceitosScreen';
import { TramposProvider } from '../context/TrampoProvider';
import AddTrampoScreen from '../screens/trampo/AddTrampoScreen';
import { createStaticNavigation } from '@react-navigation/native';
import { Screen } from 'react-native-screens';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const AddTrampoStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name={'AddTrampo'} component={AddTrampoScreen} />
    </Stack.Navigator>
  );
};

export default function TabsNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="MeusTrampos"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: 'tomato',
        tabBarInactiveTintColor: 'gray',
      }}
    >
      <Tab.Screen name="MeusTrampos" component={MeusTramposScreen} />
      <Tab.Screen
        name="TramposDisponiveis"
        component={TramposDisponiveisScreen}
      />
      <Tab.Screen name="TramposAceitos" component={TramposAceitosScreen} />
      <Tab.Screen name="AddTrampo" component={AddTrampoScreen} />
    </Tab.Navigator>
  );
}
