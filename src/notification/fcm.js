import { getMessaging, getToken } from '@react-native-firebase/messaging'
import { getApp } from '@react-native-firebase/app'
import notifee, { AuthorizationStatus } from '@notifee/react-native'
import { gravaFcmToken } from '../services/notificationService'

export async function requestUserPermission() {
  const settings = await notifee.requestPermission()

  if (settings.authorizationStatus >= AuthorizationStatus.AUTHORIZED) {
    console.log('✅ Permissão de notificação concedida')
  } else {
    console.log('❌ Permissão de notificação negada')
  }
}

export async function getFcmToken() {
  const messaging = getMessaging(getApp())
  const fcmToken = await getToken(messaging)
  // console.log('FCM TOKEN:', fcmToken);
  gravaFcmToken(fcmToken)
  return fcmToken
}
