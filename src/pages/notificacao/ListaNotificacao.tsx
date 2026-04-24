import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { useAuth } from '../../context/AuthContext';

export default function ListaNotificacao() {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoggedIn) { navigate('/'); return; }
  }, [isLoggedIn]);

  return (
    <>
      <Navbar />
      <div className="container mobile-padding" style={{ marginTop: 30 }}>
        <h4 className="text-title mb-4">Notificações</h4>
        <div className="alert alert-info">
          Funcionalidade de notificações não está disponível no momento.
        </div>
      </div>
      <Footer />
    </>
  );
}
