import React from 'react';
import { ArrowRight } from 'lucide-react';
import { heroTestimonials } from '../data/mock';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 px-6 bg-gradient-to-br from-[#A8BFE8] via-[#BFD4F8] to-[#D4E4FC] overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#8FAED8]/20 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Main Headline */}
          <div className="space-y-8">
            <h1 className="text-6xl lg:text-7xl font-bold text-[#1E3A5F] leading-tight">
              Startups<br />build on<br />Mailcoach
            </h1>
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button className="bg-[#1E3A5F] text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#2A4A6F] transition-all hover:shadow-xl hover:scale-105 flex items-center space-x-2 group">
                <span>Start 14-day free trial</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <span className="text-[#4A6FA5] font-medium">No credit card required</span>
            </div>
          </div>

          {/* Right Column - Description */}
          <div className="space-y-8">
            <p className="text-2xl lg:text-3xl text-[#2A4A6F] font-semibold leading-relaxed">
              Powerful email marketing tools to effortlessly grow, connect and convert
            </p>
          </div>
        </div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-2 gap-6 mt-16">
          {heroTestimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 transform rotate-[-1deg] hover:rotate-0"
            >
              <p className="text-[#1E3A5F] text-lg mb-4 leading-relaxed">
                {testimonial.quote.split('**').map((part, i) => 
                  i % 2 === 1 ? <strong key={i}>{part}</strong> : part
                )}
              </p>
              <div className="flex items-center space-x-3">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.author}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="font-semibold text-[#1E3A5F]">{testimonial.author}</p>
                  <p className="text-sm text-[#6B8AB8]">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
