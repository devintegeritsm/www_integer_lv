import React from 'react';

type LegalPageProps = {
  title: string;
  content: React.ReactNode;
};

const LegalPage: React.FC<LegalPageProps> = ({ title, content }) => {
  return (
    <div className="pt-24 pb-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold mb-8 text-gray-900">{title}</h1>
          <div className="prose max-w-none">{content}</div>
        </div>
      </div>
    </div>
  );
};

export default LegalPage;