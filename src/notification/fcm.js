import messaging from '@react-native-firebase/messaging';
import notifee, { AuthorizationStatus } from '@notifee/react-native';
import { gravaFcmToken } from '../services/notificationService';

export async function requestUserPermission() {
  const settings = await notifee.requestPermission();

  if (settings.authorizationStatus >= AuthorizationStatus.AUTHORIZED) {
    console.log('✅ Permissão de notificação concedida');
  } else {
    console.log('❌ Permissão de notificação negada');
  }
}

export async function getFcmToken() {
  const fcmToken = await messaging().getToken();
  // console.log('FCM TOKEN:', fcmToken);
  gravaFcmToken(fcmToken);
  return fcmToken;
}
