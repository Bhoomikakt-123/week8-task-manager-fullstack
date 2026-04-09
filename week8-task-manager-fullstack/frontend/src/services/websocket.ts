import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

export function connectTaskSocket(onMessage: (message: any) => void) {
  const wsUrl = import.meta.env.VITE_WS_URL || 'http://localhost:8080/ws';
  const client = new Client({
    webSocketFactory: () => new SockJS(wsUrl),
    reconnectDelay: 5000,
    onConnect: () => {
      client.subscribe('/topic/tasks', (message) => {
        if (message.body) onMessage(JSON.parse(message.body));
      });
    },
  });

  client.activate();
  return () => client.deactivate();
}
