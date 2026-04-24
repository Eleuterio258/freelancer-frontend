import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import BackButton from '../../components/layout/BackButton';
import { servicosApi } from '../../api/servicos';
import type { ServiceDto } from '../../types';
import { useAuth } from '../../context/AuthContext';

export default function ServicoDetalhes() {
  const { id } = useParams<{ id: string }>();
  const { isLoggedIn } = useAuth();
  const [service, setService] = useState<ServiceDto | null>(null);

  useEffect(() => {
    if (!id) return;
    servicosApi.getById(Number(id))
      .then(res => setService(res.data))
      .catch(() => {});
  }, [id]);

  const handleContactar = () => {
    if (!isLoggedIn || !service?.creatorId) return;
    // Notificação não suportada pelo backend — redirecionar para chat
    window.location.href = `/chat?to=${service.creatorId}&item=${id}`;
  };

  if (!service) return <><Navbar /><div className="container mobile-padding"><p>Carregando...</p></div><Footer /></>;

  return (
    <>
      <Navbar />
      <div className="container mobile-padding" style={{ marginTop: 30 }}>
        <BackButton />
        <div className="row">
          {/* Main content */}
          <div className="col-md-8">
            {/* Images */}
            {service.imageUrls && service.imageUrls.length > 0 && (
              <div id="serviceCarousel" className="carousel slide mb-4" data-ride="carousel">
                <div className="carousel-inner">
                  {service.imageUrls.map((url, i) => (
                    <div key={i} className={`carousel-item${i === 0 ? ' active' : ''}`}>
                      <img src={url} className="d-block w-100" alt={service.name} style={{ maxHeight: 400, objectFit: 'cover' }} />
                    </div>
                  ))}
                </div>
                {service.imageUrls.length > 1 && (
                  <>
                    <a className="carousel-control-prev" href="#serviceCarousel" data-slide="prev">
                      <span className="carousel-control-prev-icon"></span>
                    </a>
                    <a className="carousel-control-next" href="#serviceCarousel" data-slide="next">
                      <span className="carousel-control-next-icon"></span>
                    </a>
                  </>
                )}
              </div>
            )}

            <div className="caixa-intro">
              <h4 style={{ color: '#5d0076', fontWeight: 700 }}>{service.name}</h4>
              <p>{service.description}</p>
              {/* PDF não suportado pelo backend */}
            </div>

            {/* Comments não suportados pelo backend */}
          </div>

          {/* Sidebar */}
          <div className="col-md-4">
            <div className="card background-dashboard p-3">
              {service.price !== undefined && (
                <h4 style={{ color: '#5d0076', fontWeight: 900 }}>{service.price} MZN</h4>
              )}
              <hr />
              <div className="text-center mb-3">
                <p className="text-muted" style={{ fontSize: 12 }}>Criado por utilizador #{service.creatorId}</p>
              </div>
              {isLoggedIn && (
                <button
                  className="btn btn-block"
                  style={{ backgroundColor: '#5d0076', color: '#fff' }}
                  onClick={handleContactar}
                >
                  Contactar
                </button>
              )}
              <div className="mt-2 text-muted" style={{ fontSize: 12 }}>
                <i className="fa fa-eye"></i> {service.viewsCount ?? 0} visualizações
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
