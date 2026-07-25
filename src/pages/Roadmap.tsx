import { Link } from 'react-router-dom';
import Mascot from '../components/Mascot';
import PerkList from '../components/PerkList';
import './Roadmap.css';

const GROUPS: Array<{ status: string; dotClass: string; items: string[] }> = [
  {
    status: 'shipped',
    dotClass: 'roadmap-dot-shipped',
    items: [
      'tap to pop',
      'unlimited bubbles',
      'everything stored on your device',
      'hold to remind',
    ],
  },
  {
    status: 'in progress',
    dotClass: 'roadmap-dot-progress',
    items: ['sync across your devices', 'home screen widget'],
  },
  {
    status: 'planned',
    dotClass: 'roadmap-dot-planned',
    items: ['voice mode', 'apple watch companion', 'paid subscription', 'ai integration'],
  },
];

export default function Roadmap() {
  return (
    <main className="roadmap">
      <Link to="/" className="roadmap-back text-caption">
        ← potom
      </Link>

      <div className="roadmap-header">
        <Mascot mood="thinking" size={56} />
        <h1 className="roadmap-title text-hero">roadmap</h1>
        <p className="roadmap-subtitle text-subtitle">what's next for potom.</p>
        <p className="roadmap-caption text-caption">no dates, just the order we're building in.</p>
      </div>

      <div className="roadmap-groups">
        {GROUPS.map((group) => (
          <section key={group.status} className="roadmap-group">
            <div className="roadmap-group-header">
              <span className={`roadmap-dot ${group.dotClass}`} />
              <h2 className="roadmap-group-title text-body">{group.status}</h2>
            </div>
            <PerkList items={group.items} />
          </section>
        ))}
      </div>
    </main>
  );
}
