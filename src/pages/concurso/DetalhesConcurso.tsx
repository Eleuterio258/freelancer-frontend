import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import BackButton from '../../components/layout/BackButton';
import { concursoApi } from '../../api/concurso';
import type { ContestDto, ContestSheetDto } from '../../types';
import { useAuth } from '../../context/AuthContext';

export default function DetalhesConcurso() {
  const { id } = useParams<{ id: string }>();
  const { currentUser, isLoggedIn } = useAuth();
  const [concurso, setConcurso] = useState<ContestDto | null>(null);
  const [propostas, setPropostas] = useState<ContestSheetDto[]>([]);
  const [proposta, setProposta] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  const isOwner = concurso?.userId === currentUser?.id;
  const isFreelancer = currentUser?.accountType === 'FREELANCER';

  useEffect(() => {
    if (!id) return;
    concursoApi.getById(Number(id))
      .then(res => setConcurso(res.data))
      .catch(() => {});
    if (isLoggedIn) {
      concursoApi.listSheets(Number(id))
        .then(res => setPropostas(res.data || []))
        .catch(() => {});
    }
  }, [id, isLoggedIn]);

  const handleConcorrer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !currentUser) return;
    setLoading(true);
    try {
      await concursoApi.createSheet({
        contestId: Number(id),
        finalDate: new Date().toISOString().split('T')[0],
      });
      setMsg('Proposta enviada com sucesso!');
      setProposta('');
      setFile(null);
    } catch {
      setMsg('Erro ao enviar proposta.');
    } finally {
      setLoading(false);
    }
  };

  if (!concurso) return <><Navbar /><div className="container mobile-padding"><p>Carregando...</p></div><Footer /></>;

  return (
    <>
      <Navbar />
      <div className="container mobile-padding" style={{ marginTop: 30 }}>
        <BackButton />
        <div className="row">
          <div className="col-md-8">
            {concurso.imageUrls && concurso.imageUrls[0] && (
              <img src={concurso.imageUrls[0]} alt={concurso.name} style={{ width: '100%', borderRadius: 8, marginBottom: 16 }} />
            )}
            <div className="caixa-intro">
              <h4 style={{ color: '#5d0076', fontWeight: 700 }}>{concurso.name}</h4>
              <p>{concurso.description}</p>
              {/* Ficheiros não suportados pelo backend */}
            </div>

            {/* Submit proposal */}
            {isLoggedIn && isFreelancer && !isOwner && (
              <div className="background-dashboard mt-4">
                <h5>Concorrer</h5>
                <form onSubmit={handleConcorrer}>
                  <div className="form-group">
                    <textarea
                      className="form-control resize input-formularios"
                      rows={4}
                      placeholder="Descreva a sua proposta..."
                      value={proposta}
                      onChange={e => setProposta(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Anexo (opcional)</label>
                    <div className="uploadFile">
                      <span className="filename">{file?.name || 'Escolher ficheiro'}</span>
                      <input type="file" onChange={e => setFile(e.target.files?.[0] || null)} />
                    </div>
                  </div>
                  {msg && <div className="alert alert-info">{msg}</div>}
                  <button type="submit" className="btn" style={{ backgroundColor: '#5d0076', color: '#fff' }} disabled={loading}>
                    {loading ? 'A enviar...' : 'Enviar Proposta'}
                  </button>
                </form>
              </div>
            )}

            {/* Proposals for owner */}
            {isOwner && propostas.length > 0 && (
              <div className="mt-4">
                <h5>Propostas ({propostas.length})</h5>
                {propostas.map(p => (
                  <div key={p.id} className="card p-3 mb-3">
                    <strong>Ficha #{p.id}</strong>
                    <p>Serviço seleccionado: {p.selectedServiceId || 'Nenhum'}</p>
                    <p>Prazo: {p.finalDate || 'N/A'}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="col-md-4">
            <div className="background-dashboard">
              {concurso.prize !== undefined && concurso.prize !== null && (
                <h4 style={{ color: '#5d0076', fontWeight: 900 }}>{concurso.prize} MZN</h4>
              )}
              {concurso.finalDate && <p><strong>Prazo:</strong> {concurso.finalDate}</p>}
              {concurso.categoryId && <p><strong>Categoria ID:</strong> {concurso.categoryId}</p>}
              <p><strong>Estado:</strong> {concurso.status ? 'Activo' : 'Inactivo'}</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
