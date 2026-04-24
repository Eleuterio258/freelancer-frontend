import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { forumApi } from '../../api/forum';
import type { PostDto } from '../../types';
import { useAuth } from '../../context/AuthContext';

export default function ForumLista() {
  const { currentUser, isLoggedIn } = useAuth();
  const [posts, setPosts] = useState<PostDto[]>([]);
  const [form, setForm] = useState({ titulo: '', content: '', categoria: '' });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  const loadPosts = () => {
    forumApi.listar()
      .then(res => setPosts(res.data || []))
      .catch(() => {});
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoggedIn || !currentUser?.id) return;
    setLoading(true);
    try {
      await forumApi.criar({ titulo: form.titulo, content: form.content, categoria: form.categoria });
      setForm({ titulo: '', content: '', categoria: '' });
      setMsg('Post criado com sucesso!');
      loadPosts();
    } catch {
      setMsg('Erro ao criar post.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container mobile-padding" style={{ marginTop: 30 }}>
        <h4 className="text-title mb-4">Fórum</h4>

        {/* New post form */}
        {isLoggedIn && (
          <div className="background-dashboard mb-4">
            <h6 style={{ color: '#5d0076', fontWeight: 700 }}>Novo Tópico</h6>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input className="form-control input-formularios" placeholder="Título" value={form.titulo}
                  onChange={e => setForm({ ...form, titulo: e.target.value })} required />
              </div>
              <div className="form-group">
                <input className="form-control input-formularios" placeholder="Categoria" value={form.categoria}
                  onChange={e => setForm({ ...form, categoria: e.target.value })} required />
              </div>
              <div className="form-group">
                <textarea className="form-control resize input-formularios" rows={3} placeholder="Conteúdo..." value={form.content}
                  onChange={e => setForm({ ...form, content: e.target.value })} required />
              </div>
              {msg && <div className="alert alert-info">{msg}</div>}
              <button type="submit" className="btn" style={{ backgroundColor: '#5d0076', color: '#fff' }} disabled={loading}>
                {loading ? 'A publicar...' : 'Publicar'}
              </button>
            </form>
          </div>
        )}

        {/* Posts list */}
        {posts.map(post => (
          <div key={post.id} className="card p-3 mb-3">
            <Link to={`/forum/${post.id}`} style={{ textDecoration: 'none' }}>
              <h6 style={{ color: '#5d0076', fontWeight: 700 }}>{post.titulo}</h6>
            </Link>
            <p className="text-secondary" style={{ fontSize: 13 }}>{post.content?.substring(0, 150)}...</p>
            <div className="d-flex justify-content-between">
              <small className="text-muted">por {post.createdBy}</small>
              <small className="text-muted">{post.categoria}</small>
            </div>
          </div>
        ))}
        {posts.length === 0 && <div className="alert alert-info">Nenhum tópico ainda.</div>}
      </div>
      <Footer />
    </>
  );
}
