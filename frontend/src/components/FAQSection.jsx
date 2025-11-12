import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';

const FAQSection = () => {
  const faqs = [
    {
      question: 'How big is your marketing team?',
      answer: 'Our team consists of over 250 experienced professionals, including content creators, strategists, video editors, graphic designers, and social media specialists. Each team member brings unique expertise to ensure your campaigns receive the attention and quality they deserve.',
    },
    {
      question: "What's your typical cost for a campaign?",
      answer: 'Our pricing varies based on campaign scope, duration, and deliverables. Typical packages range from $2,500 for basic social media content to $25,000+ for comprehensive multi-platform campaigns. We offer flexible payment plans and custom packages tailored to your budget and goals.',
    },
    {
      question: 'What certifications does Marketing have?',
      answer: 'TrendLoop Media is a certified Facebook Marketing Partner, Google Partner, and HubSpot Agency Partner. Our team holds certifications in digital marketing, content creation, analytics, and social media strategy from leading industry organizations.',
    },
    {
      question: 'Can I get a quote for a custom package?',
      answer: 'Absolutely! We specialize in creating custom packages tailored to your specific needs. Simply reach out through our contact form or schedule a free consultation call, and we\'ll work with you to design a solution that fits your goals and budget perfectly.',
    },
    {
      question: 'What is the typical timeline?',
      answer: 'Timeline varies by project complexity. Simple social media content can be delivered in 5-7 business days, while comprehensive campaigns typically take 2-4 weeks from strategy to launch. Rush services are available for urgent projects with expedited turnaround times.',
    },
    {
      question: 'Do you guarantee marketing results?',
      answer: 'While we cannot guarantee specific results due to the nature of social media algorithms, we do guarantee our best effort, strategic approach, and transparency. We provide detailed analytics and reporting, and our track record shows an average engagement increase of 300% for our clients within the first 90 days.',
    },
  ];

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="bg-gradient-orange text-white px-4 py-2 rounded-full text-sm font-semibold inline-block mb-4">
            FAQs
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Got questions? We've got answers. Browse through our most common inquiries 
            or reach out to our team for personalized assistance.
          </p>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white border border-gray-200 rounded-xl px-6 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-[#ff6b00] transition-colors py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 text-center bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 border-2 border-gray-200"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            Still have questions?
          </h3>
          <p className="text-gray-600 mb-6">
            Our team is here to help. Get in touch and we'll respond within 24 hours.
          </p>
          <motion.button
            className="bg-gradient-orange text-white px-8 py-4 rounded-lg font-semibold hover:shadow-xl transition-all duration-300 inline-flex items-center gap-3 group"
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

export default FAQSection;
