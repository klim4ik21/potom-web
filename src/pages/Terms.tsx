import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Mascot from '../components/Mascot';
import PerkList from '../components/PerkList';
import './Terms.css';

const SECTIONS: Array<{ title: string; body: ReactNode }> = [
  {
    title: 'the app',
    body: 'Potom is a personal app for capturing tasks, notes, and thoughts. It is provided "as is", without warranties of any kind. We do our best to keep it working, but we can\'t guarantee it will be error-free or always available.',
  },
  {
    title: 'your content',
    body: 'Everything you create in Potom stays on your device and belongs to you. You are responsible for your own data and for keeping backups.',
  },
];

const SUBSCRIPTION_ITEMS = [
  'Payment is charged to your Apple ID at confirmation of purchase.',
  'The subscription automatically renews for the same period and price unless it is cancelled at least 24 hours before the end of the current period.',
  'Your account is charged for renewal within 24 hours prior to the end of the current period.',
  'You can manage or cancel your subscription in your App Store account settings after purchase.',
  'Prices are shown in the app and may vary by region.',
];

const MORE_SECTIONS: Array<{ title: string; body: ReactNode }> = [
  {
    title: 'refunds',
    body: 'Purchases are handled by Apple. Refund requests are subject to Apple’s policies and are managed through Apple, not the developer.',
  },
  {
    title: 'acceptable use',
    body: "Don't use the app for anything unlawful, and don't attempt to reverse engineer, disrupt, or misuse it.",
  },
  {
    title: 'changes',
    body: 'We may update the app and these terms over time. Continued use after changes means you accept the updated terms.',
  },
  {
    title: 'standard eula',
    body: (
      <>
        Your use of the app is also governed by Apple's{' '}
        <a
          href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
          className="terms-contact-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          Standard End User License Agreement
        </a>
        .
      </>
    ),
  },
];

export default function Terms() {
  return (
    <main className="terms">
      <Link to="/" className="terms-back text-caption">
        ← potom
      </Link>

      <div className="terms-header">
        <Mascot mood="idle" size={56} />
        <h1 className="terms-title text-hero">terms</h1>
        <p className="terms-updated text-caption">last updated: july 26, 2026</p>
      </div>

      <p className="terms-lede text-body">
        By downloading or using Potom, you agree to these terms.
      </p>

      <div className="terms-sections">
        {SECTIONS.map((section) => (
          <section key={section.title} className="terms-section">
            <h2 className="terms-section-title text-body">{section.title}</h2>
            <p className="terms-section-body text-subtitle">{section.body}</p>
          </section>
        ))}

        <section className="terms-section">
          <h2 className="terms-section-title text-body">potom plus subscription</h2>
          <p className="terms-section-body text-subtitle">
            Potom offers an optional auto-renewable subscription, Potom Plus, with monthly
            and yearly plans.
          </p>
          <PerkList className="terms-subscription-list" items={SUBSCRIPTION_ITEMS} />
          <p className="terms-section-body text-subtitle">
            Any unused portion of a free trial, if offered, is forfeited when you purchase
            a subscription.
          </p>
        </section>

        {MORE_SECTIONS.map((section) => (
          <section key={section.title} className="terms-section">
            <h2 className="terms-section-title text-body">{section.title}</h2>
            <p className="terms-section-body text-subtitle">{section.body}</p>
          </section>
        ))}

        <section className="terms-section">
          <h2 className="terms-section-title text-body">contact</h2>
          <p className="terms-section-body text-subtitle">
            <a href="mailto:Klim4ik20912@yandex.ru" className="terms-contact-link">
              Klim4ik20912@yandex.ru
            </a>
          </p>
        </section>
      </div>

      <Link to="/privacy" className="terms-privacy-link text-caption">
        privacy policy
      </Link>
    </main>
  );
}
