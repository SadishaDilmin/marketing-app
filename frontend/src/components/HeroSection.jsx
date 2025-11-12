import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Star } from 'lucide-react';

const HeroSection = () => {
  const clients = [
    { name: 'Notion', icon: '📝' },
    { name: 'HubSpot', icon: '🎯' },
    { name: 'Canva', icon: '🎨' },
    { name: 'Shopify', icon: '🛍️' },
    { name: 'Buffer', icon: '📊' },
    { name: 'Mailchimp', icon: '📧' },
    { name: 'Slack', icon: '💬' },
    { name: 'Webflow', icon: '🌐' },
  ];

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 overflow-hidden bg-white">
      {/* Background gradient circles */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-orange opacity-10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-orange opacity-10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              We boost growth for your{' '}
              <span className="text-gradient-orange">startup business</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              Our goal is top at the heart of creativity services industry as a digital creator. 
              In has a after comment
            </p>

            <motion.button
              className="bg-gradient-orange text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-2xl transition-all duration-300 flex items-center gap-3 group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Browse Services
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>

          {/* Right Side - Image with Floating Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Main Image */}
              <div className="w-full h-full rounded-full overflow-hidden border-8 border-white shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&h=500&fit=crop"
                  alt="Professional"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Card - Top Right */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-2xl p-6 max-w-[240px]"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-orange p-3 rounded-lg">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">100% Business Growth</h3>
                    <div className="flex items-center gap-1 mt-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#ff6b00] text-[#ff6b00]" />
                      ))}
                      <span className="text-sm text-gray-600 ml-1">4.9</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">(1520 Reviews)</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Card - Bottom Left */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-2xl p-6 max-w-[260px]"
              >
                <h3 className="font-bold text-gray-900 text-xl mb-2">1,000,000 Happy Clients</h3>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#ff6b00] text-[#ff6b00]" />
                  ))}
                  <span className="text-sm text-gray-600 ml-1">4.9</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">(15k Reviews)</p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Client Logos Marquee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-20"
        >
          <p className="text-center text-gray-600 mb-8 font-medium">Trusted by leading companies</p>
          <div className="relative overflow-hidden">
            <div className="flex animate-marquee">
              {[...clients, ...clients].map((client, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 mx-8 min-w-max"
                >
                  <div className="w-12 h-12 bg-gradient-orange rounded-lg flex items-center justify-center text-2xl">
                    {client.icon}
                  </div>
                  <span className="font-semibold text-gray-900 text-lg">{client.name}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
