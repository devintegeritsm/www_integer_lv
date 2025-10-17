import React from 'react';
import LegalPage from './LegalPage';

const CookiePolicy: React.FC = () => {
  const content = (
    <>
      <p className="mb-6">Last updated: {new Date().toLocaleDateString()}</p>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">1. What Are Cookies</h2>
        <p className="mb-4">
          Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently and provide information to the website owners.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">2. How We Use Cookies</h2>
        <p className="mb-4">We use cookies for the following purposes:</p>
        <ul className="list-disc pl-6 mb-4">
          <li>Essential cookies: Required for the website to function properly</li>
          <li>Analytics cookies: Help us understand how visitors interact with our website</li>
          <li>Marketing cookies: Used to deliver personalized advertisements</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">3. Cookie Management</h2>
        <p className="mb-4">
          You can control and manage cookies in various ways. Please keep in mind that removing or blocking cookies can impact your user experience and parts of our website might no longer be fully accessible.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">4. Types of Cookies We Use</h2>
        <div className="mb-4">
          <h3 className="text-xl font-semibold mb-2">Essential Cookies</h3>
          <p className="mb-4">These cookies are necessary for the website to function properly and cannot be disabled.</p>
        </div>
        <div className="mb-4">
          <h3 className="text-xl font-semibold mb-2">Analytics Cookies</h3>
          <p className="mb-4">These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously.</p>
        </div>
        <div className="mb-4">
          <h3 className="text-xl font-semibold mb-2">Marketing Cookies</h3>
          <p className="mb-4">These cookies are used to track visitors across websites to display relevant advertisements.</p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">5. List of Cookies</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Function</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Lifespan</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">cookieConsent</td>
                <td className="px-6 py-4 text-sm text-gray-500">Stores user's cookie consent preferences</td>
                <td className="px-6 py-4 text-sm text-gray-500">Essential</td>
                <td className="px-6 py-4 text-sm text-gray-500">1 year</td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">analyticsConsent</td>
                <td className="px-6 py-4 text-sm text-gray-500">Stores user's analytics cookies preferences</td>
                <td className="px-6 py-4 text-sm text-gray-500">Essential</td>
                <td className="px-6 py-4 text-sm text-gray-500">1 year</td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">marketingConsent</td>
                <td className="px-6 py-4 text-sm text-gray-500">Stores user's marketing cookies preferences</td>
                <td className="px-6 py-4 text-sm text-gray-500">Essential</td>
                <td className="px-6 py-4 text-sm text-gray-500">1 year</td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">sessionId</td>
                <td className="px-6 py-4 text-sm text-gray-500">Maintains user session information</td>
                <td className="px-6 py-4 text-sm text-gray-500">Essential</td>
                <td className="px-6 py-4 text-sm text-gray-500">Session</td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">_ga</td>
                <td className="px-6 py-4 text-sm text-gray-500">Used to distinguish users for analytics</td>
                <td className="px-6 py-4 text-sm text-gray-500">Analytics</td>
                <td className="px-6 py-4 text-sm text-gray-500">2 years</td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">_gid</td>
                <td className="px-6 py-4 text-sm text-gray-500">Used to distinguish users for 24 hours</td>
                <td className="px-6 py-4 text-sm text-gray-500">Analytics</td>
                <td className="px-6 py-4 text-sm text-gray-500">24 hours</td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">_fbp</td>
                <td className="px-6 py-4 text-sm text-gray-500">Used by Facebook to deliver advertisements</td>
                <td className="px-6 py-4 text-sm text-gray-500">Marketing</td>
                <td className="px-6 py-4 text-sm text-gray-500">3 months</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">6. Contact Us</h2>
        <p className="mb-4">
          If you have any questions about our use of cookies, please contact us at:
        </p>
        <p>
          Integer ITSM<br />
          Martina Street 8 suite 7<br />
          Riga, LV-1048<br />
          Latvia<br />
          Email: info@integer.lv
        </p>
      </section>
    </>
  );

  return <LegalPage title="Cookie Policy" content={content} />;
};

export default CookiePolicy;