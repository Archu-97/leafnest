import Head from 'next/head';
import Link from 'next/link';
import site from '../lib/site';

export default function Layout({ title, description, className = 'wrap', children }) {
  return (
    <>
      <Head>
        <title>{title}</title>
        {description && <meta name="description" content={description} />}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <header className="wrap">
        <nav>
          <Link className="logo" href="/">{site.logo} {site.name}</Link>
          <ul>
            {site.links.map(([label, href]) => (
              <li key={href}><Link href={href}>{label}</Link></li>
            ))}
            <li><Link href="/privacy">Privacy Center</Link></li>
          </ul>
        </nav>
      </header>
      <main className={className}>{children}</main>
      <footer className="wrap">
        © 2026 {site.name} · <Link href="/privacy">Privacy Center</Link> ·{' '}
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </footer>
    </>
  );
}
