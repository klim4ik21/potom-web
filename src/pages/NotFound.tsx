import { Link } from 'react-router-dom';
import Mascot from '../components/Mascot';
import PillButton from '../components/PillButton';
import './NotFound.css';

export default function NotFound() {
  return (
    <main className="not-found">
      <Mascot mood="sad" size={112} />
      <h1 className="not-found-title text-hero">lost your thought</h1>
      <p className="not-found-subtitle text-subtitle">this bubble already popped.</p>
      <Link to="/" className="cta-link">
        <PillButton>back home</PillButton>
      </Link>
    </main>
  );
}
