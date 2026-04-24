import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { servicosApi } from '../../api/servicos';
import type { ServiceDto } from '../../types';

export default function ResultadosPesquisa() {
  const [searchParams] = useSearchParams();
  const chave = searchParams.get('chave') || '';
  const [services, setServices] = useState<ServiceDto[]>([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const size = 9;

  useEffect(() => {
    if (!chave) return;
    servicosApi.list()
      .then(res => {
        const all = (res.data || []).filter(s =>
          s.name?.toLowerCase().includes(chave.toLowerCase()) ||
          s.description?.toLowerCase().includes(chave.toLowerCase())
        );
        setServices(all.slice(page * size, (page + 1) * size));
        setTotalPages(Math.ceil(all.length / size) || 1);
      })
      .catch(() => {});
  }, [chave, page]);

  return (
    <>
      <Navbar />
      <div className="container mobile-padding" style={{ marginTop: 30 }}>
        <h4 className="text-title mb-4">Resultados para: <em>{chave}</em></h4>
        {services.length === 0 && (
          <div className="alert alert-info">Nenhum serviço encontrado para "{chave}".</div>
        )}
        <div className="row">
          {services.map(s => (
            <div key={s.id} className="col-md-4 col-sm-6 mb-4">
              <Link to={`/servico/${s.id}`} style={{ textDecoration: 'none' }}>
                <div className="meu-card">
                  {(s.imageUrls?.[0]) && (
                    <img src={s.imageUrls[0]} alt={s.name} className="imgcategorias" style={{ borderRadius: '8px 8px 0 0' }} />
                  )}
                  <div className="p-2">
                    <p className="meu-card-title">{s.name}</p>
                    <p className="brevedes">{s.description}</p>
                    {s.price !== undefined && s.price !== null && <p className="pricing"><span>{s.price} MZN</span></p>}
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
        {totalPages > 1 && (
          <div className="d-flex justify-content-center mt-4">
            <nav>
              <ul className="pagination">
                <li className={`page-item ${page === 0 ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={() => setPage(p => p - 1)}>Anterior</button>
                </li>
                {Array.from({ length: totalPages }, (_, i) => (
                  <li key={i} className={`page-item ${i === page ? 'active' : ''}`}>
                    <button className="page-link" onClick={() => setPage(i)}>{i + 1}</button>
                  </li>
                ))}
                <li className={`page-item ${page === totalPages - 1 ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={() => setPage(p => p + 1)}>Próximo</button>
                </li>
              </ul>
            </nav>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
