import { useState } from 'react';
import { Link } from 'react-router-dom';
import { servicesContact } from '../config/services.js';

const { businessEmail, bookingUrl, formEndpoint } = servicesContact;

const whoFor = [
  'You’re paying a site builder every month and still don’t really own your site.',
  'You run a local service (cleaning, contracting, salons, food, repairs) and want people to find you and book you.',
  'You make things and want to sell them online without renting your own store back every month.',
  'You’d rather swap skills than write a big check.',
];

const whatYouGet = [
  ['A custom site', 'built for your business, fast on phones and laptops. No cookie-cutter template.'],
  ['The features you actually need:', 'online booking, a services menu, a gallery, a contact form, or a full online store.'],
  ['Hosting set up for you', 'on Cloudflare, under an account in your name. Plenty of small sites run free there.'],
  ['The keys:', 'your domain, your hosting account, and the code in a GitHub repo you own.'],
  ['A walkthrough at handoff', 'so you know what you have and how to change the simple stuff.'],
];

const stillCosts = [
  ['Your domain name', '(like yourbusiness.com) renews once a year with the registrar. It’s yours, in your name.'],
  ['Hosting', 'is free for most small sites on Cloudflare’s free plan. If your site gets very busy or needs extras, a paid plan may make sense, and I’ll tell you before that happens.'],
  ['Card payments:', 'if you sell online, the payment processor (Stripe, Square or similar) takes a small cut of each sale. Every store pays this; I don’t add anything on top.'],
];

const steps = [
  ['We chat.', 'Free, no pressure. You tell me about your business and what you want the site to do.'],
  ['I send a plan.', 'Pages, features, timeline, and the price or trade, all in writing.'],
  ['I build it.', 'You get a private preview link and can click around as it comes together.'],
  ['We launch.', 'Your site goes live on your domain.'],
  ['You get the keys.', 'Domain, hosting and code, all in your name, plus a walkthrough.'],
];

function Soon() {
  return <span className="hub-soon">Coming soon</span>;
}

function ReachOutForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const canSend = Boolean(formEndpoint || businessEmail);

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (formEndpoint) {
      try {
        const res = await fetch(formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error(String(res.status));
        setSent(true);
      } catch {
        setError('That didn’t go through. Try again, or email me instead.');
      }
      return;
    }
    if (businessEmail) {
      const body = `Name: ${data.name}\nBusiness: ${data.business}\nBest way to reach me: ${data.reach}\n\n${data.message}`;
      window.location.href = `mailto:${businessEmail}?subject=${encodeURIComponent(
        `Website for ${data.business || 'my business'}`,
      )}&body=${encodeURIComponent(body)}`;
    }
  }

  if (sent) {
    return <p className="services-form-done">Got it! I’ll get back to you soon.</p>;
  }

  return (
    <form className="services-form" onSubmit={onSubmit}>
      <label>
        Your name
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        Your business
        <input name="business" required autoComplete="organization" />
      </label>
      <label>
        Best way to reach you
        <input name="reach" required placeholder="Email or phone" />
      </label>
      <label>
        What do you need?
        <textarea name="message" rows={4} placeholder="A booking site, an online store, a refresh of what you have..." />
      </label>
      <button className="btn btn-primary" type="submit" disabled={!canSend}>
        Have me reach out
      </button>
      {!canSend ? <Soon /> : null}
      {error ? <p className="services-form-error">{error}</p> : null}
    </form>
  );
}

export default function ServicesPage() {
  return (
    <div className="services-page">
      <header className="hero services-hero">
        <p className="services-kicker">For small businesses</p>
        <h1 className="page-title">Your website. Your store. No monthly fees. Actually yours.</h1>
        <p className="hero-tagline">
          Are you a small business looking for a website at a fraction of the price, with none of the monthly fees and
          TRUE ownership of your ecommerce? Let’s get in touch, because I would love to work with you!
        </p>
        <p className="page-lead">
          I’m Hunter, a senior software engineer who builds sites for big companies by day. Now I’m building them for
          small businesses, for a lot less, or in trade for what you do best.
        </p>
        <div className="hero-cta">
          <a className="btn btn-primary" href="#contact">
            Let’s talk
          </a>
          <Link className="btn btn-ghost" to="/work">
            See what I’ve built
          </Link>
        </div>
      </header>

      <section className="section">
        <h2 className="section-title">Who it’s for</h2>
        <p className="section-lead">This is for you if:</p>
        <ul className="services-list">
          {whoFor.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2 className="section-title">What you get</h2>
        <ul className="services-list">
          {whatYouGet.map(([b, t]) => (
            <li key={b}>
              <strong>{b}</strong> {t}
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2 className="section-title">True ownership (and what still costs money)</h2>
        <p className="section-lead">
          No monthly fee to me, ever. When we’re done, everything is in your name, and you can take it to any developer
          you like.
        </p>
        <p className="section-lead">
          To be straight with you, a couple of things still cost something, no matter who builds your site:
        </p>
        <ul className="services-list">
          {stillCosts.map(([b, t]) => (
            <li key={b}>
              <strong>{b}</strong> {t}
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2 className="section-title">Pay or trade</h2>
        <p className="section-lead">
          You get one flat price for the whole project, agreed in writing before I start. No surprise invoices, no
          subscription.
        </p>
        <p className="section-lead">
          Or let’s trade. You trade your goods and services for mine. Maybe you cut hair, fix cars, cater, print, or
          build things I need. If it’s a fair swap, I’m in. A mix of cash and trade works too.
        </p>
      </section>

      <section className="section">
        <h2 className="section-title">How it works</h2>
        <ol className="services-steps">
          {steps.map(([b, t]) => (
            <li key={b}>
              <strong>{b}</strong> {t}
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <h2 className="section-title">Why me</h2>
        <p className="section-lead">
          I’ve spent 6+ years as a software engineer and consultant on apps for companies like The Home Depot, Best Buy
          and Edward Jones, including payment software and customer-facing logins. I build my own apps too: you can poke
          at them on my <Link to="/work">work page</Link>.
        </p>
        <p className="section-lead">
          You get that same quality on your small business site, without the agency price tag.
        </p>
      </section>

      <section className="section section-cta" id="contact">
        <h2 className="section-title">Ready to stop paying rent on your website? Let’s talk.</h2>
        <div className="services-contact">
          <div className="services-contact-card">
            <h3>Email me</h3>
            <p>Reach me directly.</p>
            {businessEmail ? <a href={`mailto:${businessEmail}`}>{businessEmail}</a> : <Soon />}
          </div>
          <div className="services-contact-card">
            <h3>Have me reach out</h3>
            <p>Tell me a little about your business and I’ll get back to you.</p>
            <ReachOutForm />
          </div>
          <div className="services-contact-card">
            <h3>Book a free call</h3>
            <p>Rather just talk it through? Grab a time.</p>
            {bookingUrl ? (
              <a className="btn btn-ghost" href={bookingUrl} target="_blank" rel="noreferrer">
                Book a call
              </a>
            ) : (
              <Soon />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
