import messaging from '@react-native-firebase/messaging';
import notifee, {
  AndroidImportance,
  AndroidVisibility,
} from '@notifee/react-native';
import { navigationRef } from '../navigation/RootNavigation';

// ⚙️ Função pra exibir notificação personalizada (usando notifee)
async function displayNotification(remoteMessage) {
  try {
    const chanel = await notifee.createChannel({
      id: 'high_priority_channel',
      name: 'Mensagens importantes',
      description: 'Canal para alertas de chat e eventos críticos',
      importance: AndroidImportance.HIGH, // sempre mostra na barra
      sound: 'default', // ou o nome de um som customizado (de /res/raw)
      vibration: true,
      lights: true,
      visibility: AndroidVisibility.PUBLIC, // mostra conteúdo mesmo com tela bloqueada
      badge: true,
    });
    console.log('✅ Canal criado:', chanel);

    console.log('📩 recebida:', remoteMessage);
    await notifee.displayNotification({
      title: remoteMessage.data.title || remoteMessage.title,
      body: remoteMessage.data.body || remoteMessage.body,
      android: {
        channelId: 'high_priority_channel',
        pressAction: { id: 'default' },
      },
    });

    console.log('Notificação enviada pro sistema.');
  } catch (error) {
    console.log('erro em displayNotification: ', error);
  }
}

export function setupNotificationListeners() {
  // Quando o app está em primeiro plano
  messaging().onMessage(async remoteMessage => {
    console.log('📩 Notificação recebida (app aberto):', remoteMessage);
    displayNotification(remoteMessage);
  });

  // Quando o app é aberto a partir de uma notificação (em background)
  messaging().onNotificationOpenedApp(remoteMessage => {
    console.log('📬 App aberto pela notificação:', remoteMessage);
    const screen = remoteMessage.data?.screen;
    // const chatId = remoteMessage.data?.chatId;
    if (screen && navigationRef.current) {
      navigationRef.current.navigate(screen);
    }
  });

  // Quando o app é iniciado a partir de uma notificação (app fechado)
  messaging()
    .getInitialNotification()
    .then(remoteMessage => {
      if (remoteMessage) {
        console.log('🚀 App iniciado pela notificação:', remoteMessage);
        const screen = remoteMessage.data?.screen;
        // const chatId = remoteMessage.data?.chatId;
        if (screen && navigationRef.current) {
          // aguarda a navegação inicial
          setTimeout(() => {
            navigationRef.current.navigate(screen);
          }, 1000);
        }
      }
    });
}
