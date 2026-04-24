import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LoadingProvider } from './context/LoadingContext';
import Loading from './components/layout/Loading';
import ErrorBoundary from './components/ErrorBoundary';

// Pages
import Home from './pages/Home';
import Register from './pages/auth/Register';
import RecuperarSenha from './pages/auth/RecuperarSenha';
import TodosServicos from './pages/servico/TodosServicos';
import ServicoDetalhes from './pages/servico/ServicoDetalhes';
import CriarServico from './pages/servico/CriarServico';
import ResultadosPesquisa from './pages/servico/ResultadosPesquisa';
import ServicesByCategory from './pages/servico/ServicesByCategory';
import ListarConcurso from './pages/concurso/ListarConcurso';
import DetalhesConcurso from './pages/concurso/DetalhesConcurso';
import CriarConcurso from './pages/concurso/CriarConcurso';
import ForumLista from './pages/forum/ForumLista';
import ForumDetalhes from './pages/forum/ForumDetalhes';
import CoursesDetalhes from './pages/courses/CoursesDetalhes';
import Chat from './pages/chat/Chat';
import ListaDoChat from './pages/chat/ListaDoChat';
import ListaNotificacao from './pages/notificacao/ListaNotificacao';
import Dashboard from './pages/dashboard/Dashboard';
import Perfil from './pages/perfil/Perfil';
import EditPerfil from './pages/perfil/EditPerfil';
import VerPerfil from './pages/perfil/VerPerfil';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />} />

        {/* Auth */}
        <Route path="/conta/criarconta" element={<Register />} />
        <Route path="/conta/recuperarsenha" element={<RecuperarSenha />} />

        {/* Serviços */}
        <Route path="/servico" element={<TodosServicos />} />
        <Route path="/servico/pesquisados" element={<ResultadosPesquisa />} />
        <Route path="/servico/criar" element={<CriarServico />} />
        <Route path="/servico/servicesofcategory/:id" element={<ServicesByCategory />} />
        <Route path="/servico/listofservice/:id" element={<ServicesByCategory />} />
        <Route path="/servico/:id" element={<ServicoDetalhes />} />

        {/* Concurso (Djobs) */}
        <Route path="/concurso" element={<ListarConcurso />} />
        <Route path="/concurso/criar" element={<CriarConcurso />} />
        <Route path="/concurso/:id" element={<DetalhesConcurso />} />

        {/* Forum */}
        <Route path="/forum" element={<ForumLista />} />
        <Route path="/forum/forum" element={<ForumLista />} />
        <Route path="/forum/:id" element={<ForumDetalhes />} />

        {/* Courses */}
        <Route path="/courses" element={<Home />} />
        <Route path="/courses/:id" element={<CoursesDetalhes />} />
        <Route path="/courses/lecture/:id" element={<CoursesDetalhes />} />

        {/* Chat */}
        <Route path="/chat" element={<Chat />} />
        <Route path="/chat/lista" element={<ListaDoChat />} />

        {/* Notificações */}
        <Route path="/notificacao" element={<ListaNotificacao />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/homepage" element={<Dashboard />} />

        {/* Perfil */}
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/perfil/editar" element={<EditPerfil />} />
        <Route path="/perfil/:id" element={<VerPerfil />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <LoadingProvider>
            <Loading />
            <AppRoutes />
          </LoadingProvider>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
