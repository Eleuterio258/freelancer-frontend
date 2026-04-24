import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { concursoApi } from '../../api/concurso';
import type { ContestDto } from '../../types';
import { useAuth } from '../../context/AuthContext';

export default function ListarConcurso() {
  const [concursos, setConcursos] = useState<ContestDto[]>([]);
  const { currentUser, isLoggedIn } = useAuth();

  const canCreate =
    isLoggedIn &&
    (currentUser?.accountType === 'COMPANY' || currentUser?.accountType === 'INDIVIDUAL');

  useEffect(() => {
    concursoApi.list()
      .then(res => setConcursos(res.data || []))
      .catch(() => {});
  }, []);

  return (
    <>
      <Navbar />
      <div className="container mobile-padding" style={{ marginTop: 30 }}>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4 className="text-title">Djobs</h4>
          {canCreate && (
            <Link to="/concurso/criar" className="btn" style={{ backgroundColor: '#5d0076', color: '#fff' }}>
              Publicar Djob
            </Link>
          )}
        </div>
        <div className="row">
          {concursos.map(c => (
            <div key={c.id} className="col-md-4 mb-4">
              <Link to={`/concurso/${c.id}`} style={{ textDecoration: 'none' }}>
                <div className="card h-100 p-3 sombra-caixa">
                  {c.imageUrls && c.imageUrls[0] && (
                    <img src={c.imageUrls[0]} alt={c.name} style={{ width: '100%', height: 180, objectFit: 'cover', borderRadius: 8 }} />
                  )}
                  <h6 className="mt-2" style={{ color: '#5d0076', fontWeight: 700 }}>{c.name}</h6>
                  <p className="text-secondary" style={{ fontSize: 13 }}>
                    {c.description?.substring(0, 100)}...
                  </p>
                  <div className="d-flex justify-content-between">
                    {c.prize !== undefined && c.prize !== null && <span style={{ fontWeight: 700 }}>{c.prize} MZN</span>}
                    {c.finalDate && <small className="text-muted">Prazo: {c.finalDate}</small>}
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
        {concursos.length === 0 && (
          <div className="alert alert-info">Nenhum djob activo de momento.</div>
        )}
      </div>
      <Footer />
    </>
  );
}
