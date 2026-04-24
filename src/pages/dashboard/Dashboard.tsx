import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { profilesApi } from '../../api/profiles';
import { useAuth } from '../../context/AuthContext';

export default function Dashboard() {
  const { currentUser, isLoggedIn, signOut } = useAuth();
  const navigate = useNavigate();
  const [userData, setUserData] = useState<any>(null);

  useEffect(() => {
    if (!isLoggedIn) { navigate('/'); return; }
    const type = currentUser?.accountType;
    let promise;
    if (type === 'COMPANY') promise = profilesApi.getCompanyProfile();
    else if (type === 'FREELANCER') promise = profilesApi.getFreelancerProfile();
    else if (type === 'INDIVIDUAL') promise = profilesApi.getIndividualProfile();
    if (promise) {
      promise.then(res => setUserData(res.data)).catch(() => {});
    }
  }, [isLoggedIn, currentUser?.accountType]);

  if (!isLoggedIn) return null;

  const u = userData || currentUser;

  return (
    <>
      <Navbar />
      <div className="container mobile-padding" style={{ marginTop: 30 }}>
        <div className="row">
          {/* Sidebar */}
          <div className="col-md-3">
            <div className="background-dashboard text-center mb-4">
              <img
                src={'/assets/img/default-avatar.png'}
                alt="Avatar"
                className="rounded-circle mb-3"
                style={{ width: 100, height: 100, objectFit: 'cover' }}
              />
              <h6 style={{ color: '#5d0076', fontWeight: 700 }}>{u?.nomeEmpresa || u?.firstName || u?.userName || 'Utilizador'}</h6>
              <p className="text-secondary" style={{ fontSize: 12 }}>{currentUser?.email}</p>
              <p className="text-secondary" style={{ fontSize: 12 }}>{currentUser?.accountType}</p>
            </div>

            <div className="list-group">
              <Link to="/perfil" className="list-group-item list-group-item-action">
                <i className="fa fa-user"></i> Meu Perfil
              </Link>
              <Link to="/perfil/editar" className="list-group-item list-group-item-action">
                <i className="fa fa-edit"></i> Editar Perfil
              </Link>
              {currentUser?.accountType === 'FREELANCER' && (
                <Link to="/servico/criar" className="list-group-item list-group-item-action">
                  <i className="fa fa-plus"></i> Criar Serviço
                </Link>
              )}
              {(currentUser?.accountType === 'COMPANY' || currentUser?.accountType === 'INDIVIDUAL') && (
                <Link to="/concurso/criar" className="list-group-item list-group-item-action">
                  <i className="fa fa-briefcase"></i> Publicar Djob
                </Link>
              )}
              <Link to="/chat" className="list-group-item list-group-item-action">
                <i className="fa fa-comments"></i> Mensagens
              </Link>
              <Link to="/notificacao" className="list-group-item list-group-item-action">
                <i className="fa fa-bell"></i> Notificações
              </Link>
              <button
                className="list-group-item list-group-item-action text-danger"
                onClick={() => { signOut(); navigate('/'); }}
              >
                <i className="fa fa-sign-out"></i> Sair
              </button>
            </div>
          </div>

          {/* Main */}
          <div className="col-md-9">
            <div className="background-dashboard mb-4">
              <h5 style={{ color: '#5d0076', fontWeight: 700 }}>Bem-vindo, {u?.nomeEmpresa || u?.firstName || u?.userName || 'Utilizador'}!</h5>
              <hr />
              <div className="row">
                <div className="col-md-4 text-center mb-3">
                  <div className="card p-3">
                    <i className="fa fa-briefcase fa-2x" style={{ color: '#5d0076' }}></i>
                    <h6 className="mt-2">Djobs</h6>
                    <Link to="/concurso" className="btn btn-sm btn-outline-info">Ver</Link>
                  </div>
                </div>
                <div className="col-md-4 text-center mb-3">
                  <div className="card p-3">
                    <i className="fa fa-cogs fa-2x" style={{ color: '#5d0076' }}></i>
                    <h6 className="mt-2">Serviços</h6>
                    <Link to="/servico" className="btn btn-sm btn-outline-info">Ver</Link>
                  </div>
                </div>
                <div className="col-md-4 text-center mb-3">
                  <div className="card p-3">
                    <i className="fa fa-graduation-cap fa-2x" style={{ color: '#5d0076' }}></i>
                    <h6 className="mt-2">Cursos</h6>
                    <Link to="/courses" className="btn btn-sm btn-outline-info">Ver</Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Skills */}
            {u?.skills && u.skills.length > 0 && (
              <div className="background-dashboard">
                <h6 style={{ color: '#5d0076', fontWeight: 700 }}>Skills</h6>
                <div className="d-flex flex-wrap">
                  {u.skills.map((sk: any, i: number) => (
                    <span key={i} className="badge mr-2 mb-2" style={{ backgroundColor: '#5d0076', color: '#fff', padding: '6px 10px' }}>
                      {sk.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
