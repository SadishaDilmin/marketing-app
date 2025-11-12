import React from 'react';
import { motion } from 'framer-motion';
import { Video, Target, Play, Film, BarChart, Users, ArrowRight } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      icon: Video,
      title: 'Social Media Reels',
      description: 'Create engaging short-form videos optimized for Instagram, TikTok, and YouTube Shorts that capture attention and drive engagement.',
    },
    {
      icon: Target,
      title: 'Content Strategy',
      description: 'Develop comprehensive content strategies aligned with your brand goals and target audience for maximum impact.',
    },
    {
      icon: Play,
      title: 'Brand Videos',
      description: 'Professional brand storytelling through high-quality video content that resonates with your audience.',
    },
    {
      icon: Film,
      title: 'Video Editing',
      description: 'Expert post-production services to transform raw footage into polished, professional content that stands out.',
    },
    {
      icon: BarChart,
      title: 'Analytics & Reporting',
      description: 'Data-driven insights and detailed reporting to track performance and optimize your social media strategy.',
    },
    {
      icon: Users,
      title: 'Influencer Collabs',
      description: 'Connect with the right influencers to amplify your brand message and reach new audiences authentically.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="bg-gradient-orange text-white px-4 py-2 rounded-full text-sm font-semibold inline-block mb-4">
            OUR SERVICES
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            What We Offer
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From concept to creation, we provide end-to-end social media marketing solutions 
            tailored to help your brand thrive in the digital landscape.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group"
            >
              <div className="bg-gradient-orange w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Custom Package CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 md:p-12 text-center border-2 border-gray-200"
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Need a <span className="text-gradient-orange">Custom Package?</span>
          </h3>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Every business is unique. Let's discuss your specific needs and create a 
            tailored solution that fits your goals and budget.
          </p>
          <motion.button
            className="bg-gradient-orange text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-2xl transition-all duration-300 inline-flex items-center gap-3 group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Us
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
