import { DeviceEventEmitter } from 'react-native';

export function emitLogout() {
  DeviceEventEmitter.emit('logout');
}

export function listenLogout(callback) {
  const subscription = DeviceEventEmitter.addListener('logout', callback);
  return () => subscription.remove(); // remove o listener
}
