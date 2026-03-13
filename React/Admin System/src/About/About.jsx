import React from 'react';
import { useNavigate } from 'react-router-dom';
import './About.css';

const AboutPage = () => {
  const navigate = useNavigate();

  return (
    <div className="about-page">
      {/* Background decorations */}
      <div className="about-bg-decorations">
        <div className="about-blob about-blob-1"></div>
        <div className="about-blob about-blob-2"></div>
        <div className="about-blob about-blob-3"></div>
      </div>

      <div className="about-content-wrapper">
        
        {/* Hero Section */}
        <div className="about-hero">
          <div className="about-hero-icon">👋</div>
          <h1 className="about-hero-title">
            Hello!
          </h1>
          <p className="about-hero-subtitle">Welcome to VacationHub</p>
        </div>

        {/* Main Content Card */}
        <div className="about-card">
          <div className="about-intro">
            <div className="about-avatar">
              <span className="avatar-icon">✈️</span>
            </div>
            <h2 className="about-name">My name is Or Bitton</h2>
          </div>

          <div className="about-content">
            <div className="about-section">
              <div className="section-icon">🌍</div>
              <p className="section-text">
                I made this site for vacation lovers who can recommend good trips and share some experiences with others.
              </p>
            </div>

            <div className="about-section">
              <div className="section-icon">🗺️</div>
              <p className="section-text">
                I hope it will help in the near future for novice travelers to gain more info about good places and explore new regions.
              </p>
            </div>
          </div>

          {/* Mission Statement */}
          <div className="about-mission">
            <h3 className="mission-title">Our Mission</h3>
            <p className="mission-text">
              To connect travelers worldwide and build a community where vacation experiences inspire and guide others on their journey to discover the world.
            </p>
          </div>

          {/* Call to Action */}
          <div className="about-cta">
            <button 
              onClick={() => navigate('/')}
              className="about-btn about-btn-primary"
            >
              Explore Vacations
            </button>
            <button 
              onClick={() => navigate('/login')}
              className="about-btn about-btn-secondary"
            >
              Join the Community
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="about-features">
          <div className="about-feature-card">
            <div className="feature-card-icon">📸</div>
            <h3 className="feature-card-title">Share Experiences</h3>
            <p className="feature-card-text">Share your vacation stories and inspire others</p>
          </div>

          <div className="about-feature-card">
            <div className="feature-card-icon">💡</div>
            <h3 className="feature-card-title">Get Recommendations</h3>
            <p className="feature-card-text">Discover hidden gems from fellow travelers</p>
          </div>

          <div className="about-feature-card">
            <div className="feature-card-icon">🌟</div>
            <h3 className="feature-card-title">Explore New Places</h3>
            <p className="feature-card-text">Find your next adventure destination</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AboutPage;