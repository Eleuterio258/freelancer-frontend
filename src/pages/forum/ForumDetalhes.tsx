import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import BackButton from '../../components/layout/BackButton';
import { forumApi } from '../../api/forum';
import type { PostDto, PostCommentDto } from '../../types';
import { useAuth } from '../../context/AuthContext';

export default function ForumDetalhes() {
  const { id } = useParams<{ id: string }>();
  const { currentUser, isLoggedIn } = useAuth();
  const [post, setPost] = useState<PostDto | null>(null);
  const [comments, setComments] = useState<PostCommentDto[]>([]);
  const [commentText, setCommentText] = useState('');

  const loadPost = () => {
    if (!id) return;
    forumApi.getById(Number(id))
      .then(res => setPost(res.data))
      .catch(() => {});
    forumApi.listComments(Number(id))
      .then(res => setComments(res.data || []))
      .catch(() => {});
  };

  useEffect(() => {
    loadPost();
  }, [id]);

  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoggedIn || !currentUser?.id || !id) return;
    await forumApi.addComment({ postId: Number(id), content: commentText });
    setCommentText('');
    loadPost();
  };

  if (!post) return <><Navbar /><div className="container mobile-padding"><p>Carregando...</p></div><Footer /></>;

  return (
    <>
      <Navbar />
      <div className="container mobile-padding" style={{ marginTop: 30 }}>
        <BackButton />
        <div className="caixa-intro mb-4">
          <h4 style={{ color: '#5d0076', fontWeight: 700 }}>{post.titulo}</h4>
          <small className="text-muted">{post.categoria} | por utilizador #{post.createdBy}</small>
          <hr />
          <p>{post.content}</p>
        </div>

        <h5>Comentários</h5>
        {comments.map((c, i) => (
          <div key={c.id || i} className="card p-3 mb-2">
            <strong>Utilizador #{c.userId}</strong>
            <p>{c.content}</p>
          </div>
        ))}

        {isLoggedIn && (
          <form onSubmit={handleComment} className="mt-3">
            <div className="form-group">
              <textarea
                className="form-control resize input-formularios"
                rows={3}
                placeholder="Escrever comentário..."
                value={commentText}
                onChange={e => setCommentText(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn" style={{ backgroundColor: '#5d0076', color: '#fff' }}>
              Comentar
            </button>
          </form>
        )}
      </div>
      <Footer />
    </>
  );
}
