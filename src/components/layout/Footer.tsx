import React, { useState } from 'react';
import { newsletterApi } from '../../api/newsletter';
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaGooglePlay,
} from 'react-icons/fa';
import {
  HiOutlineMail,
  HiOutlineSupport,
  HiOutlineInformationCircle,
  HiOutlineDocumentText,
  HiOutlineSearch,
  HiOutlineBriefcase,
  HiOutlineArrowUp,
  HiOutlineCheckCircle,
} from 'react-icons/hi';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await newsletterApi.subscrever(email);
      setSubscribed(true);
      setEmail('');
    } catch {}
  };

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="freela-footer">
      <div className="container">
        <div className="row">
          {/* Brand + Newsletter */}
          <div className="col-md-4 mb-4">
            <div className="footer-logo-text">freela</div>
            <p className="footer-tagline">
              A plataforma freelancer #1 em Moçambique.<br />
              Conectamos talento com oportunidade, sem comissões.
            </p>
            <p className="footer-heading">Newsletter</p>
            {subscribed ? (
              <p style={{ fontSize: 13, color: '#16a34a', display: 'flex', alignItems: 'center', gap: 6 }}>
                <HiOutlineCheckCircle style={{ fontSize: 16 }} /> Subscrito com sucesso!
              </p>
            ) : (
              <form onSubmit={handleSubscribe}>
                <div style={{ display: 'flex', gap: 0, maxWidth: 320 }}>
                  <input
                    type="email"
                    className="form-control input-formularios"
                    placeholder="O seu e-mail"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    style={{ borderRadius: '9px 0 0 9px', flex: 1 }}
                  />
                  <button
                    className="bg-padrao-freela btn"
                    type="submit"
                    style={{ borderRadius: '0 9px 9px 0', padding: '0 16px', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 6 }}
                  >
                    <HiOutlineMail /> Subscrever
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Links */}
          <div className="col-md-4 mb-4" style={{ paddingLeft: 48 }}>
            <p className="footer-heading">Links Úteis</p>
            <a href="#" className="footer-link">
              <HiOutlineInformationCircle /> Sobre Nós
            </a>
            <a href="#" className="footer-link">
              <HiOutlineDocumentText /> Termos e Condições
            </a>
            <a href="mailto:suporte@freela.co.mz" className="footer-link">
              <HiOutlineSupport /> Suporte
            </a>
            <a href="/servico" className="footer-link">
              <HiOutlineSearch /> Explorar Serviços
            </a>
            <a href="/concurso" className="footer-link">
              <HiOutlineBriefcase /> Ver Djobs
            </a>
          </div>

          {/* Social */}
          <div className="col-md-4 mb-4">
            <p className="footer-heading">Redes Sociais</p>
            <div className="footer-social">
              <a href="https://facebook.com" className="footer-social-btn" target="_blank" rel="noreferrer" title="Facebook">
                <FaFacebookF />
              </a>
              <a href="https://linkedin.com" className="footer-social-btn" target="_blank" rel="noreferrer" title="LinkedIn">
                <FaLinkedinIn />
              </a>
              <a href="https://instagram.com" className="footer-social-btn" target="_blank" rel="noreferrer" title="Instagram">
                <FaInstagram />
              </a>
              <a href="https://play.google.com/store/apps/details?id=co.mz.utech.freela" className="footer-social-btn" target="_blank" rel="noreferrer" title="Google Play">
                <FaGooglePlay />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-divider" />
        <div className="footer-bottom">
          <span className="footer-copy">
            © {new Date().getFullYear()} freela.co.mz — Powered by U-Tech
          </span>
          <button className="footer-scroll-top" onClick={scrollTop} title="Voltar ao topo">
            <HiOutlineArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}
