import { useNavigate } from 'react-router-dom';
import { HiOutlineArrowLeft } from 'react-icons/hi';

interface BackButtonProps {
  label?: string;
  to?: string;
}

export default function BackButton({ label = 'Voltar', to }: BackButtonProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (to) navigate(to);
    else navigate(-1);
  };

  return (
    <button onClick={handleClick} className="back-btn">
      <HiOutlineArrowLeft />
      {label}
    </button>
  );
}
