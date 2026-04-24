import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import BackButton from '../../components/layout/BackButton';
import { profilesApi } from '../../api/profiles';
import { useAuth } from '../../context/AuthContext';

export default function VerPerfil() {
  const { id } = useParams<{ id: string }>();
  const { currentUser, isLoggedIn } = useAuth();
  const [userData, setUserData] = useState<any>(null);

  useEffect(() => {
    if (!id) return;
    // Não há endpoint para buscar perfil por ID no backend atual
    // Fallback: usar dados do utilizador logado se for o mesmo ID
    if (currentUser && String(currentUser.id) === id) {
      const type = currentUser.accountType;
      let promise;
      if (type === 'COMPANY') promise = profilesApi.getCompanyProfile();
      else if (type === 'FREELANCER') promise = profilesApi.getFreelancerProfile();
      else if (type === 'INDIVIDUAL') promise = profilesApi.getIndividualProfile();
      if (promise) promise.then(res => setUserData(res.data)).catch(() => {});
    }
  }, [id, currentUser]);


  const u = userData;

  if (!u) return <><Navbar /><div className="container mobile-padding"><p>Carregando...</p></div><Footer /></>;

  return (
    <>
      <Navbar />
      <div className="container mobile-padding" style={{ marginTop: 30 }}>
        <BackButton />
        <div className="row">
          <div className="col-md-4">
            <div className="background-dashboard text-center">
              <img
                src={'/assets/img/default-avatar.png'}
                alt="Perfil"
                className="rounded-circle mb-3"
                style={{ width: 140, height: 140, objectFit: 'cover' }}
              />
              <h5 style={{ color: '#5d0076', fontWeight: 700 }}>{u.nomeEmpresa || u.firstName || u.userName || 'Utilizador'}</h5>
              <p className="text-secondary">{u.firstName} {u.lastName}</p>

              {isLoggedIn && String(currentUser?.id) !== id && (
                <Link
                  to={`/chat?to=${userData?.userId || id}&item=${id}`}
                  className="btn btn-block mt-2"
                  style={{ backgroundColor: '#5d0076', color: '#fff' }}
                >
                  Enviar Mensagem
                </Link>
              )}
            </div>
          </div>
          <div className="col-md-8">
            <div className="background-dashboard mb-4">
              <h6 style={{ color: '#5d0076', fontWeight: 700 }}>Sobre</h6>
              <p>{u.summary || u.description || 'Sem descrição.'}</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
