import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { categoriesApi } from '../../api/categories';
import { concursoApi } from '../../api/concurso';
import type { CategoryDto, ContestDto } from '../../types';
import { useAuth } from '../../context/AuthContext';
import {
  HiOutlineViewGrid,
  HiOutlineBriefcase,
  HiOutlinePlus,
  HiOutlineArrowRight,
  HiOutlineCurrencyDollar,
  HiOutlineChevronRight,
} from 'react-icons/hi';

export default function Categories() {
  const [categories, setCategories] = useState<CategoryDto[]>([]);
  const [concursos, setConcursos] = useState<ContestDto[]>([]);
  const { currentUser, isLoggedIn } = useAuth();

  useEffect(() => {
    categoriesApi.getCategories()
      .then(res => setCategories(res.data || []))
      .catch(() => {});
    concursoApi.list()
      .then(res => setConcursos(res.data || []))
      .catch(() => {});
  }, []);

  const canPublishJob =
    isLoggedIn &&
    (currentUser?.accountType === 'COMPANY' || currentUser?.accountType === 'INDIVIDUAL');

  return (
    <div style={{ background: 'var(--bg-section)', padding: '64px 0' }}>
      <div className="container">

        {/* Categories */}
        <div style={{ marginBottom: 56 }}>
          <div className="section-header">
            <div>
              <div className="section-label">
                <HiOutlineViewGrid /> Explorar
              </div>
              <h3 className="text-title" style={{ margin: 0 }}>Categorias</h3>
            </div>
            <Link to="/servico" className="button-26">
              Ver todas <HiOutlineArrowRight />
            </Link>
          </div>

          <div className="row">
            {categories.slice(0, 4).map((cat, i) => (
              <div key={cat.id} className={`col-md-3 col-6 mb-3 anim-fade-up anim-delay-${i + 1}`}>
                <Link to={`/servico/servicesofcategory/${cat.id}`} style={{ textDecoration: 'none' }}>
                  <div className="meu-card">
                    {cat.imageUrls && cat.imageUrls[0] && (
                      <img src={cat.imageUrls[0]} alt={cat.name} className="imgcategorias" />
                    )}
                    <p className="meu-card-title">{cat.name}</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Djobs */}
        <div>
          <div className="section-header">
            <div>
              <div className="section-label">
                <HiOutlineBriefcase /> Oportunidades
              </div>
              <h3 className="text-title" style={{ margin: 0 }}>Djobs Activos</h3>
            </div>
            {canPublishJob && (
              <Link to="/concurso/criar" className="button-36">
                <HiOutlinePlus /> Publicar Djob
              </Link>
            )}
          </div>

          {concursos.length === 0 ? (
            <p style={{ color: 'var(--text-dim)', fontSize: 14 }}>Nenhum djob activo de momento.</p>
          ) : (
            <>
              <div className="row">
                {concursos.slice(0, 6).map((c, i) => (
                  <div key={c.id} className={`col-md-4 mb-3 anim-fade-up anim-delay-${(i % 3) + 1}`}>
                    <Link to={`/concurso/${c.id}`} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                      <div className="djob-card">
                        <h6 className="djob-title">{c.name}</h6>
                        <p className="djob-desc">
                          {c.description?.substring(0, 100)}{c.description && c.description.length > 100 ? '…' : ''}
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                          {c.prize !== undefined && c.prize !== null && (
                            <span className="djob-price">
                              <HiOutlineCurrencyDollar style={{ verticalAlign: 'middle', marginRight: 2 }} />
                              {c.prize} MZN
                            </span>
                          )}
                          <span style={{ fontSize: 12, color: 'var(--brand)', display: 'flex', alignItems: 'center', gap: 3 }}>
                            Ver detalhes <HiOutlineChevronRight />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>

              {concursos.length > 6 && (
                <div style={{ textAlign: 'center', marginTop: 8 }}>
                  <Link to="/concurso" className="btn-outline-info btn">
                    Ver todos os Djobs <HiOutlineArrowRight style={{ marginLeft: 6 }} />
                  </Link>
                </div>
              )}
            </>
          )}
        </div>

      </div>
    </div>
  );
}
