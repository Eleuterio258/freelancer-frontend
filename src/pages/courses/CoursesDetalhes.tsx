import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import BackButton from '../../components/layout/BackButton';
import { useAuth } from '../../context/AuthContext';

export default function CoursesDetalhes() {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoggedIn) { navigate('/'); return; }
  }, [isLoggedIn]);

  return (
    <>
      <Navbar />
      <div className="container mobile-padding" style={{ marginTop: 30 }}>
        <BackButton />
        <div className="alert alert-info">
          Funcionalidade de cursos e palestras não está disponível no momento.
        </div>
      </div>
      <Footer />
    </>
  );
}
