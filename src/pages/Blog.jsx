import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaFilter } from 'react-icons/fa';
import BlogList from '../components/BlogList';

const Blog = () => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const posts = [
    { 
      id: 1, 
      title: 'New WASH Initiative in Isiolo', 
      content: 'Exciting updates on community water access projects. Our recent efforts have brought clean water to over 500 households, improving hygiene and reducing waterborne diseases.', 
      category: 'WASH', 
      date: '2023-10-01', 
      image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=300&q=80'
    },
    { 
      id: 2, 
      title: 'Health Awareness Workshop Success', 
      content: 'How our preventive care programs are making a difference. Attendees learned about nutrition, vaccinations, and mental health support.', 
      category: 'Health', 
      date: '2023-09-15', 
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=300&q=80'
    },
    { 
      id: 3, 
      title: 'Youth Mentorship Program Launch', 
      content: 'Supporting education and skills development for the next generation. This program pairs youth with mentors for career guidance and life skills.', 
      category: 'Education', 
      date: '2023-08-20', 
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=300&q=80'
    },
    { 
      id: 4, 
      title: 'Social Welfare Support for Vulnerable Families', 
      content: 'Empowering households through community aid and protection initiatives. We provided emergency relief and long-term support to 200 families.', 
      category: 'Social Welfare', 
      date: '2023-07-10', 
      image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=300&q=80'
    },
  ];

  const categories = ['All', 'WASH', 'Health', 'Education', 'Social Welfare'];

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase()) || post.category.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Compact Blog Header */}
      <motion.section
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative bg-gradient-to-r from-icie-green via-icie-blue to-icie-light-green text-white py-8 md:py-12 overflow-hidden"
      >
        {/* Decorative background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/3 translate-y-1/3"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-3 drop-shadow-lg"
            >
              ICIE Blog
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-base md:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed opacity-95"
            >
              Stories of impact in WASH, Health, Education, and Social Welfare
            </motion.p>
          </div>
        </div>
      </motion.section>

      {/* Search and Filters - More Compact */}
      <div className="container mx-auto px-4 -mt-4 md:-mt-6 relative z-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="bg-white rounded-xl shadow-lg p-4 md:p-6 max-w-6xl mx-auto"
        >
          <div className="flex flex-col lg:flex-row gap-3 md:gap-4 items-stretch lg:items-center">
            {/* Search Bar */}
            <div className="relative flex-1">
              <FaSearch className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xs md:text-sm" />
              <input
                type="text"
                placeholder="Search articles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 md:pl-11 pr-4 py-2 md:py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-icie-blue focus:border-transparent transition-all"
              />
            </div>

            {/* Category Filters */}
            <div className="flex items-center gap-2 flex-wrap">
              <FaFilter className="text-gray-500 text-xs md:text-sm hidden sm:block" />
              <div className="flex gap-2 flex-wrap w-full sm:w-auto">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-xs md:text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                      selectedCategory === cat
                        ? 'bg-icie-blue text-white shadow-md transform scale-105'
                        : 'bg-gray-100 text-gray-700 hover:bg-icie-light-green hover:text-icie-dark'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-3 md:mt-4 pt-3 md:pt-4 border-t border-gray-100">
            <p className="text-xs md:text-sm text-gray-600">
              {filteredPosts.length} {filteredPosts.length === 1 ? 'article' : 'articles'} found
              {selectedCategory !== 'All' && ` in ${selectedCategory}`}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Blog Posts */}
      <div className="container mx-auto px-4 py-8 md:py-12">
        <BlogList posts={filteredPosts} />
      </div>
    </main>
  );
};

export default Blog;