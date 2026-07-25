import { Link } from 'react-router-dom';
import Mascot from '../components/Mascot';
import './Support.css';

const FAQ = [
  {
    question: 'where are my tasks stored?',
    answer: 'On your device only. Nothing is sent to a server.',
  },
  {
    question: "a date in my text wasn't recognized.",
    answer: "Send me the exact phrase and I'll add it to the parser.",
  },
  {
    question: 'how do i delete all my data?',
    answer: 'Delete the app — everything goes with it.',
  },
];

export default function Support() {
  return (
    <main className="support">
      <Link to="/" className="support-back text-caption">
        ← potom
      </Link>

      <div className="support-header">
        <Mascot mood="happy" size={56} />
        <h1 className="support-title text-hero">support</h1>
        <p className="support-updated text-caption">july 24, 2026</p>
      </div>

      <p className="support-lede text-body">
        questions, bugs, ideas — email{' '}
        <a href="mailto:klim4ik20912@yandex.ru" className="support-contact-link">
          klim4ik20912@yandex.ru
        </a>
        .
        <br />
        or on telegram —{' '}
        <a
          href="https://t.me/xxlv_klim"
          className="support-contact-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          t.me/xxlv_klim
        </a>
        .
        <br />
        i usually reply within a couple of days.
      </p>

      <div className="support-sections">
        <span className="support-eyebrow text-caption">faq</span>

        {FAQ.map((item) => (
          <section key={item.question} className="support-section">
            <h2 className="support-section-title text-body">{item.question}</h2>
            <p className="support-section-body text-subtitle">{item.answer}</p>
          </section>
        ))}
      </div>

      <Link to="/privacy" className="support-privacy-link text-caption">
        privacy policy
      </Link>
    </main>
  );
}
