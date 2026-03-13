import React, { useState, useEffect } from 'react';
import { Form, useNavigate } from 'react-router-dom';
import './Home.css'



const HomePage = () => {
  const navigate = useNavigate();
 
 
  return (
     <div className="home-page">
      {/* Animated background decorations */}
    <div className="bg-decorations">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
    </div>
      
     <div className="home-content-wrapper">



      {/* Hero Section */}
        <div className="hero-section">
            <div className="hero-container">
          {/* Main Hero */}
          <div className="hero-content">
            <div className="inline-block mb-6">
              <span className="hero-badge">
                🌟 Your Dream Vacation Awaits
              </span>
            </div>
            <h1 className="hero-title">
              Discover Amazing
              <br></br>
              <span className="hero-title-grid">
                Vacation Destinations
              </span>
            </h1>
        
            <p className="hero-description">
              Explore the world's most beautiful destinations. Create unforgettable memories with our curated vacation experiences.
            </p>
            
            <div className="hero-buttons">
              <button
                onClick={() => navigate('/login')}
                className="btn-primary"
              >
                <span className="flex items-center justify-center gap-2">
                  Start Exploring
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </button>
              <button
                onClick={() => navigate('/about')}
                className="btn-secondary"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
    </div>

  
      {/* Features Section */}
        <div className="features-section">
        <div className="features-container">
          <h2 className="features-title">
            Why Choose VacationHub?
          </h2>
          <p className="features-subtitle">
            Your perfect vacation is just a click away
          </p>

          <div className="features-grid">
            {[
              { icon: '🌍', title: 'Global Reach', desc: '150+ destinations worldwide' },
              { icon: '💎', title: 'Premium Quality', desc: 'Hand-picked experiences' },
              { icon: '🎯', title: 'Best Prices', desc: 'Guaranteed lowest rates' },
              { icon: '⭐', title: 'Top Rated', desc: '4.9/5 customer satisfaction' }
            ].map((feature, index) => (
              <div key={index} className="features-item">
                <div className="features-icon">
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p >{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
          <div className="cta-section">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready for Your Next Adventure? ✈️
          </h2>
          <p className="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto">
            Join thousands of travelers who have discovered their perfect vacation with us.
          </p>
          <button
            onClick={() => navigate('/login')}
            className="group px-10 py-4 bg-white text-indigo-600 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all duration-300 shadow-2xl transform hover:-translate-y-1"
          >
            <span className="flex items-center justify-center gap-2">
              Explore All Vacations
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </span>
          </button>
        </div>
      </div>

      {/* Footer */}
        <footer className="footer">
        <div className="footer-container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-3xl">✈️</span>
                <span className="text-xl font-bold">VacationHub</span>
              </div>
              <p className="text-gray-400">
                Your trusted partner for unforgettable vacation experiences.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Vacations</a></li>
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Connect</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-indigo-600 transition-colors">
                  📘
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-pink-600 transition-colors">
                  📸
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                  🐦
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2026 VacationHub. All rights reserved. Made with ❤️</p>
          </div>
        </div>
      </footer>

 
    </div>
  );
};

export default HomePage;