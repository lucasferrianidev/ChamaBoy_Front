import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { navigationRef } from './RootNavigation';
import { LoginProvider } from '../context/LoginProvider';
import TabsNavigator from './TabsNavigator';
import HomeScreen from '../screens/HomeScreen';
import LoginScreen from '../screens/user/LoginScreen';
import { NotificationProvider } from '../context/NotificationProvider';
// import AddTrampoScreen from '../screens/trampo/AddTrampoScreen';
import { TramposProvider } from '../context/TrampoProvider';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <LoginProvider>
      <NotificationProvider>
        <TramposProvider>
          <NavigationContainer ref={navigationRef}>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
              <Stack.Screen name="Home" component={HomeScreen} />
              <Stack.Screen name="Login" component={LoginScreen} />
              <Stack.Screen
                name="Tabs"
                component={TabsNavigator}
                options={{ headerShown: false }}
              />
              {/* <Stack.Screen name="AddTrampo" component={AddTrampoScreen} /> */}
            </Stack.Navigator>
          </NavigationContainer>
        </TramposProvider>
      </NotificationProvider>
    </LoginProvider>
  );
}
