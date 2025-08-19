'use client';
import React from 'react';
import { motion } from '@/lib/client-motion';

const About = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="py-20 bg-white"
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap items-center">
          <div className="w-full md:w-1/2 px-4 mb-8 md:mb-0">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">About Us</h2>
            <p className="text-gray-600 mb-4">
              We are a team of passionate developers and designers who love to build beautiful and functional websites. Our mission is to help businesses succeed online by providing them with high-quality digital solutions.
            </p>
            <p className="text-gray-600">
              We believe in the power of technology to transform businesses and we are committed to helping our clients achieve their goals.
            </p>
          </div>
          <div className="w-full md:w-1/2 px-4">
            <div className="bg-gray-300 h-64 rounded-lg flex items-center justify-center">
              <span className="text-gray-500">Image Placeholder</span>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
