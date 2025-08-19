'use client';
import React from 'react';
import { motion } from '@/lib/client-motion';
import dynamic from 'next/dynamic';

const HeroCanvas = dynamic(() => import('./HeroCanvas'), { ssr: false });

const Hero = () => {
  return (
    <section className="relative w-full h-screen mx-auto bg-gray-900">
      <HeroCanvas />
      <div className="relative z-10 flex items-center justify-center h-full">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-center text-white px-4"
        >
          <h1 className="text-4xl md:text-5xl font-bold">Company Name</h1>
          <p className="mt-4 text-lg md:text-xl">Your catchy slogan goes here.</p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="mt-8 px-8 py-3 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-colors"
          >
            Get Started
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
