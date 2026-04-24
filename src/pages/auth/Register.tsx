import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authApi } from '../../api/auth';
import { useAuth } from '../../context/AuthContext';
import type { AuthPayload, AccountType } from '../../types';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import {
  HiOutlineUser,
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineLockClosed,
  HiOutlineCalendar,
  HiOutlineGlobe,
  HiOutlineIdentification,
  HiOutlineCheckCircle,
  HiOutlineArrowRight,
} from 'react-icons/hi';

const PAISES = [
  'Angola','Brasil','Cabo Verde','Guiné-Bissau','Moçambique','Portugal',
  'São Tomé e Príncipe','Timor-Leste','Afeganistão','África do Sul',
  'Albânia','Alemanha','Andorra','Argentina','Austrália','Áustria',
  'Bélgica','Bolívia','Botswana','Bulgária','Cambodja','Camarões',
  'Canadá','Chile','China','Colômbia','Congo','Coreia do Sul','Costa Rica',
  'Croácia','Cuba','Dinamarca','Egito','El Salvador','Equador','Espanha',
  'Estados Unidos','Etiópia','Filipinas','Finlândia','França','Gana','Grécia',
  'Guatemala','Haiti','Honduras','Hungria','Índia','Indonésia','Irão','Iraque',
  'Irlanda','Israel','Itália','Jamaica','Japão','Jordânia','Quénia','Líbano',
  'Líbia','Lituânia','Luxemburgo','Madagáscar','Malásia','Mali','Marrocos',
  'México','Namíbia','Nepal','Nicarágua','Nigéria','Noruega','Nova Zelândia',
  'Países Baixos','Paquistão','Paraguai','Peru','Polónia','Reino Unido',
  'República Dominicana','Roménia','Rússia','Ruanda','Senegal','Serra Leoa',
  'Singapura','Somália','Sri Lanka','Suécia','Suíça','Tanzânia','Tailândia',
  'Tunísia','Turquia','Uganda','Ucrânia','Uruguai','Venezuela','Vietname','Zâmbia','Zimbabué'
];

const PERKS = [
  'Crie e publique serviços gratuitamente',
  'Encontre freelancers em segundos',
  'Candidate-se a Djobs activos',
  '0% de comissão em qualquer operação',
  'Comunidade de +1600 profissionais',
];

