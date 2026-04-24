import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { concursoApi } from '../../api/concurso';
import { useAuth } from '../../context/AuthContext';

export default function CriarConcurso() {
  useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nome: '', descricao: '', preco: '', prazo: '', categoria: '',
  });
  const [foto, setFoto] = useState<File | null>(null);
  const [ficheiro, setFicheiro] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await concursoApi.create({
        name: form.nome,
        description: form.descricao,
        prize: form.preco ? Number(form.preco) : undefined,
        finalDate: form.prazo || undefined,
        categoryId: form.categoria ? Number(form.categoria) : undefined,
        status: true,
        notified: false,
      });
      navigate('/concurso');
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Erro ao criar djob.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container mobile-padding" style={{ marginTop: 30, marginBottom: 40 }}>
        <div className="background-dashboard">
          <h4 style={{ color: '#5d0076', fontWeight: 700 }}>Publicar Djob</h4>
          <hr />
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6">
                <div className="form-group">
                  <label>Nome do Djob *</label>
                  <input className="form-control input-formularios" value={form.nome}
                    onChange={e => setForm({ ...form, nome: e.target.value })} required />
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Orçamento (MZN) *</label>
                  <input type="number" className="form-control input-formularios" value={form.preco}
                    onChange={e => setForm({ ...form, preco: e.target.value })} required />
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Prazo *</label>
                  <input type="date" className="form-control input-formularios" value={form.prazo}
                    onChange={e => setForm({ ...form, prazo: e.target.value })} required />
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Categoria *</label>
                  <input className="form-control input-formularios" value={form.categoria}
                    onChange={e => setForm({ ...form, categoria: e.target.value })} required />
                </div>
              </div>
              <div className="col-12">
                <div className="form-group">
                  <label>Descrição *</label>
                  <textarea className="form-control resize input-formularios" rows={4} value={form.descricao}
                    onChange={e => setForm({ ...form, descricao: e.target.value })} required />
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Foto/Capa</label>
                  <div className="uploadFile">
                    <span className="filename">{foto?.name || 'Escolher imagem'}</span>
                    <input type="file" accept="image/*" onChange={e => setFoto(e.target.files?.[0] || null)} />
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Termos de Referência (ficheiro)</label>
                  <div className="uploadFile">
                    <span className="filename">{ficheiro?.name || 'Escolher ficheiro'}</span>
                    <input type="file" onChange={e => setFicheiro(e.target.files?.[0] || null)} />
                  </div>
                </div>
              </div>
            </div>
            {error && <div className="alert alert-danger">{error}</div>}
            <button type="submit" className="botao-criar btn" disabled={loading}>
              {loading ? 'A publicar...' : 'Publicar Djob'}
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
}
