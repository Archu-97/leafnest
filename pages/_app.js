import { useEffect } from 'react';
import Script from 'next/script';
import '../styles/globals.css';
import site from '../lib/site';

const { gtmId } = site;

// Sample cookies for testing cookie scanners and consent tools. They hold no real data.
const dummyCookies = {
  leafnest_session: 'demo-session-123', // necessary
  leafnest_theme: 'light', // preference
  leafnest_analytics: 'demo-visitor-456', // analytics
  leafnest_marketing: 'demo-campaign-789', // marketing
};

export default function App({ Component, pageProps }) {
  useEffect(() => {
    const secure = window.location.protocol === 'https:' ? '; Secure' : '';
    for (const [name, value] of Object.entries(dummyCookies)) {
      // The session cookie expires when the browser closes; the others last 30 days.
      const maxAge = name === 'leafnest_session' ? '' : '; Max-Age=2592000';
      document.cookie = `${name}=${value}; Path=/; SameSite=Lax${maxAge}${secure}`;
    }
  }, []);

  return (
    <>
      {gtmId && (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${JSON.stringify(gtmId)});`}
        </Script>
      )}
      <Component {...pageProps} />
    </>
  );
}
