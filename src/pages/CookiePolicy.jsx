import LegalPage from './LegalPage';

const CookiePolicy = () => {
  return (
    <LegalPage 
      title="Cookie Policy" 
      lastUpdated="December 1, 2026"
      content={
        <>
          <p>This Cookie Policy explains how Auspicious Coder uses cookies and similar technologies on our website.</p>
          <h2>1. What Are Cookies?</h2>
          <p>Cookies are small text files stored on your device that help websites function properly and remember your preferences.</p>
          <h2>2. How We Use Cookies</h2>
          <p>We use essential cookies for website functionality. We may also use analytics cookies (like Google Analytics) to understand how visitors interact with our site.</p>
          <h2>3. Managing Cookies</h2>
          <p>You can control or delete cookies through your browser settings. Disabling cookies may affect certain features of the website.</p>
          <h2>4. Contact</h2>
          <p>For questions about our cookie usage, email us at auspicious.coder.pvt.ltd@gmail.com.</p>
        </>
      }
    />
  );
};

export default CookiePolicy;