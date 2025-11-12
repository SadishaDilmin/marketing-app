import React from 'react';
import { motion } from 'framer-motion';
import { Check, Users, Target, Award, Briefcase, ArrowRight } from 'lucide-react';

const AboutSection = () => {
  const stats = [
    { number: '500+', label: 'Happy Clients', icon: Users },
    { number: '200m+', label: 'Users Reached', icon: Target },
    { number: '250+', label: 'Team Members', icon: Award },
    { number: '3,000+', label: 'Projects Completed', icon: Briefcase },
  ];

  const features = [
    'Professional video production team',
    'Strategic content planning',
    'Data-driven marketing approach',
    'Dedicated account management',
    'Fast turnaround times',
    'Transparent pricing & reporting',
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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="about" className="py-20 bg-gray-50">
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
            ABOUT US
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Why Choose TrendLoop Media
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            As a leading Canadian social media marketing agency, we specialize in creating 
            compelling content that drives engagement and delivers measurable results for 
            businesses across North America.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="bg-gradient-orange w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</h3>
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Features List */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Expertise</h3>
            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-4 bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-orange rounded-full flex items-center justify-center">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-orange rounded-3xl p-8 md:p-12 text-white shadow-2xl"
          >
            <h3 className="text-3xl font-bold mb-4">
              Ready to Transform Your Brand?
            </h3>
            <p className="text-white/90 mb-8 leading-relaxed">
              Join hundreds of successful businesses that have elevated their social media 
              presence with our expert team. Let's create something amazing together.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 flex-shrink-0" />
                <span>Free initial consultation</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 flex-shrink-0" />
                <span>Custom strategy development</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 flex-shrink-0" />
                <span>No long-term contracts required</span>
              </li>
            </ul>
            <motion.button
              className="bg-white text-[#ff6b00] px-8 py-4 rounded-lg font-semibold hover:shadow-xl transition-all duration-300 flex items-center gap-3 group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started Today
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
