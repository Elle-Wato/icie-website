import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import Objectives from '../components/Objectives';

const Home = () => (
  <main className="max-w-6xl mx-auto p-8">
    <Hero />
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="mt-8"
    >
      <h2 className="text-3xl font-semibold mb-4 text-primary">Our Mission</h2>
      <p className="text-gray-700 mb-6">
        To enhance community wellbeing by improving WASH services, promoting health awareness, supporting education opportunities, and strengthening social welfare for vulnerable groups through inclusive, sustainable, and community-driven initiatives.
      </p>
      <Objectives />
    </motion.section>
  </main>
);

export default Home;