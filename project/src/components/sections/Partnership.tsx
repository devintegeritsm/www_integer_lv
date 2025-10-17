import React from 'react';

const Partnership: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Partnerships</h2>
          <div className="w-24 h-1 bg-blue-700 mx-auto mb-6"></div>
        </div>

        <div className="max-w-3xl mx-auto mb-12">
          <div className="bg-blue-50 p-8 rounded-lg border border-blue-100">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <div className="flex-shrink-0">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/1200px-Microsoft_logo.svg.png" 
                  alt="Microsoft Logo" 
                  className="h-12 w-auto"
                />
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Microsoft Partner</h3>
                <p className="text-gray-700">
                  As a Microsoft Partner, we deliver exceptional enterprise solutions leveraging the full Microsoft technology stack, ensuring the highest level of expertise and support for your business needs.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex flex-wrap justify-center gap-3">
            <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">Microsoft Partner</span>
            <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">Microsoft Solutions Partner</span>
            <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">Cloud Solution Provider</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partnership;