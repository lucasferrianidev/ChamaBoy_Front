import { useContext } from 'react';
import { NotificationContext } from './NotificationProvider';

export default function useNotificationContext() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('Tentando acessar o contexto fora do NotificationProvider');
  }
  return context;
}
