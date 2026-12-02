import LegalPage from './LegalPage';

const PrivacyPolicy = () => {
  return (
    <LegalPage 
      title="Privacy Policy" 
      lastUpdated="December 1, 2026"
      content={
        <>
          <p>At Auspicious Coder, we take your privacy seriously. This policy describes how we collect, use, and protect your personal information.</p>
          <h2>1. Information We Collect</h2>
          <p>We collect information you provide directly to us, such as when you fill out a contact form, request a quote, or communicate with us via email or WhatsApp.</p>
          <h2>2. How We Use Your Information</h2>
          <p>We use the information to respond to your inquiries, provide services, and improve our website experience. We do not sell your data to third parties.</p>
          <h2>3. Data Security</h2>
          <p>We implement industry-standard security measures to protect your data. However, no method of transmission over the internet is 100% secure.</p>
          <h2>4. Contact Us</h2>
          <p>If you have questions about this policy, please contact us at auspicious.coder.pvt.ltd@gmail.com.</p>
        </>
      }
    />
  );
};

export default PrivacyPolicy;