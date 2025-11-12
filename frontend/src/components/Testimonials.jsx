import React from 'react';
import { testimonials } from '../data/mock';

const Testimonials = () => {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-[#A8BFE8] via-[#BFD4F8] to-[#D4E4FC] relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#8FAED8]/20 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 transform"
              style={{
                transform: `rotate(${index % 2 === 0 ? '-1deg' : '1deg'})`,
              }}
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

        {/* CTA Section */}
        <div className="text-center space-y-6 max-w-4xl mx-auto">
          <h2 className="text-5xl lg:text-6xl font-bold leading-tight">
            <span className="text-[#1E3A5F]">Everything you need to start sending </span>
            <span className="text-[#7B9FE8]">drip campaigns</span>
          </h2>
          <p className="text-xl text-[#2A4A6F] max-w-3xl mx-auto">
            Mailcoach is a fully featured email marketing platform built for growing creators, developers, and businesses.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
