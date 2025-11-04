import { createContext } from 'react';
import { sendNotification } from '../services/notificationService';

export const NotificationContext = createContext();

export function NotificationProvider({ children }) {
  const enviarNotificacao = async notificacao => {
    try {
      sendNotification(notificacao);
    } catch (error) {
      throw error;
    }
  };

  return (
    <NotificationContext.Provider
      value={{
        enviarNotificacao,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}
