import { Html, Head, Main, NextScript } from 'next/document';
import site from '../lib/site';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Digital Anumati Consent SDK: keep this the first script in <head>. */}
        <script
          src="https://cdn.digitalanumati.com/uat/v1/anumati-dpdp-consent-v1.js"
          data-site-key="APP_leafnest-demotest_1798711115759"
          application-id="32c88f2b-e361-4a2d-8696-6deb593f4ffb"
        ></script>
      </Head>
      <body>
        {site.gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${site.gtmId}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
            />
          </noscript>
        )}
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
