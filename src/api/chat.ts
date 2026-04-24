import api, { API_URL } from './axios';
import type { ChatDto, MessageDto, CreateChatInput, SendMessageInput } from '../types';

export const chatApi = {
  listChats: () =>
    api.get<ChatDto[]>('api/chats'),

  createChat: (targetUserId: number) =>
    api.post<ChatDto>('api/chats', { targetUserId } as CreateChatInput),

  listMessages: (chatId: number) =>
    api.get<MessageDto[]>(`api/chats/${chatId}/messages`),

  sendMessage: (chatId: number, content: string) =>
    api.post<MessageDto>(`api/chats/${chatId}/messages`, { chatId, content } as SendMessageInput),

  streamMessages: (chatId: number, onMessage: (msg: MessageDto) => void, onError?: (err: Event) => void) => {
    const url = `${API_URL}api/chats/${chatId}/stream`;
    const es = new EventSource(url, { withCredentials: false });
    es.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data) as MessageDto;
        onMessage(msg);
      } catch {
        // ignore parse errors
      }
    };
    if (onError) {
      es.onerror = onError;
    }
    return es;
  },
};
