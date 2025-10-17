import React from 'react';
import LegalPage from './LegalPage';

const PrivacyPolicy: React.FC = () => {
  const content = (
    <>
      <p className="mb-6">Last updated: {new Date().toLocaleDateString()}</p>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">1. Introduction</h2>
        <p className="mb-4">
          Integer ITSM ("we," "our," or "us") respects your privacy and is committed to protecting your personal data. This privacy policy explains how we collect, use, and protect your personal information when you use our website and services.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">2. Information We Collect</h2>
        <p className="mb-4">We collect information that you provide directly to us, including:</p>
        <ul className="list-disc pl-6 mb-4">
          <li>Contact information (name, email address, phone number)</li>
          <li>Company information</li>
          <li>Communication preferences</li>
          <li>Information about your use of our services</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">3. How We Use Your Information</h2>
        <p className="mb-4">We use your personal information for the following purposes:</p>
        <ul className="list-disc pl-6 mb-4">
          <li>To provide and maintain our services</li>
          <li>To communicate with you about our services</li>
          <li>To improve our website and services</li>
          <li>To comply with legal obligations</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">4. Data Protection Rights</h2>
        <p className="mb-4">Under GDPR, you have the following rights:</p>
        <ul className="list-disc pl-6 mb-4">
          <li>Right to access your personal data</li>
          <li>Right to rectification of your personal data</li>
          <li>Right to erasure of your personal data</li>
          <li>Right to restrict processing of your personal data</li>
          <li>Right to data portability</li>
          <li>Right to object to processing of your personal data</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">5. Contact Information</h2>
        <p className="mb-4">
          For any questions about this privacy policy or our data practices, please contact us at:
        </p>
        <p className="mb-4">
          Integer ITSM<br />
          Martina Street 8 suite 7<br />
          Riga, LV-1048<br />
          Latvia<br />
          Email: info@integer.lv
        </p>
      </section>
    </>
  );

  return <LegalPage title="Privacy Policy" content={content} />;
};

export default PrivacyPolicy;