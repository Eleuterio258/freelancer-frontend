import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { chatApi } from '../../api/chat';
import type { ChatDto } from '../../types';
import { useAuth } from '../../context/AuthContext';

export default function ListaDoChat() {
  const { currentUser, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [chats, setChats] = useState<ChatDto[]>([]);

  useEffect(() => {
    if (!isLoggedIn) { navigate('/'); return; }
    chatApi.listChats()
      .then(res => setChats(res.data || []))
      .catch(() => {});
  }, [isLoggedIn]);

  const getOtherUserId = (chat: ChatDto) => {
    if (!currentUser) return chat.userReceiverId;
    return chat.userSenderId === currentUser.id ? chat.userReceiverId : chat.userSenderId;
  };

  return (
    <>
      <Navbar />
      <div className="container mobile-padding" style={{ marginTop: 30 }}>
        <h4 className="text-title mb-4">Mensagens</h4>
        {chats.length === 0 && <div className="alert alert-info">Sem conversas.</div>}
        {chats.map((chat) => (
          <div key={chat.id} className="card p-3 mb-2">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <strong>Chat #{chat.id}</strong>
                <p className="mb-0 text-secondary" style={{ fontSize: 13 }}>
                  {chat.lastMessage?.content || 'Sem mensagens'}
                </p>
              </div>
              <Link
                to={`/chat?chatId=${chat.id}&to=${getOtherUserId(chat)}`}
                className="btn btn-sm"
                style={{ backgroundColor: '#5d0076', color: '#fff' }}
              >
                Abrir
              </Link>
            </div>
          </div>
        ))}
      </div>
      <Footer />
    </>
  );
}
