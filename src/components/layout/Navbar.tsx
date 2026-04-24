import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import LoginModal from '../auth/LoginModal';
import {
  HiOutlineHome,
  HiOutlineSearch,
  HiOutlineBriefcase,
  HiOutlineChatAlt2,
  HiOutlineBell,
  HiOutlineUser,
  HiOutlineLogout,
  HiOutlineMenu,
  HiOutlineX,
} from 'react-icons/hi';
import { MdOutlineForum } from 'react-icons/md';

export default function Navbar() {
  const { currentUser, isLoggedIn, signOut } = useAuth();
  const [showLogin, setShowLogin] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault();
    signOut();
    navigate('/');
  };

  return (
    <>
      <nav className={`freela-nav${scrolled ? ' nav-scrolled' : ''}`}>
        <div className="nav-inner">
          {/* Logo */}
          <Link to="/" className="nav-logo">
            <img
              src="/assets/img/logo-freela-co-mz-01.svg"
              alt="Freela"
              onError={e => {
                const el = e.target as HTMLImageElement;
                el.style.display = 'none';
                if (el.parentElement) {
                  el.parentElement.innerHTML = '<span class="nav-logo-text">freela</span>';
                }
              }}
            />
          </Link>

          {/* Desktop centre links */}
          <ul className="nav-center-links">
            <li>
              <Link to="/home" className="nav-link-item">
                <HiOutlineHome /> Início
              </Link>
            </li>
            <li>
              <Link to="/servico" className="nav-link-item">
                <HiOutlineSearch /> Explorar
              </Link>
            </li>
            <li>
              <Link to="/concurso" className="nav-link-item">
                <HiOutlineBriefcase /> Djobs
              </Link>
            </li>
            <li>
              <Link to="/forum/forum" className="nav-link-item">
                <MdOutlineForum /> Fórum
              </Link>
            </li>
            {isLoggedIn && (
              <>
                <li>
                  <Link to="/chat" className="nav-link-item">
                    <HiOutlineChatAlt2 /> Mensagens
                  </Link>
                </li>
                <li>
                  <Link to="/notificacao" className="nav-link-item">
                    <HiOutlineBell /> Notificações
                  </Link>
                </li>
                <li>
                  <Link to="/dashboard" className="nav-link-item">
                    <HiOutlineUser /> Conta
                  </Link>
                </li>
              </>
            )}
          </ul>

          {/* Desktop right — auth */}
          <div className="nav-right">
            {!isLoggedIn ? (
              <>
                <button className="button-26" onClick={() => setShowLogin(true)}>
                  <HiOutlineUser /> Entrar
                </button>
                <Link to="/conta/criarconta">
                  <button className="button-36">
                    Criar Conta →
                  </button>
                </Link>
              </>
            ) : (
              <div className="nav-user">
                <span className="nav-username">
                  <HiOutlineUser />
                  {currentUser?.userName || currentUser?.email}
                </span>
                <a href="#" className="nav-logout" onClick={handleLogout}>
                  <HiOutlineLogout /> Sair
                </a>
              </div>
            )}
          </div>

          {/* Mobile toggle */}
          <button className="nav-mobile-toggle" onClick={() => setMobileOpen(o => !o)}>
            {mobileOpen ? <HiOutlineX /> : <HiOutlineMenu />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="nav-mobile-menu">
            <Link to="/home" className="nav-mobile-link" onClick={() => setMobileOpen(false)}>
              <HiOutlineHome /> Início
            </Link>
            <Link to="/servico" className="nav-mobile-link" onClick={() => setMobileOpen(false)}>
              <HiOutlineSearch /> Explorar Serviços
            </Link>
            <Link to="/concurso" className="nav-mobile-link" onClick={() => setMobileOpen(false)}>
              <HiOutlineBriefcase /> Djobs
            </Link>
            <Link to="/forum/forum" className="nav-mobile-link" onClick={() => setMobileOpen(false)}>
              <MdOutlineForum /> Fórum
            </Link>
            {isLoggedIn && (
              <>
                <Link to="/chat" className="nav-mobile-link" onClick={() => setMobileOpen(false)}>
                  <HiOutlineChatAlt2 /> Mensagens
                </Link>
                <Link to="/notificacao" className="nav-mobile-link" onClick={() => setMobileOpen(false)}>
                  <HiOutlineBell /> Notificações
                </Link>
                <Link to="/dashboard" className="nav-mobile-link" onClick={() => setMobileOpen(false)}>
                  <HiOutlineUser /> Conta
                </Link>
              </>
            )}
            <div className="nav-mobile-divider" />
            {!isLoggedIn ? (
              <div className="nav-mobile-auth">
                <button className="button-26" onClick={() => { setShowLogin(true); setMobileOpen(false); }}>
                  <HiOutlineUser /> Entrar
                </button>
                <Link to="/conta/criarconta" onClick={() => setMobileOpen(false)}>
                  <button className="button-36">Criar Conta →</button>
                </Link>
              </div>
            ) : (
              <a href="#" className="nav-mobile-link" onClick={handleLogout}>
                <HiOutlineLogout /> Sair ({currentUser?.userName || currentUser?.email})
              </a>
            )}
          </div>
        )}
      </nav>

      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </>
  );
}