export default function Register() {
  const { saveToken, saveUser } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nome: '', apelido: '', email: '', contacto: '',
    password: '', confirmar: '', genero: '', tipo: '',
    dataNascimento: '', nacionalidade: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmar) {
      setError('As senhas não são compatíveis.');
      return;
    }
    setLoading(true);
    const accountTypeMap: Record<string, AccountType> = {
      FREELANCER: 'FREELANCER',
      EMPRESA: 'COMPANY',
      INDIVIDUAL: 'INDIVIDUAL',
    };
    const accountType = accountTypeMap[form.tipo];
    if (!accountType) {
      setError('Tipo de conta inválido.');
      setLoading(false);
      return;
    }
    try {
      const res = await authApi.register(form.email, form.password, accountType);
      const data = res.data as AuthPayload;
      if (data?.token && data?.user) {
        saveToken(data.token);
        saveUser(data.user);
        navigate('/dashboard');
      }
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Erro ao criar conta.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="auth-page">
        <div className="auth-split">

          {/* Left — Brand panel */}
          <div className="auth-brand-panel">
            <div className="auth-brand-inner">
              <div className="auth-brand-logo">freela</div>
              <h2 className="auth-brand-heading">
                Junte-se à comunidade freelancer #1 de Moçambique
              </h2>
              <p className="auth-brand-sub">
                Crie a sua conta gratuita e comece a conectar talento com oportunidade hoje mesmo.
              </p>
              <ul className="auth-perks">
                {PERKS.map((p, i) => (
                  <li key={i} className="auth-perk-item">
                    <HiOutlineCheckCircle className="auth-perk-icon" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right — Form */}
          <div className="auth-form-panel">
            <div className="auth-form-inner">
              <div className="section-label" style={{ marginBottom: 8 }}>
                <HiOutlineUser /> Nova Conta
              </div>
              <h3 className="auth-form-title">Criar conta gratuita</h3>
              <p className="auth-form-sub">
                Já tem conta?{' '}
                <Link to="/" style={{ color: 'var(--brand)', fontWeight: 600 }}>
                  Entrar
                </Link>
              </p>

              <form onSubmit={handleSubmit} noValidate>
                <div className="row">
                  <div className="col-md-6">
                    <div className="auth-field">
                      <label><HiOutlineUser /> Nome *</label>
                      <input className="form-control" name="nome" value={form.nome} onChange={handleChange} required placeholder="O seu nome" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="auth-field">
                      <label><HiOutlineUser /> Apelido *</label>
                      <input className="form-control" name="apelido" value={form.apelido} onChange={handleChange} required placeholder="O seu apelido" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="auth-field">
                      <label><HiOutlineMail /> E-mail *</label>
                      <input type="email" className="form-control" name="email" value={form.email} onChange={handleChange} required placeholder="email@exemplo.com" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="auth-field">
                      <label><HiOutlinePhone /> Contacto *</label>
                      <input type="tel" className="form-control" name="contacto" value={form.contacto} onChange={handleChange} required placeholder="+258 84 000 0000" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="auth-field">
                      <label><HiOutlineLockClosed /> Senha *</label>
                      <input type="password" className="form-control" name="password" value={form.password} onChange={handleChange} required minLength={6} placeholder="Mínimo 6 caracteres" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="auth-field">
                      <label><HiOutlineLockClosed /> Confirmar Senha *</label>
                      <input type="password" className="form-control" name="confirmar" value={form.confirmar} onChange={handleChange} required placeholder="Repetir senha" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="auth-field">
                      <label><HiOutlineIdentification /> Género *</label>
                      <select className="form-control" name="genero" value={form.genero} onChange={handleChange} required>
                        <option value="">Selecionar</option>
                        <option value="Masculino">Masculino</option>
                        <option value="Feminino">Feminino</option>
                        <option value="Outro">Outro</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="auth-field">
                      <label><HiOutlineIdentification /> Tipo de Conta *</label>
                      <select className="form-control" name="tipo" value={form.tipo} onChange={handleChange} required>
                        <option value="">Selecionar</option>
                        <option value="FREELANCER">Freelancer</option>
                        <option value="EMPRESA">Empresa</option>
                        <option value="INDIVIDUAL">Individual</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="auth-field">
                      <label><HiOutlineCalendar /> Data de Nascimento *</label>
                      <input type="date" className="form-control" name="dataNascimento" value={form.dataNascimento} onChange={handleChange} required />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="auth-field">
                      <label><HiOutlineGlobe /> Nacionalidade *</label>
                      <select className="form-control" name="nacionalidade" value={form.nacionalidade} onChange={handleChange} required>
                        <option value="">Selecionar</option>
                        {PAISES.map(p => <option key={p} value={p}>{p}</option>)}
                      </select>
                    </div>
                  </div>
                </div>

                {error && (
                  <div className="auth-error">{error}</div>
                )}

                <button type="submit" className="button-36 w-100 auth-submit-btn" disabled={loading}>
                  {loading ? 'A criar conta...' : <><span>Criar Conta Gratuita</span> <HiOutlineArrowRight /></>}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />

      <style>{`
        .auth-page {
          background: var(--bg);
          min-height: calc(100vh - 64px);
        }
        .auth-split {
          display: flex;
          min-height: calc(100vh - 64px);
        }
        .auth-brand-panel {
          width: 38%;
          background: linear-gradient(160deg, var(--brand-dark) 0%, var(--brand) 100%);
          display: flex;
          align-items: center;
          padding: 60px 48px;
          position: sticky;
          top: 64px;
          align-self: flex-start;
          min-height: calc(100vh - 64px);
        }
        .auth-brand-inner { max-width: 340px; }
        .auth-brand-logo {
          font-family: 'Syne', sans-serif;
          font-size: 28px;
          font-weight: 800;
          color: #fff;
          letter-spacing: -0.04em;
          margin-bottom: 24px;
          opacity: 0.95;
        }
        .auth-brand-heading {
          font-size: 22px;
          font-weight: 700;
          color: #fff;
          line-height: 1.3;
          margin-bottom: 14px;
        }
        .auth-brand-sub {
          font-size: 14px;
          color: rgba(255,255,255,0.75);
          line-height: 1.7;
          margin-bottom: 32px;
        }
        .auth-perks { list-style: none; padding: 0; margin: 0; }
        .auth-perk-item {
          display: flex;
          align-items: center;
          gap: 10px;
          color: rgba(255,255,255,0.9);
          font-size: 13.5px;
          padding: 7px 0;
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }
        .auth-perk-item:last-child { border-bottom: none; }
        .auth-perk-icon { font-size: 17px; color: rgba(255,255,255,0.8); flex-shrink: 0; }

        .auth-form-panel {
          flex: 1;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding: 48px 40px;
          background: var(--bg);
          overflow-y: auto;
        }
        .auth-form-inner {
          width: 100%;
          max-width: 600px;
        }
        .auth-form-title {
          font-size: 24px;
          font-weight: 800;
          color: var(--text);
          margin: 8px 0 4px;
          letter-spacing: -0.02em;
        }
        .auth-form-sub {
          font-size: 13.5px;
          color: var(--text-muted);
          margin-bottom: 28px;
        }
        .auth-field {
          margin-bottom: 16px;
        }
        .auth-field label {
          display: flex !important;
          align-items: center;
          gap: 6px;
          font-size: 12.5px !important;
          font-weight: 600 !important;
          color: var(--text-muted) !important;
          margin-bottom: 6px;
        }
        .auth-field label svg { font-size: 14px; color: var(--brand); }
        .auth-submit-btn {
          width: 100%;
          margin-top: 8px;
          padding: 13px 24px;
          font-size: 14.5px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .auth-error {
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #dc2626;
          border-radius: var(--radius-sm);
          padding: 10px 14px;
          font-size: 13px;
          margin-bottom: 14px;
        }
        @media (max-width: 768px) {
          .auth-brand-panel { display: none; }
          .auth-form-panel { padding: 32px 20px; }
          .auth-split { min-height: auto; }
        }
      `}</style>
    </>
  );
}
