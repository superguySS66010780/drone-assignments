/*import type { AppProps } from 'next/app';

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div style={{ maxWidth: 920, margin: '24px auto', padding: '0 16px', fontFamily: 'system-ui, sans-serif' }}>
      <h1>Drone Console</h1>
      <nav style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
        <a href="/config">View Config</a>
        <a href="/submit">Temperature Log Form</a>
        <a href="/logs">View Logs</a>
      </nav>
      <Component {...pageProps} />
    </div>
  );
}*/

import type { AppProps } from 'next/app';
import Head from 'next/head';
import '../styles/globals.css';

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>Drone API Dashboard</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className="container">
        <header className="header">
          <nav className="nav">
            <a href="/config">View Config</a>
            <a href="/submit">Log Form</a>
            <a href="/logs">View Logs</a>
          </nav>
        </header>
        <main>
          <Component {...pageProps} />
        </main>
        <footer className="footer">Dark dashboard theme • auto dark mode</footer>
      </div>
    </>
  );
}

