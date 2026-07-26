import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Mascot from '../components/Mascot';
import './Privacy.css';

const SECTIONS: Array<{ title: string; body: ReactNode }> = [
  {
    title: 'what is processed',
    body: 'Tasks, notes, and thoughts you create in the app are stored solely on your device. The developer has no access to them.',
  },
  {
    title: 'third parties',
    body: 'No data is shared with anyone. The app contains no analytics, advertising SDKs, or trackers.',
  },
  {
    title: 'network',
    body: 'The app does not send your content to any external server. It stays on your device.',
  },
  {
    title: 'purchases',
    body: (
      <>
        Potom Plus is an auto-renewable subscription. Payments are processed by Apple
        through the App Store — we never see or store your payment details. Purchase and
        subscription status are handled by Apple and are subject to{' '}
        <a
          href="https://www.apple.com/legal/privacy/"
          className="privacy-contact-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          Apple's Privacy Policy
        </a>
        .
      </>
    ),
  },
  {
    title: 'calendar',
    body: "If you turn on calendar sync, the tasks you choose are written to your own Apple Calendar on your device. This stays within your Apple account and is not sent to us.",
  },
  {
    title: 'notifications',
    body: 'Local notifications are generated on your device and do not pass through third-party services.',
  },
  {
    title: 'children',
    body: 'The app is not intended to collect data from users under 13.',
  },
  {
    title: 'deleting your data',
    body: "Deleting the app permanently removes all data stored on your device. To cancel a subscription, use the App Store settings on your device.",
  },
];

export default function Privacy() {
  return (
    <main className="privacy">
      <Link to="/" className="privacy-back text-caption">
        ← potom
      </Link>

      <div className="privacy-header">
        <Mascot mood="idle" size={56} />
        <h1 className="privacy-title text-hero">privacy</h1>
        <p className="privacy-updated text-caption">last updated: july 26, 2026</p>
      </div>

      <p className="privacy-lede text-body">Potom does not collect personal data.</p>

      <div className="privacy-sections">
        {SECTIONS.map((section) => (
          <section key={section.title} className="privacy-section">
            <h2 className="privacy-section-title text-body">{section.title}</h2>
            <p className="privacy-section-body text-subtitle">{section.body}</p>
          </section>
        ))}

        <section className="privacy-section">
          <h2 className="privacy-section-title text-body">contact</h2>
          <p className="privacy-section-body text-subtitle">
            <a href="mailto:Klim4ik20912@yandex.ru" className="privacy-contact-link">
              Klim4ik20912@yandex.ru
            </a>
          </p>
        </section>
      </div>

      <Link to="/terms" className="privacy-terms-link text-caption">
        terms of use
      </Link>
    </main>
  );
}
