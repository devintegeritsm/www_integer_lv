import React from 'react';
import Button from './Button';

type CaseStudyCardProps = {
  title: string;
  client: string;
  description: string;
  results: string[];
  image: string;
};

const CaseStudyCard: React.FC<CaseStudyCardProps> = ({
  title,
  client,
  description,
  results,
  image,
}) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
      <div className="relative h-48 md:h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent"></div>
        <div className="absolute bottom-4 left-4">
          <span className="bg-blue-700 text-white text-xs font-medium px-2.5 py-1 rounded">
            {client}
          </span>
        </div>
      </div>
      
      <div className="p-6 flex-grow">
        <h3 className="text-xl font-semibold mb-3 text-gray-900">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-700 mb-2">Key Results:</h4>
          <ul className="space-y-1">
            {results.map((result, index) => (
              <li key={index} className="text-gray-600 text-sm flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                {result}
              </li>
            ))}
          </ul>
        </div>
      </div>
      
      <div className="px-6 pb-6">
        <Button variant="outline" className="w-full">
          View Case Study
        </Button>
      </div>
    </div>
  );
};

export default CaseStudyCard;