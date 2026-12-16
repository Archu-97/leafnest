import Link from 'next/link';
import Layout from '../components/Layout';
import site from '../lib/site';

export default function Home() {
  return (
    <Layout title="LeafNest | Plant care made simple" description="LeafNest helps you care for your house plants with reminders and simple guides.">
      <section className="hero">
        <div>
          <h1>Happy plants, without the guesswork.</h1>
          <p>LeafNest reminds you when to water, feed and repot, with plain-language guides for every corner of your home.</p>
          <Link className="button" href="/#contact">Get early access</Link>
        </div>
        <div className="art" role="img" aria-label="Potted plant">🪴</div>
      </section>
      <section id="features">
        <h2>What you get</h2>
        <div className="grid">
          <article className="card"><h3>💧 Watering reminders</h3><p>A schedule for each plant, adjusted to the season.</p></article>
          <article className="card"><h3>☀️ Light guide</h3><p>Find the right spot for every plant you own.</p></article>
          <article className="card"><h3>📓 Care journal</h3><p>Note new leaves, repotting days and problems.</p></article>
        </div>
      </section>
      <section id="contact">
        <h2>Contact us</h2>
        <p>Write to <a href={`mailto:${site.email}`}>{site.email}</a> to join early access or ask a question.</p>
      </section>
    </Layout>
  );
}
