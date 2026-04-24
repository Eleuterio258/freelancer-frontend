import { useEffect, useRef, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import { chatApi } from '../../api/chat';
import { useAuth } from '../../context/AuthContext';
import type { MessageDto } from '../../types';

export default function Chat() {
  const { currentUser, isLoggedIn } = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const chatIdParam = searchParams.get('chatId');
  const toParam = searchParams.get('to') || '';

  const [messages, setMessages] = useState<MessageDto[]>([]);
  const [text, setText] = useState('');
  const [chatId, setChatId] = useState<number | null>(chatIdParam ? Number(chatIdParam) : null);
  const esRef = useRef<EventSource | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isLoggedIn) { navigate('/'); return; }

    const initChat = async () => {
      let cid = chatId;
      if (!cid && toParam) {
        try {
          const res = await chatApi.createChat(Number(toParam));
          cid = res.data.id;
          setChatId(cid);
        } catch {
          return;
        }
      }
      if (!cid) return;

      // Load history
      chatApi.listMessages(cid)
        .then(res => setMessages(res.data || []))
        .catch(() => {});

      // SSE stream
      esRef.current = chatApi.streamMessages(cid, (msg) => {
        setMessages(prev => [...prev, msg]);
      });
    };

    initChat();

    return () => {
      esRef.current?.close();
    };
  }, [chatId, toParam, isLoggedIn]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || !chatId) return;
    try {
      await chatApi.sendMessage(chatId, text);
      setMessages(prev => [...prev, {
        id: Date.now(),
        chatId,
        senderId: currentUser?.id || 0,
        senderName: currentUser?.userName || 'Eu',
        recipientId: Number(toParam),
        recipientName: '',
        content: text,
        readStatus: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      } as MessageDto]);
      setText('');
    } catch {
      // ignore
    }
  };

  return (
    <>
      <Navbar />
      <div className="container mobile-padding" style={{ marginTop: 30 }}>
        <div className="card chat-web" style={{ maxHeight: '70vh', display: 'flex', flexDirection: 'column' }}>
          <div className="card-header" style={{ backgroundColor: '#5d0076', color: '#fff' }}>
            Chat {toParam ? `com utilizador #${toParam}` : `#${chatId}`}
          </div>
          <div className="card-body" style={{ overflowY: 'auto', flex: 1, padding: 16 }}>
            {messages.map((m, i) => {
              const isMe = m.senderId === currentUser?.id;
              return (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    justifyContent: isMe ? 'flex-end' : 'flex-start',
                    marginBottom: 8,
                  }}
                >
                  <div
                    style={{
                      background: isMe ? '#5d0076' : '#f1f1f1',
                      color: isMe ? '#fff' : '#333',
                      padding: '8px 12px',
                      borderRadius: 12,
                      maxWidth: '70%',
                      fontSize: 13,
                    }}
                  >
                    {m.content}
                    <div style={{ fontSize: 10, opacity: 0.7, marginTop: 4, textAlign: 'right' }}>
                      {m.createdAt ? new Date(m.createdAt).toLocaleTimeString() : ''}
                    </div>
                  </div>
                </div>
              );
            })}
            <div ref={bottomRef} />
          </div>
          <div className="card-footer" style={{ padding: 12, background: '#fff' }}>
            <form onSubmit={handleSend} style={{ display: 'flex', gap: 8 }}>
              <input
                className="form-control"
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="Escrever mensagem..."
              />
              <button type="submit" className="btn" style={{ backgroundColor: '#5d0076', color: '#fff' }}>
                Enviar
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
