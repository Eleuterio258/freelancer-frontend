import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authApi } from '../../api/auth';
import { useAuth } from '../../context/AuthContext';
import type { AuthPayload } from '../../types';
import {
  HiOutlineMail,
  HiOutlineLockClosed,
  HiOutlineX,
  HiOutlineArrowRight,
} from 'react-icons/hi';

interface Props {
  onClose: () => void;
}

export default function LoginModal({ onClose }: Props) {
  const { saveToken, saveUser } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Close on ESC key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await authApi.login(form.email, form.password);
      const data = res.data as AuthPayload;
      if (data?.token && data?.user) {
        saveToken(data.token);
        saveUser(data.user);
        onClose();
        navigate('/dashboard');
        window.location.reload();
      }
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Credenciais incorrectas.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-overlay" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="login-modal">

        {/* Header */}
        <div className="login-modal-header">
          <div>
            <div className="login-modal-logo">freela</div>
            <p className="login-modal-tagline">Bem-vindo de volta</p>
          </div>
          <button className="login-close-btn" onClick={onClose} aria-label="Fechar">
            <HiOutlineX />
          </button>
        </div>

        {/* Body */}
        <div className="login-modal-body">
          <form onSubmit={handleSubmit} noValidate>
            <div className="login-field">
              <label>
                <HiOutlineMail /> E-mail
              </label>
              <input
                type="email"
                className="form-control"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="email@exemplo.com"
                autoFocus
              />
            </div>

            <div className="login-field">
              <label>
                <HiOutlineLockClosed /> Senha
              </label>
              <input
                type="password"
                className="form-control"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                minLength={6}
                placeholder="A sua senha"
              />
            </div>

            {error && (
              <div className="login-error">{error}</div>
            )}

            <button type="submit" className="button-36 login-submit-btn" disabled={loading}>
              {loading
                ? 'A entrar...'
                : <><span>Entrar na conta</span> <HiOutlineArrowRight /></>
              }
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="login-modal-footer">
          <Link to="/conta/recuperarsenha" onClick={onClose} className="login-footer-link">
            Esqueceu a palavra-passe?
          </Link>
          <span className="login-footer-sep">·</span>
          <Link to="/conta/criarconta" onClick={onClose} className="login-footer-link login-footer-register">
            Criar nova conta →
          </Link>
        </div>
      </div>

      <style>{`
        .login-overlay {
          position: fixed;
          inset: 0;
          background: rgba(26, 0, 48, 0.45);
          backdrop-filter: blur(6px);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          animation: fadeIn 0.2s ease;
        }
        .login-modal {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(93, 0, 118, 0.2);
          width: 100%;
          max-width: 420px;
          overflow: hidden;
          animation: slideUp 0.25s ease;
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        .login-modal-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          padding: 24px 24px 0;
        }
        .login-modal-logo {
          font-family: 'Syne', sans-serif;
          font-size: 22px;
          font-weight: 800;
          color: var(--brand);
          letter-spacing: -0.04em;
          line-height: 1;
        }
        .login-modal-tagline {
          font-size: 13px;
          color: var(--text-muted);
          margin: 4px 0 0;
        }
        .login-close-btn {
          width: 32px;
          height: 32px;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border);
          background: transparent;
          color: var(--text-dim);
          font-size: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
        }
        .login-close-btn:hover {
          background: var(--brand-glow-soft);
          color: var(--brand);
          border-color: var(--border-hover);
        }
        .login-modal-body {
          padding: 20px 24px;
        }
        .login-field {
          margin-bottom: 16px;
        }
        .login-field label {
          display: flex !important;
          align-items: center;
          gap: 6px;
          font-size: 12.5px !important;
          font-weight: 600 !important;
          color: var(--text-muted) !important;
          margin-bottom: 6px;
        }
        .login-field label svg { font-size: 14px; color: var(--brand); }
        .login-submit-btn {
          width: 100%;
          padding: 12px 20px;
          font-size: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-top: 4px;
        }
        .login-error {
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #dc2626;
          border-radius: var(--radius-sm);
          padding: 10px 14px;
          font-size: 13px;
          margin-bottom: 14px;
        }
        .login-modal-footer {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 14px 24px 20px;
          border-top: 1px solid var(--border);
          flex-wrap: wrap;
        }
        .login-footer-link {
          font-size: 13px;
          color: var(--text-muted);
          transition: color 0.2s;
        }
        .login-footer-link:hover { color: var(--brand); }
        .login-footer-register {
          color: var(--brand) !important;
          font-weight: 600;
        }
        .login-footer-sep {
          color: var(--text-dim);
          font-size: 12px;
        }
      `}</style>
    </div>
  );
}
