'use client';
import React from 'react';
import { motion } from '@/lib/client-motion';

const Contact = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="py-20 bg-white"
    >
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Contact Us</h2>
        <div className="flex flex-wrap -mx-4">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full lg:w-1/2 px-4 mb-12 lg:mb-0"
          >
            <div className="bg-gray-50 rounded-lg shadow-md p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Get in Touch</h3>
              <form action="mailto:contact@yourcompany.com" method="post" encType="text/plain">
                <div className="mb-4">
                  <label htmlFor="name" className="block text-gray-700 font-bold mb-2">Name</label>
                  <input type="text" id="name" name="name" className="w-full px-3 py-2 border rounded-lg text-gray-700 bg-white focus:outline-none focus:border-blue-500" />
                </div>
                <div className="mb-4">
                  <label htmlFor="email" className="block text-gray-700 font-bold mb-2">Email</label>
                  <input type="email" id="email" name="email" className="w-full px-3 py-2 border rounded-lg text-gray-700 bg-white focus:outline-none focus:border-blue-500" />
                </div>
                <div className="mb-4">
                  <label htmlFor="message" className="block text-gray-700 font-bold mb-2">Message</label>
                  <textarea id="message" name="message" rows={4} className="w-full px-3 py-2 border rounded-lg text-gray-700 bg-white focus:outline-none focus:border-blue-500"></textarea>
                </div>
                <div className="text-center">
                  <button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-full hover:bg-blue-700 transition-colors">
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full lg:w-1/2 px-4"
          >
            <div className="bg-gray-50 rounded-lg shadow-md p-8 h-full">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Contact Information</h3>
              <p className="text-gray-600 mb-4">
                <strong>Address:</strong> 123 Main St, Anytown, USA 12345
              </p>
              <p className="text-gray-600 mb-4">
                <strong>Phone:</strong> (123) 456-7890
              </p>
              <p className="text-gray-600 mb-8">
                <strong>Email:</strong> contact@yourcompany.com
              </p>
              <div className="bg-gray-300 h-64 rounded-lg flex items-center justify-center">
                <span className="text-gray-500">Map Placeholder</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
