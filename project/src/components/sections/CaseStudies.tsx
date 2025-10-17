import React from 'react';
import CaseStudyCard from '../ui/CaseStudyCard';

const CaseStudies: React.FC = () => {
  const caseStudies = [
    {
      title: 'Manufacturing Task Automation',
      client: 'Manufacturing Client',
      description: 'Developed and integrated a manufacturing task registration system with Microsoft Dynamics ERP to streamline production workflows and improve operational efficiency across the manufacturing process.',
      results: [
        'Reduction in production task processing time',
        'Improvement in real-time task visibility and tracking across manufacturing operations',
        'Increase in overall production efficiency',
        'Reduction in manual data entry errors by integrating task data directly with Microsoft Dynamics ERP',
        'Accelerated decision-making, with immediate access to updated task statuses and production metrics'
      ],
      image: 'https://www.integer.lv/manufacturing_client.png',
    },
    {
      title: 'Enterprise-Wide IT Outsourcing',
      client: 'Car Dealership',
      description: 'Delivered enterprise-wide IT outsourcing services for a car dealership, optimizing IT infrastructure, enhancing system reliability, and improving operational efficiency across sales, service, and administrative functions.',
      results: [
        'Improvement in overall IT system uptime and reliability',
        'Faster resolution of technical issues across departments',
        'Reduction in annual IT operational costs',
        'Enhanced customer satisfaction scores due to more reliable sales and service systems',
        'Streamlined onboarding for new employees with standardized IT processes',
      ],
      image: 'https://www.integer.lv/dilership_client.png',
    },
    {
      title: 'IT Infrastructure Optimization',
      client: 'Wholesale Corporation',
      description: 'Optimized IT infrastructure by consolidating systems, upgrading network capabilities, and implementing cloud solutions to boost performance, enhance security, and reduce operational costs across the organization.',
      results: [
        'Increase in system performance and application responsiveness',
        'Faster network speeds following infrastructure upgrades',
        'Reduction in on-premise maintenance costs after cloud migration',
        'Enhanced cybersecurity posture, achieving full compliance with industry standards',
        'Reduced downtime by implementing high-availability and disaster recovery solutions',
      ],
      image: 'https://www.integer.lv/carparts_client.png',
    },
  ];

  return (
    <section id="case-studies" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Case Studies</h2>
          <div className="w-24 h-1 bg-blue-700 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how we've helped enterprises transform their operations and achieve significant business outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <CaseStudyCard key={index} {...study} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <blockquote className="max-w-3xl mx-auto italic text-gray-600 text-lg">
            "Integer's custom enterprise solution has transformed our business operations, resulting in significant cost savings and improved customer satisfaction."
            <footer className="text-gray-500 mt-4 not-italic">
              <div className="font-semibold">Marija Jansone</div>
              <div className="text-sm">CIO, Global Manufacturing SIA.</div>
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;