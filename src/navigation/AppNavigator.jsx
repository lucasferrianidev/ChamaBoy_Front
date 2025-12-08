import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { navigationRef } from './RootNavigation';
import { LoginProvider } from '../context/LoginProvider';
import TabsNavigator from './TabsNavigator';
import { NotificationProvider } from '../context/NotificationProvider'
import HomeScreen from '../screens/HomeScreen'
import CodeScreen from '../screens/user/CodeScreen'
import PasswordScreen from '../screens/user/PasswordScreen'
import SignupNameScreen from '../screens/user/SignupNameScreen'
import LoginScreen from '../screens/user/LoginScreen'
import SignupPasswordScreen from '../screens/user/SignupPasswordScreen'

const Stack = createNativeStackNavigator()

export default function AppNavigator() {
  return (
    <LoginProvider>
      <NotificationProvider>
        <NavigationContainer ref={navigationRef}>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Code" component={CodeScreen} />
            <Stack.Screen name="Password" component={PasswordScreen} />
            <Stack.Screen name="SignupName" component={SignupNameScreen} />
            <Stack.Screen
              name="SignupPassword"
              component={SignupPasswordScreen}
            />
            <Stack.Screen
              name="Tabs"
              component={TabsNavigator}
              options={{ headerShown: false }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </NotificationProvider>
    </LoginProvider>
  )
}
