'use client';
import React from 'react';
import { motion, Variants } from '@/lib/client-motion';

const teamMembers = [
  {
    name: 'John Doe',
    role: 'CEO & Founder',
    social: {
      twitter: '#',
      linkedin: '#',
    },
  },
  {
    name: 'Jane Smith',
    role: 'Lead Designer',
    social: {
      twitter: '#',
      linkedin: '#',
    },
  },
  {
    name: 'Peter Jones',
    role: 'Lead Developer',
    social: {
      twitter: '#',
      linkedin: '#',
    },
  },
  {
    name: 'Susan Williams',
    role: 'Project Manager',
    social: {
      twitter: '#',
      linkedin: '#',
    },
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

const Team = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="py-20 bg-gray-50"
    >
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Our Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-lg shadow-md p-6 text-center group transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2"
              variants={cardVariants}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.5 }}
            >
              <div className="w-32 h-32 rounded-full mx-auto mb-4 bg-gray-300 flex items-center justify-center overflow-hidden">
                <span className="text-gray-500">Photo</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800">{member.name}</h3>
              <p className="text-gray-600 mb-4">{member.role}</p>
              <div className="flex justify-center space-x-4">
                <a href={member.social.twitter} className="text-gray-500 hover:text-blue-500 transition-colors">
                  Twitter
                </a>
                <a href={member.social.linkedin} className="text-gray-500 hover:text-blue-700 transition-colors">
                  LinkedIn
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Team;
