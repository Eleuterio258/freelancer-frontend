import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { servicosApi } from '../../api/servicos';
import type { ServiceDto } from '../../types';
import {
  HiOutlineLightningBolt,
  HiOutlineSearch,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlineCurrencyDollar,
  HiOutlineEye,
} from 'react-icons/hi';

export default function TodosServicos() {
  const [services, setServices] = useState<ServiceDto[]>([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [search, setSearch] = useState('');
  const size = 9;

  useEffect(() => {
    servicosApi.list()
      .then(res => {
        const all = res.data || [];
        setServices(all);
        setTotalElements(all.length);
        setTotalPages(Math.ceil(all.length / size) || 1);
      })
      .catch(() => {});
  }, []);

  const filtered = search.trim()
    ? services.filter(s => s.name?.toLowerCase().includes(search.toLowerCase()))
    : services;

  return (
    <>
      <Navbar />

      {/* Page header */}
      <div className="servicos-header">
        <div className="container">
          <div className="section-label">
            <HiOutlineLightningBolt /> Marketplace
          </div>
          <h1 className="servicos-header-title">Todos os Serviços</h1>
          <p className="servicos-header-sub">
            Encontre o talento certo entre {totalElements > 0 ? `${totalElements}+` : 'centenas de'} serviços disponíveis
          </p>

          {/* Search */}
          <div className="servicos-search">
            <HiOutlineSearch className="servicos-search-icon" />
            <input
              type="text"
              placeholder="Filtrar serviços..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="servicos-search-input"
            />
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '40px 15px 60px' }}>
        {(() => {
          const pageServices = filtered.slice(page * size, (page + 1) * size);

          return pageServices.length === 0 ? (
          <div className="servicos-empty">
            <HiOutlineSearch style={{ fontSize: 40, color: 'var(--text-dim)', marginBottom: 12 }} />
            <p>Nenhum serviço encontrado.</p>
          </div>
        ) : (
          <div className="row">
            {pageServices.map((s, i) => (
              <div key={s.id} className={`col-md-4 col-sm-6 mb-4 anim-fade-up anim-delay-${(i % 3) + 1}`}>
                <Link to={`/servico/${s.id}`} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                  <div className="servico-card">
                    {(s.imageUrls?.[0]) ? (
                      <img
                        src={s.imageUrls![0]}
                        alt={s.name}
                        className="servico-card-img"
                      />
                    ) : (
                      <div className="servico-card-img-placeholder">
                        <HiOutlineLightningBolt />
                      </div>
                    )}
                    <div className="servico-card-body">
                      <h6 className="servico-card-name">{s.name}</h6>
                      {s.description && (
                        <p className="servico-card-desc">
                          {s.description.substring(0, 80)}{s.description.length > 80 ? '…' : ''}
                        </p>
                      )}
                      <div className="servico-card-footer">
                        {s.price !== undefined && (
                          <span className="servico-card-price">
                            <HiOutlineCurrencyDollar /> {s.price} MZN
                          </span>
                        )}
                        {s.viewsCount !== undefined && s.viewsCount !== null && (
                          <span className="servico-card-views">
                            <HiOutlineEye /> {s.viewsCount}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )})()}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="servicos-pagination">
            <button
              className="pag-btn"
              onClick={() => setPage(p => p - 1)}
              disabled={page === 0}
            >
              <HiOutlineChevronLeft /> Anterior
            </button>

            <div className="pag-pages">
              {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
                const p = totalPages <= 7 ? i : page <= 3 ? i : page >= totalPages - 4 ? totalPages - 7 + i : page - 3 + i;
                return (
                  <button
                    key={p}
                    className={`pag-num${p === page ? ' active' : ''}`}
                    onClick={() => setPage(p)}
                  >
                    {p + 1}
                  </button>
                );
              })}
            </div>

            <button
              className="pag-btn"
              onClick={() => setPage(p => p + 1)}
              disabled={page === totalPages - 1}
            >
              Próximo <HiOutlineChevronRight />
            </button>
          </div>
        )}
      </div>

      <Footer />

      <style>{`
        .servicos-header {
          background: linear-gradient(160deg, var(--bg) 0%, var(--bg-section) 100%);
          border-bottom: 1px solid var(--border);
          padding: 56px 0 40px;
        }
        .servicos-header-title {
          font-size: clamp(1.8rem, 4vw, 2.6rem);
          font-weight: 800;
          color: var(--text);
          letter-spacing: -0.025em;
          margin: 0 0 10px;
        }
        .servicos-header-sub {
          color: var(--text-muted);
          font-size: 15px;
          margin-bottom: 24px;
        }
        .servicos-search {
          position: relative;
          max-width: 480px;
        }
        .servicos-search-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-dim);
          font-size: 17px;
          pointer-events: none;
        }
        .servicos-search-input {
          width: 100%;
          background: #fff;
          border: 1.5px solid var(--border);
          border-radius: var(--radius-pill);
          padding: 12px 20px 12px 44px;
          font-size: 14px;
          color: var(--text);
          font-family: 'Inter', sans-serif;
          outline: none;
          box-shadow: 0 2px 12px rgba(93,0,118,0.07);
          transition: all 0.25s;
        }
        .servicos-search-input:focus {
          border-color: var(--brand);
          box-shadow: 0 0 0 3px var(--brand-glow-soft), 0 4px 20px var(--brand-glow);
        }
        .servicos-search-input::placeholder { color: var(--text-dim); }

        .servico-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          overflow: hidden;
          height: 100%;
          display: flex;
          flex-direction: column;
          transition: transform 0.3s ease, border-color 0.3s, box-shadow 0.3s;
          box-shadow: var(--shadow-card);
        }
        .servico-card:hover {
          transform: translateY(-4px);
          border-color: var(--border-hover);
          box-shadow: 0 10px 32px var(--brand-glow);
        }
        .servico-card-img {
          width: 100%;
          height: 180px;
          object-fit: cover;
        }
        .servico-card-img-placeholder {
          width: 100%;
          height: 140px;
          background: var(--bg-section);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 32px;
          color: var(--text-dim);
        }
        .servico-card-body {
          padding: 16px;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .servico-card-name {
          font-size: 14.5px;
          font-weight: 700;
          color: var(--text);
          margin: 0;
          line-height: 1.4;
        }
        .servico-card-desc {
          font-size: 12.5px;
          color: var(--text-muted);
          line-height: 1.55;
          margin: 0;
          flex: 1;
        }
        .servico-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 8px;
          padding-top: 10px;
          border-top: 1px solid var(--border);
        }
        .servico-card-price {
          display: flex;
          align-items: center;
          gap: 4px;
          font-family: 'Space Mono', monospace;
          font-size: 13px;
          font-weight: 700;
          color: var(--brand);
        }
        .servico-card-views {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 11.5px;
          color: var(--text-dim);
        }

        .servicos-empty {
          text-align: center;
          padding: 80px 20px;
          color: var(--text-muted);
        }

        .servicos-pagination {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-top: 40px;
          flex-wrap: wrap;
        }
        .pag-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 18px;
          border: 1.5px solid var(--border);
          border-radius: var(--radius-pill);
          background: var(--bg-card);
          color: var(--text-muted);
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          font-family: 'Inter', sans-serif;
        }
        .pag-btn:hover:not(:disabled) {
          border-color: var(--brand);
          color: var(--brand);
          background: var(--brand-glow-soft);
        }
        .pag-btn:disabled { opacity: 0.4; cursor: default; }
        .pag-pages { display: flex; gap: 4px; }
        .pag-num {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-sm);
          border: 1.5px solid var(--border);
          background: var(--bg-card);
          color: var(--text-muted);
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          font-family: 'Inter', sans-serif;
        }
        .pag-num:hover { border-color: var(--brand); color: var(--brand); }
        .pag-num.active {
          background: var(--brand);
          border-color: var(--brand);
          color: #fff;
          font-weight: 700;
        }
      `}</style>
    </>
  );
}
