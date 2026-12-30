import { Html, Head, Main, NextScript } from 'next/document';

export default function Document({ __NEXT_DATA__ }) {
  return (
    <Html lang="en">
      <Head>
        {__NEXT_DATA__.page === '/' && (
          // Digital Anumati Consent SDK: keep this the first script in <head>.
          <script
            src="https://cdn.digitalanumati.com/uat/v1/anumati-dpdp-consent-v1.js"
            data-site-key="APP_leafnest-demo_1797414819659"
            application-id="e77f0141-261a-450d-9747-5807509b8324"
          ></script>
        )}
      </Head>
      <body>
        {process.env.NEXT_PUBLIC_GTM_ID && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${process.env.NEXT_PUBLIC_GTM_ID}`}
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
