'use client';
import React from 'react';
import { motion, Variants } from '@/lib/client-motion';

const testimonials = [
  {
    quote: "This company is amazing! They delivered a high-quality product on time and on budget. I would highly recommend them to anyone.",
    author: "Jane Doe",
    company: "Acme Inc."
  },
  {
    quote: "I'm so happy with the website they built for me. It's beautiful, functional, and easy to use. I've already seen an increase in traffic and sales.",
    author: "John Smith",
    company: "Smith & Co."
  },
  {
    quote: "The team was a pleasure to work with. They were responsive, professional, and always willing to go the extra mile. I couldn't be happier with the results.",
    author: "Peter Jones",
    company: "Jones Enterprises"
  },
];

const cardVariants: Variants = {
  offscreen: {
    y: 50,
    opacity: 0,
  },
  onscreen: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      bounce: 0.4,
      duration: 0.8
    }
  }
};

const Testimonials = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="py-20 bg-gray-50"
    >
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">What Our Clients Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-white p-8 rounded-lg shadow-md transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2"
              variants={cardVariants}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.5 }}
            >
              <p className="text-gray-600 mb-4 italic">&ldquo;{testimonial.quote}&rdquo;</p>
              <p className="text-gray-800 font-bold text-right">- {testimonial.author}</p>
              <p className="text-gray-500 text-right">{testimonial.company}</p>
            </motion.div>
          ))}
        </div>
        {/* TODO: Implement a carousel/slider for testimonials */}
      </div>
    </motion.section>
  );
};

export default Testimonials;
