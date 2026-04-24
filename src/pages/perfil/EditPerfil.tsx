import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { profilesApi } from '../../api/profiles';
import { useAuth } from '../../context/AuthContext';

export default function EditPerfil() {
  const { currentUser, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nome: '', apelido: '', contacto: '', description: '',
    nickName: '', nacionalidade: '', genero: '',
  });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (!isLoggedIn) { navigate('/'); return; }
    const type = currentUser?.accountType;
    let promise;
    if (type === 'COMPANY') promise = profilesApi.getCompanyProfile();
    else if (type === 'FREELANCER') promise = profilesApi.getFreelancerProfile();
    else if (type === 'INDIVIDUAL') promise = profilesApi.getIndividualProfile();
    if (promise) {
      promise.then(res => {
        const u = res.data as any;
        if (u) setForm({
          nome: u.firstName || u.nomeEmpresa || '',
          apelido: u.lastName || '',
          contacto: u.contact || u.contactoEmpresa || '',
          description: u.summary || '',
          nickName: u.userName || '',
          nacionalidade: '',
          genero: u.gender || '',
        });
      }).catch(() => {});
    }
  }, [isLoggedIn, currentUser?.accountType]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const type = currentUser?.accountType;
    const payload = {
      firstName: form.nome,
      lastName: form.apelido,
      contact: form.contacto,
      summary: form.description,
      gender: form.genero,
    };
    try {
      let promise;
      if (type === 'COMPANY') {
        promise = profilesApi.updateCompanyProfile({ nomeEmpresa: form.nome, contactoEmpresa: form.contacto, enderecoEmpresa: '' });
      } else if (type === 'FREELANCER') {
        promise = profilesApi.updateFreelancerProfile(payload as any);
      } else if (type === 'INDIVIDUAL') {
        promise = profilesApi.updateIndividualProfile(payload as any);
      } else {
        throw new Error('Tipo de conta inválido');
      }
      await promise;
      setMsg('Perfil actualizado com sucesso!');
    } catch {
      setMsg('Erro ao actualizar perfil.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container mobile-padding" style={{ marginTop: 30, marginBottom: 40 }}>
        <div className="background-dashboard">
          <h5 style={{ color: '#5d0076', fontWeight: 700 }}>Editar Perfil</h5>
          <hr />
          <form onSubmit={handleSubmit}>
            <div className="row">
              {[
                ['nome', 'Nome'], ['apelido', 'Apelido'], ['nickName', 'Nickname'],
                ['contacto', 'Contacto'], ['nacionalidade', 'Nacionalidade'],
              ].map(([key, label]) => (
                <div key={key} className="col-md-6">
                  <div className="form-group">
                    <label>{label}</label>
                    <input
                      className="form-control input-formularios"
                      value={form[key as keyof typeof form]}
                      onChange={e => setForm({ ...form, [key]: e.target.value })}
                    />
                  </div>
                </div>
              ))}
              <div className="col-md-6">
                <div className="form-group">
                  <label>Género</label>
                  <select className="form-control input-formularios" value={form.genero}
                    onChange={e => setForm({ ...form, genero: e.target.value })}>
                    <option value="">Selecionar</option>
                    <option>Masculino</option>
                    <option>Feminino</option>
                    <option>Outro</option>
                  </select>
                </div>
              </div>
              <div className="col-12">
                <div className="form-group">
                  <label>Descrição / Bio</label>
                  <textarea className="form-control resize input-formularios" rows={4}
                    value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
                </div>
              </div>
            </div>
            {msg && <div className="alert alert-info">{msg}</div>}
            <button type="submit" className="botao-criar btn" disabled={loading}>
              {loading ? 'A guardar...' : 'Guardar'}
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
}
