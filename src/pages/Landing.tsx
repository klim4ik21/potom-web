import { Link } from 'react-router-dom';
import Mascot from '../components/Mascot';
import Bubble from '../components/Bubble';
import Typewriter from '../components/Typewriter';
import PillButton from '../components/PillButton';
import PerkList from '../components/PerkList';
import Reveal from '../components/Reveal';
import './Landing.css';

export default function Landing() {
  return (
    <main className="landing">
      <section className="hero">
        <Mascot mood="idle" size="clamp(88px, 30vw, 128px)" />
        <h1 className="hero-title text-hero">Potom</h1>
        <p className="hero-subtitle text-subtitle">
          <Typewriter text="a quiet place for your thoughts" />
        </p>
        <PerkList
          className="hero-perks"
          items={['unlimited bubbles', 'write it down, let it go', "pop when it's done"]}
        />
        <a
          href="https://apps.apple.com/app/id6793655945"
          className="cta-link"
          aria-label="download potom on the app store"
          target="_blank"
          rel="noopener noreferrer"
        >
          <PillButton>download on the app store</PillButton>
        </a>
      </section>

      <Reveal className="just-write-reveal">
        <section id="just-write" className="just-write">
          <span className="section-eyebrow text-caption">just write</span>
          <h2 className="section-title text-hero">say it in plain words</h2>
          <p className="section-subtitle text-subtitle">no folders, no tags, no friction.</p>
          <div className="bubble-field">
            <Bubble label="haircut tomorrow at 9" size={116} delay={0} duration={7} driftX={14} />
            <Bubble label="call mom" size={82} delay={1.1} duration={6} driftX={-10} />
            <Bubble label="finish the deck" size={98} delay={0.5} duration={8} driftX={10} />
            <Bubble label="buy milk" size={76} delay={1.8} duration={6.5} driftX={-14} />
          </div>
        </section>
      </Reveal>

      <Reveal className="bubbles-reveal">
        <section className="bubbles-section">
          <span className="section-eyebrow text-caption">bubbles</span>
          <h2 className="section-title text-hero">tap to pop, hold to remind</h2>
          <div className="feature-cards">
            <div className="feature-card">
              <Mascot mood="happy" size={64} />
              <h3 className="feature-title text-body">tap to pop</h3>
              <p className="feature-body text-subtitle">
                done thinking about it. tap the bubble and let it go.
              </p>
            </div>
            <div className="feature-card">
              <Mascot mood="thinking" size={64} />
              <h3 className="feature-title text-body">hold to remind</h3>
              <p className="feature-body text-subtitle">
                hold a bubble to set a gentle reminder for later.
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal className="more-room-reveal">
        <section className="more-room">
          <Mascot mood="pay" size={56} />
          <h2 className="section-title text-hero">more room for your thoughts</h2>
          <p className="section-subtitle text-subtitle">
            unlimited bubbles, reminders, and sync. cancel anytime.
          </p>
        </section>
      </Reveal>

      <footer className="footer">
        <p className="footer-text text-caption">potom v1.0</p>
        <div className="footer-links">
          <Link to="/roadmap" className="footer-link text-caption">
            roadmap
          </Link>
          <span className="footer-dot text-caption">·</span>
          <Link to="/support" className="footer-link text-caption">
            support
          </Link>
          <span className="footer-dot text-caption">·</span>
          <Link to="/privacy" className="footer-link text-caption">
            privacy
          </Link>
          <span className="footer-dot text-caption">·</span>
          <Link to="/terms" className="footer-link text-caption">
            terms
          </Link>
        </div>
      </footer>
    </main>
  );
}
