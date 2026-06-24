import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { StatusBar, StyleSheet, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import 'react-native-url-polyfill/auto';
import AppNavigator from './src/navigation/AppNavigator'
import { requestUserPermission } from './src/notification/fcm';
import { setupNotificationListeners } from './src/notification/notificationHandler';
// import Toast from 'react-native-toast-message';
import { BottomAlertProvider } from './src/components/BottomAlert/BottomAlertProvider'
import {
  BottomSheetModal,
  BottomSheetModalProvider,
} from '@gorhom/bottom-sheet';

function App() {
  useEffect(() => {
    requestUserPermission()
    setupNotificationListeners()
  }, [])

  const isDarkMode = useColorScheme() === 'dark'

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider style={styles.container}>
        <BottomAlertProvider>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
          <AppNavigator />
        </BottomAlertProvider>
        {/* <Toast /> */}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF'
  },
});

export default App;
