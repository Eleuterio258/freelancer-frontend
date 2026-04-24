import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { profilesApi } from '../../api/profiles';
import { skillsApi } from '../../api/skills';
import { useAuth } from '../../context/AuthContext';

export default function Perfil() {
  const { currentUser, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [userData, setUserData] = useState<any>(null);
  const [skillInput, setSkillInput] = useState('');
  const [msg, setMsg] = useState('');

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

  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!skillInput.trim() || !currentUser?.id) return;
    try {
      await skillsApi.create(skillInput.trim());
      setMsg('Skill adicionada!');
      setSkillInput('');
      const type = currentUser?.accountType;
      let promise;
      if (type === 'COMPANY') promise = profilesApi.getCompanyProfile();
      else if (type === 'FREELANCER') promise = profilesApi.getFreelancerProfile();
      else if (type === 'INDIVIDUAL') promise = profilesApi.getIndividualProfile();
      if (promise) promise.then(res => setUserData(res.data)).catch(() => {});
    } catch {
      setMsg('Erro ao adicionar skill.');
    }
  };

  const u = userData || currentUser;

  if (!u) return <><Navbar /><div className="container mobile-padding"><p>Carregando...</p></div><Footer /></>;

  return (
    <>
      <Navbar />
      <div className="container mobile-padding" style={{ marginTop: 30 }}>
        <div className="row">
          {/* Profile card */}
          <div className="col-md-4">
            <div className="background-dashboard text-center">
              <div style={{ position: 'relative', display: 'inline-block' }}>
                <img
                  src={'/assets/img/default-avatar.png'}
                  alt="Perfil"
                  className="rounded-circle mb-3"
                  style={{ width: 140, height: 140, objectFit: 'cover' }}
                />
              </div>
              <h5 style={{ color: '#5d0076', fontWeight: 700 }}>{u.nomeEmpresa || u.firstName || u.userName || 'Utilizador'}</h5>
              <p className="text-secondary">{u.firstName} {u.lastName}</p>
              <p className="text-secondary" style={{ fontSize: 12 }}>{currentUser?.email}</p>
              <p className="text-secondary" style={{ fontSize: 12 }}>{u.contacto}</p>
              <p className="text-secondary" style={{ fontSize: 12 }}>{u.nacionalidade}</p>
            </div>
          </div>

          {/* Details */}
          <div className="col-md-8">
            <div className="background-dashboard mb-4">
              <h6 style={{ color: '#5d0076', fontWeight: 700 }}>Sobre Mim</h6>
              <p>{u.description || 'Sem descrição.'}</p>
            </div>

            {/* Skills */}
            <div className="background-dashboard">
              <h6 style={{ color: '#5d0076', fontWeight: 700 }}>Skills</h6>
              <div className="d-flex flex-wrap mb-3">
                {u.skills?.map((sk: any, i: number) => (
                  <span key={i} className="badge mr-2 mb-2" style={{ backgroundColor: '#5d0076', color: '#fff', padding: '6px 10px' }}>
                    {sk.name}
                  </span>
                ))}
              </div>
              <form onSubmit={handleAddSkill} className="d-flex">
                <input
                  type="text"
                  className="form-control input-formularios mr-2"
                  placeholder="Adicionar skill"
                  value={skillInput}
                  onChange={e => setSkillInput(e.target.value)}
                  required
                />
                <button type="submit" className="btn" style={{ backgroundColor: '#5d0076', color: '#fff' }}>
                  Adicionar
                </button>
              </form>
              {msg && <div className="alert alert-info mt-2">{msg}</div>}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
