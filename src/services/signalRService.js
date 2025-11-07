import * as signalR from "@microsoft/signalr";
import { NGROK_URL } from "./api";

class SignalRService {
  connection = null;
  listeners = {};

  async connect(token) {
    if (this.connection && this.connection.state === 'Connected') return;

    this.connection = new signalR.HubConnectionBuilder()
      .withUrl(NGROK_URL + '/trampohub')
      .withAutomaticReconnect()
      // .configureLogging(signalR.LogLevel.Information)
      .build();

    this.connection.onclose(error => {
      console.log('❌ SignalR desconectado:', error);
    });

    await this.connection.start();
    console.log('✅ SignalR conectado ao /trampohub');

    // Registrar todos os listeners salvos
    // Object.entries(this.listeners).forEach(([event, callback]) => {
    //   this.connection.on(event, callback);
    // });
    Object.entries(this.listeners).forEach(([event, callback]) => {
      // remove todos handlers daquele evento na connection (defensivo)
      try {
        this.connection.off(event);
      } catch (e) {
        // ignore se off não suportar / não houver
      }

      // registrar cada callback exatamente uma vez
      this.connection.on(event, callback);
    });
  }

  // método pra registrar eventos dinamicamente
  on(event, callback) {
    this.listeners[event] = callback;
    if (this.connection) {
      this.connection.on(event, callback);
    }
  }

  // método pra remover
  off(event) {
    if (this.connection && this.listeners[event]) {
      this.connection.off(event, this.listeners[event]);
      delete this.listeners[event];
    }
  }

  disconnect() {
    if (this.connection) {
      this.connection.stop();
      this.connection = null;
    }
  }
}

export default new SignalRService();
