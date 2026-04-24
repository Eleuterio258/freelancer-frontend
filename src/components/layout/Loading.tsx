import { useLoading } from '../../context/LoadingContext';

export default function Loading() {
  const { loading } = useLoading();

  if (!loading) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(255,255,255,0.7)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div className="spinner-border" style={{ color: '#5d0076' }} role="status">
        <span className="sr-only">Carregando...</span>
      </div>
    </div>
  );
}
