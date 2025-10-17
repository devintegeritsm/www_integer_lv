import React, { useState, useEffect } from 'react';
import Button from './Button';

const CookieNotice: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setIsVisible(false);
  };

  const handleReject = () => {
    localStorage.setItem('cookieConsent', 'rejected');
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg z-50">
      <div className="container mx-auto px-4 py-6">
        {!showPreferences ? (
          <div className="max-w-4xl mx-auto">
            <h3 className="text-xl font-semibold mb-3">Notice</h3>
            <p className="text-gray-600 mb-2">
              We and selected third parties collect personal information and use cookies or similar technologies for technical purposes and, with your consent, for{' '}
              <strong>functionality, experience, measurement and "marketing (personalized ads)"</strong>.
            </p>
            <p className="text-gray-600 mb-2">
              You can accept, reject, or customize additional cookies under “Learn more and customize”. Denying consent may make related features unavailable.
            </p>
            <p className="text-gray-600 mb-2">
              You can withdraw your consent anytime. See our 
              <a href="/privacy-policy" className="text-blue-600 mb-2"> Privacy Policy </a> 
              for details and learn
              <a href="https://business.safety.google/privacy/" className="text-blue-600 mb-2" rel="nofollow" target="_blank"> how Google processes personal information</a>
            </p><br></br>
            <div className="flex flex-wrap gap-4 items-center">
              <Button
                variant="secondary"
                onClick={() => setShowPreferences(true)}
                className="bg-gray-200"
              >
                Learn more and customize
              </Button>
              <Button
                variant="secondary"
                onClick={handleReject}
                className="bg-gray-200"
              >
                Reject
              </Button>
              <Button
                variant="primary"
                onClick={handleAccept}
              >
                Accept
              </Button>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto">
            <h3 className="text-xl font-semibold mb-4">Cookie Preferences</h3>
            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h4 className="font-medium">Essential Cookies</h4>
                  <p className="text-sm text-gray-600">Required for the website to function properly</p>
                </div>
                <div className="bg-gray-100 px-3 py-1 rounded text-sm">Always Active</div>
              </div>
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h4 className="font-medium">Analytics Cookies</h4>
                  <p className="text-sm text-gray-600">Help us improve our website by collecting usage information</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h4 className="font-medium">Marketing Cookies</h4>
                  <p className="text-sm text-gray-600">Used to deliver personalized advertisements</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button
                variant="secondary"
                onClick={() => setShowPreferences(false)}
                className="bg-gray-200"
              >
                Back
              </Button>
              <Button
                variant="secondary"
                onClick={handleReject}
                className="bg-gray-200"
              >
                Reject All
              </Button>
              <Button
                variant="primary"
                onClick={handleAccept}
              >
                Accept All
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CookieNotice;