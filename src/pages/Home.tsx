import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Loading from '../components/layout/Loading';
import Categories from '../components/home/Categories';
import Courses from '../components/home/Courses';
import { publicidadeApi } from '../api/publicidade';
import type { Tag, Publicidade } from '../types';
import { HiOutlineSearch, HiOutlineUsers, HiOutlineLightningBolt, HiOutlineCurrencyDollar } from 'react-icons/hi';

export default function Home() {
  const [searchValue, setSearchValue] = useState('');
  const [tags, setTags] = useState<Tag[]>([]);
  const [filteredTags, setFilteredTags] = useState<Tag[]>([]);
  const [footerAds, setFooterAds] = useState<Publicidade[]>([]);
  const navigate = useNavigate();
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Tags não suportadas pelo backend
    setTags([]);
    publicidadeApi.fotosDoFooter()
      .then(res => setFooterAds(res.data || []))
      .catch(() => {});
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
    setFilteredTags(
      value === '' ? [] : tags.filter(t =>
        t.palavraChave.toLowerCase().includes(value.toLowerCase())
      )
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      navigate(`/servico/pesquisados?chave=${encodeURIComponent(searchValue)}`);
    }
  };

  const handleTagClick = (palavraChave: string) => {
    navigate(`/servico/pesquisados?chave=${encodeURIComponent(palavraChave)}`);
  };

  return (
    <>
      <Loading />
      <Navbar />

      {/* Hero */}
      <section className="hero-section">
        <div className="hero-orbs">
          <div className="orb orb-1" />
          <div className="orb orb-2" />
        </div>

        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-7 hero-content">
              <div className="section-label anim-fade-up anim-delay-1">
                Plataforma Freelancer #1 em Moçambique
              </div>

              <h1 className="hero-heading anim-fade-up anim-delay-2">
                Os seus serviços<br />
                nas <span>melhores mãos</span>
              </h1>

              <p className="hero-sub anim-fade-up anim-delay-3">
                Encontre freelancers talentosos ou publique os seus serviços.
                Conectamos talento com oportunidade — sem comissões.
              </p>

              {/* Search */}
              <div className="hero-search anim-fade-up anim-delay-4" ref={searchRef}>
                <form onSubmit={handleSubmit}>
                  <div style={{ position: 'relative' }}>
                    <HiOutlineSearch className="form-control-feedback" style={{
                      position: 'absolute', left: 18, top: '50%',
                      transform: 'translateY(-50%)', zIndex: 2,
                      color: 'var(--text-dim)', fontSize: 17, pointerEvents: 'none'
                    }} />
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Buscar freelancers, serviços..."
                      value={searchValue}
                      onChange={handleSearch}
                      style={{ paddingLeft: '2.8rem' }}
                    />
                    {filteredTags.length > 0 && (
                      <div className="search-dropdown">
                        {filteredTags.slice(0, 6).map((tag, i) => (
                          <div
                            key={i}
                            className="search-dropdown-item"
                            onClick={() => handleTagClick(tag.palavraChave)}
                          >
                            <HiOutlineSearch className="search-icon" />
                            <span>{tag.palavraChave}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </form>
              </div>

              {/* Stats */}
              <div className="hero-stats anim-fade-up anim-delay-5">
                <div className="hero-stat-card">
                  <div className="hero-stat-icon-wrap">
                    <HiOutlineUsers />
                  </div>
                  <div>
                    <span className="hero-stat-num">1.6k+</span>
                    <span className="hero-stat-label">Freelancers</span>
                  </div>
                </div>
                <div className="hero-stat-card">
                  <div className="hero-stat-icon-wrap">
                    <HiOutlineLightningBolt />
                  </div>
                  <div>
                    <span className="hero-stat-num">500+</span>
                    <span className="hero-stat-label">Serviços activos</span>
                  </div>
                </div>
                <div className="hero-stat-card">
                  <div className="hero-stat-icon-wrap">
                    <HiOutlineCurrencyDollar />
                  </div>
                  <div>
                    <span className="hero-stat-num">0%</span>
                    <span className="hero-stat-label">Sem comissões</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories + Djobs */}
      <Categories />

      {/* Courses + Lectures */}
      <Courses />

      {/* Footer ads */}
      {footerAds.length > 0 && (
        <div className="col-md-12 nopaddings" style={{ marginTop: 40 }}>
          <div id="footer-carousel" className="carousel slide" data-ride="carousel">
            <div className="carousel-inner">
              {footerAds.map((ad, i) => (
                <div key={ad.id} className={`carousel-item${i === 0 ? ' active' : ''}`}>
                  <img src={ad.foto1} className="d-block w-100" alt="Publicidade"
                    style={{ maxHeight: 200, objectFit: 'cover' }} />
                </div>
              ))}
            </div>
            <a className="carousel-control-prev" href="#footer-carousel" role="button" data-slide="prev">
              <span className="carousel-control-prev-icon" aria-hidden="true" />
            </a>
            <a className="carousel-control-next" href="#footer-carousel" role="button" data-slide="next">
              <span className="carousel-control-next-icon" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      <Footer />

      <style>{`
        .hero-stats {
          display: flex;
          align-items: stretch;
          gap: 12px;
          margin-top: 36px;
          flex-wrap: wrap;
        }
        .hero-stat-card {
          display: flex;
          align-items: center;
          gap: 12px;
          background: #fff;
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 14px 18px;
          box-shadow: var(--shadow-card);
          min-width: 140px;
        }
        .hero-stat-icon-wrap {
          width: 38px;
          height: 38px;
          border-radius: var(--radius-sm);
          background: var(--brand-glow-soft);
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--brand);
          font-size: 18px;
          flex-shrink: 0;
        }
        .hero-stat-num {
          display: block;
          font-family: 'Space Mono', monospace;
          font-size: 18px;
          font-weight: 700;
          color: var(--brand);
          line-height: 1.1;
        }
        .hero-stat-label {
          display: block;
          font-size: 11px;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.07em;
          margin-top: 2px;
        }
      `}</style>
    </>
  );
}
