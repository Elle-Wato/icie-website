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
      image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=300&q=80' // Real image of a water well in a rural African community
    },
    { 
      id: 2, 
      title: 'Health Awareness Workshop Success', 
      content: 'How our preventive care programs are making a difference. Attendees learned about nutrition, vaccinations, and mental health support.', 
      category: 'Health', 
      date: '2023-09-15', 
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=300&q=80' // Real image of a health workshop in a community setting
    },
    { 
      id: 3, 
      title: 'Youth Mentorship Program Launch', 
      content: 'Supporting education and skills development for the next generation. This program pairs youth with mentors for career guidance and life skills.', 
      category: 'Education', 
      date: '2023-08-20', 
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=300&q=80' // Real image of youth in an educational setting
    },
    { 
      id: 4, 
      title: 'Social Welfare Support for Vulnerable Families', 
      content: 'Empowering households through community aid and protection initiatives. We provided emergency relief and long-term support to 200 families.', 
      category: 'Social Welfare', 
      date: '2023-07-10', 
      image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=300&q=80' // Real image of community support and aid distribution
    },
  ];

  const categories = ['All', 'WASH', 'Health', 'Education', 'Social Welfare'];

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase()) || post.category.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-icie-neutral">
      {/* Blog Header */}
      <motion.section
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-r from-icie-green via-icie-blue to-icie-light-green text-white py-16 text-center"
      >
        <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">IRST Blog</h1>
        <p className="text-xl max-w-2xl mx-auto leading-relaxed">
          Stay updated on our initiatives in WASH, Health, Education, and Social Welfare. Discover stories of community impact and resilience.
        </p>
      </motion.section>

      {/* Search and Filters */}
      <div className="max-w-6xl mx-auto p-8">
        <div className="flex flex-col md:flex-row items-center justify-between mb-8">
          <div className="relative w-full md:w-1/2 mb-4 md:mb-0">
            <FaSearch className="absolute left-3 top-3 text-icie-dark" />
            <input
              type="text"
              placeholder="Search by title or category (e.g., WASH, Health)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-icie-neutral rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-icie-blue bg-white"
            />
          </div>
          <div className="flex items-center space-x-2">
            <FaFilter className="text-icie-dark" />
            <div className="flex space-x-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full font-medium transition ${
                    selectedCategory === cat
                      ? 'bg-icie-blue text-white'
                      : 'bg-white text-icie-dark hover:bg-icie-light-green'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Blog Posts */}
        <BlogList posts={filteredPosts} />
      </div>
    </main>
  );
};

export default Blog;