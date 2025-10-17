import React from 'react';
import LegalPage from './LegalPage';

const TermsOfUse: React.FC = () => {
  const content = (
    <>
      <p className="mb-6">Last updated: {new Date().toLocaleDateString()}</p>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
        <p className="mb-4">
          By accessing and using this website, you accept and agree to be bound by the terms and provisions of this agreement.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">2. Use License</h2>
        <p className="mb-4">
          Permission is granted to temporarily access the materials on Integer ITSM's website for personal, non-commercial transitory viewing only.
        </p>
        <p className="mb-4">This license shall automatically terminate if you violate any of these restrictions and may be terminated by Integer ITSM at any time.</p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">3. Disclaimer</h2>
        <p className="mb-4">
          The materials on Integer ITSM's website are provided on an 'as is' basis. Integer ITSM makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">4. Limitations</h2>
        <p className="mb-4">
          In no event shall Integer ITSM or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Integer ITSM's website.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">5. Governing Law</h2>
        <p className="mb-4">
          These terms and conditions are governed by and construed in accordance with the laws of Latvia, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
        </p>
      </section>
    </>
  );

  return <LegalPage title="Terms of Use" content={content} />;
};

export default TermsOfUse;