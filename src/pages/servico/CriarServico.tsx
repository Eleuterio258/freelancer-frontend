import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { servicosApi } from '../../api/servicos';
import { categoriesApi } from '../../api/categories';
import { useAuth } from '../../context/AuthContext';
import type { CategoryDto, SubCategoryDto } from '../../types';

export default function CriarServico() {
  useAuth();
  const navigate = useNavigate();
  const [categories, setCategories] = useState<CategoryDto[]>([]);
  const [subcategories, setSubcategories] = useState<SubCategoryDto[]>([]);
  const [form, setForm] = useState({
    name: '', description: '', breveDes: '', price: '',
    categoryId: '', subcategoryId: '',
  });
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [pdf, setPdf] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    categoriesApi.getCategories()
      .then(res => setCategories(res.data || []))
      .catch(() => {});
  }, []);

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const catId = e.target.value;
    setForm({ ...form, categoryId: catId, subcategoryId: '' });
    if (catId) {
      categoriesApi.getSubcategories(Number(catId))
        .then(res => setSubcategories(res.data || []))
        .catch(() => {});
    } else {
      setSubcategories([]);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const newImages = [...images];
    newImages[index] = file;
    setImages(newImages);
    const reader = new FileReader();
    reader.onload = (ev) => {
      const previews = [...imagePreviews];
      previews[index] = ev.target?.result as string;
      setImagePreviews(previews);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const imageUrls: string[] = [];
    // O backend não suporta upload de imagens via FormData.
    // Usar URLs de imagem já hospedadas (placeholder para demo).
    imagePreviews.forEach(p => { if (p) imageUrls.push(p); });

    try {
      await servicosApi.create({
        name: form.name,
        description: form.description,
        price: form.price ? Number(form.price) : undefined,
        categoryId: form.categoryId ? Number(form.categoryId) : undefined,
        subcategoryId: form.subcategoryId ? Number(form.subcategoryId) : undefined,
        visibility: 'PUBLIC',
        imageUrls: imageUrls.length > 0 ? imageUrls : undefined,
      });
      navigate('/servico');
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Erro ao criar serviço.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container mobile-padding" style={{ marginTop: 30, marginBottom: 40 }}>
        <div className="background-dashboard">
          <h4 style={{ color: '#5d0076', fontWeight: 700 }}>Criar Serviço</h4>
          <hr />
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6">
                <div className="form-group">
                  <label>Nome do Serviço *</label>
                  <input className="form-control input-formularios" value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })} required />
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Preço (MZN) *</label>
                  <input type="number" className="form-control input-formularios" value={form.price}
                    onChange={e => setForm({ ...form, price: e.target.value })} required />
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Categoria *</label>
                  <select className="form-control input-formularios" value={form.categoryId} onChange={handleCategoryChange} required>
                    <option value="">Selecionar</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Subcategoria *</label>
                  <select className="form-control input-formularios" value={form.subcategoryId}
                    onChange={e => setForm({ ...form, subcategoryId: e.target.value })} required disabled={!form.categoryId}>
                    <option value="">Selecionar</option>
                    {subcategories.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="col-12">
                <div className="form-group">
                  <label>Breve Descrição *</label>
                  <textarea className="form-control resize input-formularios" rows={2} value={form.breveDes}
                    onChange={e => setForm({ ...form, breveDes: e.target.value })} required />
                </div>
              </div>
              <div className="col-12">
                <div className="form-group">
                  <label>Descrição Completa *</label>
                  <textarea className="form-control resize input-formularios" rows={4} value={form.description}
                    onChange={e => setForm({ ...form, description: e.target.value })} required />
                </div>
              </div>

              {/* Image uploads */}
              {[0, 1, 2].map(i => (
                <div key={i} className="col-md-4">
                  <div className="form-group">
                    <label>Imagem {i + 1}</label>
                    <div className="uploadFile">
                      <span className="filename">{images[i]?.name || 'Escolher ficheiro'}</span>
                      <input type="file" accept="image/*" onChange={e => handleImageChange(e, i)} />
                    </div>
                    {imagePreviews[i] && (
                      <img src={imagePreviews[i]} alt={`preview ${i}`} style={{ width: '100%', marginTop: 8, borderRadius: 8 }} />
                    )}
                  </div>
                </div>
              ))}

              <div className="col-md-4">
                <div className="form-group">
                  <label>Portfólio (PDF)</label>
                  <div className="uploadFile">
                    <span className="filename">{pdf?.name || 'Escolher PDF'}</span>
                    <input type="file" accept=".pdf" onChange={e => setPdf(e.target.files?.[0] || null)} />
                  </div>
                </div>
              </div>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            <button type="submit" className="botao-criar btn" disabled={loading}>
              {loading ? 'A criar...' : 'Criar Serviço'}
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
}
