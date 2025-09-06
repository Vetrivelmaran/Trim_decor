import React from 'react';
import { Heart, Gift, Cake, Sparkles, Crown, Camera } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Heart,
      title: 'Wedding Decorations',
      description: 'Create the perfect romantic atmosphere for your special day with elegant floral arrangements and stunning backdrops.',
      color: 'from-purple-600 to-pink-500'
    },
    {
      icon: Gift,
      title: 'Birthday Parties',
      description: 'Make every birthday unforgettable with themed decorations, balloon arrangements, and personalized touches.',
      color: 'from-pink-500 to-orange-500'
    },
    {
      icon: Crown,
      title: 'Corporate Events',
      description: 'Professional and sophisticated decorations that reflect your brand and impress your clients and partners.',
      color: 'from-orange-500 to-yellow-500'
    },
    {
      icon: Cake,
      title: 'Anniversary Celebrations',
      description: 'Honor your milestones with beautiful decorations that celebrate your journey and achievements.',
      color: 'from-purple-600 to-pink-500'
    },
    {
      icon: Sparkles,
      title: 'Baby Showers',
      description: 'Sweet and charming decorations to welcome the newest family member with joy and celebration.',
      color: 'from-pink-500 to-orange-500'
    },
    {
      icon: Camera,
      title: 'Photo Backdrops',
      description: 'Instagram-worthy backdrops and photo booth setups that create lasting memories for your guests.',
      color: 'from-orange-500 to-yellow-500'
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            Our <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From intimate gatherings to grand celebrations, we offer comprehensive decoration services tailored to your unique vision and style.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-purple-600 transition-colors">
                {service.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>

              <div className="mt-6">
                <button className="text-purple-600 font-semibold hover:text-pink-500 transition-colors flex items-center group">
                  Learn More
                  <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;