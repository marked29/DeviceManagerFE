import { useEffect, useRef, useState } from 'react';
import { Agent } from '../types';

interface WebSocketMessage {
  type: 'agents_update';
  agents: Agent[];
  timestamp: string;
}

export function useWebSocket(url: string) {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const ws = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<any>();
  const reconnectAttempts = useRef(0);
  const maxReconnectAttempts = 5;

  const connect = () => {
    try {
      ws.current = new WebSocket(url);

      ws.current.onopen = () => {
        console.log('WebSocket подключен для real-time мониторинга агентов');
        setConnected(true);
        setError(null);
        reconnectAttempts.current = 0;
      };

      ws.current.onmessage = (event) => {
        try {
          const message: WebSocketMessage = JSON.parse(event.data);
          if (message.type === 'agents_update') {
            setAgents(message.agents);
            console.log(`Обновлен список агентов: ${message.agents.length} агентов`);
          }
        } catch (err) {
          console.error('Ошибка обработки WebSocket сообщения:', err);
        }
      };

      ws.current.onclose = () => {
        console.log('WebSocket соединение закрыто');
        setConnected(false);

        // Автоматическое переподключение
        if (reconnectAttempts.current < maxReconnectAttempts) {
          reconnectAttempts.current++;
          const delay = Math.min(1000 * Math.pow(2, reconnectAttempts.current), 30000);
          console.log(`Попытка переподключения #${reconnectAttempts.current} через ${delay}ms`);

          reconnectTimeoutRef.current = setTimeout(() => {
            connect();
          }, delay);
        } else {
          setError('Не удалось подключиться к WebSocket серверу');
        }
      };

      ws.current.onerror = (error) => {
        console.error('WebSocket ошибка:', error);
        setError('Ошибка WebSocket подключения');
      };
    } catch (err) {
      console.error('Ошибка создания WebSocket:', err);
      setError('Не удалось создать WebSocket подключение');
    }
  };

  useEffect(() => {
    connect();

    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (ws.current) {
        ws.current.close();
      }
    };
  }, [url]);

  return { agents, connected, error };
}
