// BlogList.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendar, FaTag, FaArrowRight } from 'react-icons/fa';

const BlogList = ({ posts }) => {
  if (posts.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-500 text-lg">No articles found. Try adjusting your search or filters.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
      {posts.map((post, index) => (
        <motion.article
          key={post.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
          className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group"
        >
          {/* Image Container - FIXED for mobile */}
          <div className="relative h-48 md:h-56 overflow-hidden bg-gray-200">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
            />
            {/* Category Badge */}
            <div className="absolute top-3 left-3">
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-icie-blue shadow-md">
                <FaTag className="text-xs" />
                {post.category}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-4 md:p-6">
            {/* Date */}
            <div className="flex items-center gap-2 text-gray-500 text-xs md:text-sm mb-3">
              <FaCalendar className="text-xs" />
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </time>
            </div>

            {/* Title */}
            <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-icie-blue transition-colors">
              {post.title}
            </h3>

            {/* Excerpt */}
            <p className="text-sm md:text-base text-gray-600 mb-4 line-clamp-3">
              {post.content}
            </p>

            {/* Read More Link */}
            <a
              href={`/blog/${post.id}`}
              className="inline-flex items-center gap-2 text-icie-blue font-semibold text-sm hover:gap-3 transition-all group"
            >
              Read More
              <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.article>
      ))}
    </div>
  );
};

export default BlogList;