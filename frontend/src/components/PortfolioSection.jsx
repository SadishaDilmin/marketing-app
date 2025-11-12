import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Play, TrendingUp, BarChart, Users, ArrowRight } from 'lucide-react';

const PortfolioSection = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const reels = [
    {
      title: 'Brand Identity Reel',
      category: 'Branding',
      views: '250K',
      image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400&h=700&fit=crop',
    },
    {
      title: 'Corporate Campaign',
      category: 'Corporate',
      views: '180K',
      image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=700&fit=crop',
    },
    {
      title: 'Viral Product Launch',
      category: 'Social Media',
      views: '420K',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=700&fit=crop',
    },
    {
      title: 'E-commerce Showcase',
      category: 'E-commerce',
      views: '310K',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=400&h=700&fit=crop',
    },
    {
      title: 'Lifestyle Content',
      category: 'Lifestyle',
      views: '275K',
      image: 'https://images.unsplash.com/photo-1487611459768-bd414656ea10?w=400&h=700&fit=crop',
    },
    {
      title: 'Tech Innovation',
      category: 'Tech',
      views: '195K',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=700&fit=crop',
    },
  ];

  const stats = [
    { label: 'Total Views', value: '2M+', icon: Eye },
    { label: 'Avg. Engagement', value: '15.8%', icon: TrendingUp },
    { label: 'Reels Created', value: '500+', icon: BarChart },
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
    <section id="portfolio" className="py-20 bg-gray-50">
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
            OUR WORK
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Featured Social Media Reels
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore our viral social media campaigns that have generated millions of views 
            and engagement across platforms.
          </p>
        </motion.div>

        {/* Reels Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12"
        >
          {reels.map((reel, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              onHoverStart={() => setHoveredCard(index)}
              onHoverEnd={() => setHoveredCard(null)}
              className="relative aspect-[9/16] rounded-2xl overflow-hidden shadow-lg group cursor-pointer"
            >
              <img
                src={reel.image}
                alt={reel.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              
              {/* Category Badge */}
              <div className="absolute top-4 left-4 bg-gradient-orange text-white px-3 py-1 rounded-full text-xs font-semibold">
                {reel.category}
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-bold text-lg mb-2">{reel.title}</h3>
                  <div className="flex items-center gap-2 text-white/90">
                    <Eye className="w-4 h-4" />
                    <span className="text-sm font-medium">{reel.views} views</span>
                  </div>
                </div>
              </div>

              {/* Play Button on Hover */}
              {hoveredCard === index && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="w-16 h-16 bg-gradient-orange rounded-full flex items-center justify-center shadow-2xl">
                    <Play className="w-8 h-8 text-white ml-1" />
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-orange rounded-3xl p-8 md:p-12 text-white"
        >
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Go Viral?
              </h3>
              <p className="text-white/90 mb-6 leading-relaxed">
                Our social media reels consistently achieve high engagement rates and help 
                businesses reach millions of potential customers. Let's create content that 
                makes your brand stand out.
              </p>
              <motion.button
                className="bg-white text-[#ff6b00] px-8 py-4 rounded-lg font-semibold hover:shadow-xl transition-all duration-300 inline-flex items-center gap-3 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Your Campaign
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 mb-3">
                    <stat.icon className="w-8 h-8 text-white mx-auto" />
                  </div>
                  <div className="text-2xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-white/80">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSection;
