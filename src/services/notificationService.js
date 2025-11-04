import api from './api';

export const gravaFcmToken = fcmToken => {
  try {
    api
      .post(`/notification/deviceToken/`, fcmToken)
      .then(res => res)
      .catch(error => {
        throw error;
      });
  } catch (error) {
    throw error;
  }
};

export const sendNotification = notification => {
  try {
    api
      .post(`/notification/send/`, notification)
      .then(res => res)
      .catch(error => {
        throw error;
      });
  } catch (error) {
    throw error;
  }
};
