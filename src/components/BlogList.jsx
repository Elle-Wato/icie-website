import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaTag, FaArrowRight } from 'react-icons/fa';

const BlogList = ({ posts }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.5 }}
    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
  >
    {posts.length > 0 ? (
      posts.map((post, index) => (
        <motion.div
          key={post.id}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
          className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden border border-icie-neutral"
        >
          <img
            src={post.image}
            alt={`Image related to ${post.title} - ${post.category} initiative`}
            className="w-full h-48 object-cover"
            loading="lazy" // Improves performance by lazy-loading images
          />
          <div className="p-6">
            <div className="flex items-center text-sm text-gray-500 mb-4">
              <FaCalendarAlt className="mr-2" /> {new Date(post.date).toLocaleDateString()}
              <FaTag className="ml-4 mr-2" /> {post.category}
            </div>
            <h2 className="text-2xl font-semibold mb-4 text-icie-dark hover:text-icie-blue transition">{post.title}</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">{post.content.substring(0, 120)}...</p>
            <button className="flex items-center text-icie-blue font-medium hover:text-icie-green transition">
              Read More <FaArrowRight className="ml-2" />
            </button>
          </div>
        </motion.div>
      ))
    ) : (
      <p className="col-span-full text-center text-gray-500 text-lg">No posts found. Try adjusting your search or filter.</p>
    )}
  </motion.div>
);

export default BlogList;