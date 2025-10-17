import React from 'react';
import ServiceCard from '../ui/ServiceCard';
import { Code, Layers, Zap, Cloud, Database, Workflow, Search, Server, HeadsetIcon } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      title: 'Custom Enterprise Software Development',
      description: 'We design and build tailor-made enterprise software solutions that address your specific business needs, streamline operations, and drive growth.',
      icon: Code
    },
    {
      title: 'Business Process Automation',
      description: 'Transform manual processes into efficient automated workflows that reduce errors, save time, and allow your team to focus on high-value tasks.',
      icon: Workflow
    },
    {
      title: 'Microsoft Dynamics',
      description: 'Leverage our expertise in Microsoft Dynamics implementation, customization, and integration to optimize your business operations and enhance productivity.',
      icon: Database
    },
    {
      title: 'IT Infrastructure Audit',
      description: 'With over a decade of industry experience, we provide comprehensive IT infrastructure assessments, delivering professional evaluations of operational efficiency and recommendations for improvement.',
      icon: Search
    },
    {
      title: 'Server Administration',
      description: 'Our expert team ensures optimal server performance through proactive maintenance, continuous monitoring, and comprehensive system analysis, keeping your infrastructure running smoothly.',
      icon: Server
    },
    {
      title: 'Enterprise System Integration',
      description: 'Seamlessly connect your disparate systems and applications to create a unified ecosystem that improves data flow and business intelligence.',
      icon: Layers
    },
    {
      title: 'Cloud Solutions',
      description: 'Accelerate your digital transformation with our cloud migration and implementation services that provide scalability, security, and cost-efficiency.',
      icon: Cloud
    },
    {
      title: 'IT Support & Consulting',
      description: 'Access our dedicated team of IT specialists for comprehensive infrastructure support and free consultations on industry best practices and technology solutions.',
      icon: HeadsetIcon
    },
    {
      title: 'Legacy System Modernization',
      description: 'Revitalize outdated systems with modern technologies and architectures to enhance performance, security, and user experience.',
      icon: Zap
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What We Do</h2>
          <div className="w-24 h-1 bg-blue-700 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We deliver comprehensive enterprise software solutions and IT services to help businesses 
            optimize operations, improve efficiency, and drive digital transformation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="transform hover:-translate-y-1 transition-transform duration-300"
            >
              <ServiceCard
                title={service.title}
                description={service.description}
                icon={service.icon}
              />
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 max-w-2xl mx-auto">
            With over a decade of experience in enterprise IT solutions, we understand the unique challenges businesses face. Our comprehensive service portfolio is designed to support your organization's growth and digital transformation journey.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;