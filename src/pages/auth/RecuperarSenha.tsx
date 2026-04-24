import React, { useState } from 'react';
import { authApi } from '../../api/auth';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';

export default function RecuperarSenha() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authApi.requestPasswordReset(email);
      setMsg('E-mail de recuperação enviado. Verifique a sua caixa de entrada.');
    } catch {
      setMsg('Erro ao enviar e-mail. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container" style={{ marginTop: 120, marginBottom: 40 }}>
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="card background-dashboard">
              <h5 style={{ color: '#5d0076', fontWeight: 700 }}>Recuperar Senha</h5>
              <hr />
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>E-mail</label>
                  <input
                    type="email"
                    className="form-control input-formularios"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                  />
                </div>
                {msg && <div className="alert alert-info">{msg}</div>}
                <button
                  type="submit"
                  className="btn btn-block"
                  disabled={loading}
                  style={{ backgroundColor: '#5d0076', color: '#fff' }}
                >
                  {loading ? 'A enviar...' : 'Enviar'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
