import React from 'react';
import { Award, Users, Clock, Target } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    {
      icon: Clock,
      value: '14+',
      label: 'Years of Experience',
      description: 'Delivering enterprise solutions since 2009'
    },
    {
      icon: Users,
      value: '200+',
      label: 'Satisfied Clients',
      description: 'Across various industries'
    },
    {
      icon: Award,
      value: '98%',
      label: 'Client Retention',
      description: 'Long-term partnerships'
    },
    {
      icon: Target,
      value: '500+',
      label: 'Projects Delivered',
      description: 'Successfully completed'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About Integer</h2>
          <div className="w-24 h-1 bg-blue-700 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Empowering businesses with innovative enterprise solutions and exceptional IT services
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-bold mb-6 text-gray-900">Our Story</h3>
            <div className="space-y-4 text-gray-600">
              <p>
                Founded in 2009, Integer has grown from a small IT consultancy to a leading provider of enterprise software solutions in the Baltic region. Our journey began with a simple mission: to help businesses leverage technology for growth and efficiency.
              </p>
              <p>
                Over the years, we've built a reputation for delivering high-quality, customized solutions that address complex business challenges. Our team of experienced professionals combines technical expertise with deep industry knowledge to provide innovative solutions that drive real business value.
              </p>
              <p>
                Today, we continue to evolve and adapt to the changing technology landscape, staying at the forefront of innovation while maintaining our commitment to excellence and customer satisfaction.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://www.integer.lv/our_story2.png"
              className="rounded-lg shadow-xl object-cover h-[400px] w-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent rounded-lg"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-lg mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="font-medium text-gray-900 mb-1">{stat.label}</div>
                <div className="text-sm text-gray-600">{stat.description}</div>
              </div>
            );
          })}
        </div>

        <div className="bg-gray-50 rounded-lg p-8 md:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-6 text-gray-900">Our Mission</h3>
            <p className="text-gray-600 mb-8">
              To empower organizations through innovative technology solutions that drive growth, efficiency, and competitive advantage. We strive to be a trusted partner in our clients' digital transformation journey, delivering excellence through customized solutions and exceptional service.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Innovation</h4>
                <p className="text-gray-600 text-sm">
                  Continuously exploring new technologies and approaches to solve complex business challenges
                </p>
              </div>
              <div className="p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Excellence</h4>
                <p className="text-gray-600 text-sm">
                  Maintaining the highest standards in every aspect of our service delivery
                </p>
              </div>
              <div className="p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Partnership</h4>
                <p className="text-gray-600 text-sm">
                  Building long-term relationships based on trust, transparency, and mutual success
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;