import Layout from '../components/Layout';
import OtpForm from '../components/OtpForm';
import site from '../lib/site';

export default function Privacy() {
  return (
    <Layout title={`Privacy Center | ${site.name}`} className="narrow">
      <h1>Privacy Center</h1>
      <p>See how we handle your information and send us a privacy request.</p>

      <h2>What we collect</h2>
      <ul>
        <li>Your email address, when you contact us or make a request.</li>
        <li>Any details you write in your request.</li>
        <li>Basic technical logs kept by our hosting provider, such as IP address.</li>
      </ul>
      <h2>How we use it</h2>
      <p>We use it to verify your identity, answer your request and protect the site from abuse. We do not sell your personal information.</p>
      <h2>Your choices</h2>
      <p>You can ask to access, correct or delete your data, or to stop marketing emails.</p>

      <h2>Make a request</h2>
      <OtpForm />

      <h2>Contact</h2>
      <p>Privacy questions: <a href={`mailto:${site.email}`}>{site.email}</a></p>
    </Layout>
  );
}
