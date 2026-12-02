import LegalPage from './LegalPage';

const TermsOfService = () => {
  return (
    <LegalPage 
      title="Terms of Service" 
      lastUpdated="December 1, 2026"
      content={
        <>
          <p>By accessing or using the Auspicious Coder website and services, you agree to be bound by these Terms.</p>
          <h2>1. Services</h2>
          <p>We provide software development and IT consulting services. The specific scope of work will be defined in a separate agreement or proposal.</p>
          <h2>2. Intellectual Property</h2>
          <p>Upon full payment, all custom code and deliverables created for you will be your property. We retain the right to use general knowledge and non-proprietary techniques.</p>
          <h2>3. Limitation of Liability</h2>
          <p>Auspicious Coder shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services.</p>
          <h2>4. Governing Law</h2>
          <p>These terms are governed by the laws of India, specifically the jurisdiction of Noida, Uttar Pradesh.</p>
        </>
      }
    />
  );
};

export default TermsOfService;