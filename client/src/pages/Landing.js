import React from 'react';
import { Link } from 'react-router-dom';
import { FiBookOpen, FiActivity, FiLayers } from 'react-icons/fi';
import './Landing.css';

export default function Landing() {
  // Ensure the body background is reset or maintained when landing page unmounts
  return (
    <div className="landing-container">
      <div className="landing-background">
        <div className="gradient-sphere sphere-1"></div>
        <div className="gradient-sphere sphere-2"></div>
        <div className="gradient-sphere sphere-3"></div>
      </div>
      
      <div className="landing-content">
        <header className="landing-header">
          <div className="logo fade-in-up" style={{ animationDelay: '0.1s' }}>
            <FiBookOpen size={36} color="var(--primary)" />
            <span>Lumina Library</span>
          </div>
          <Link to="/auth" className="btn landing-btn-outline fade-in-up" style={{ animationDelay: '0.2s', textDecoration: 'none' }}>
            Enter App
          </Link>
        </header>

        <main className="hero-section">
          <div className="hero-text fade-in-up" style={{ animationDelay: '0.3s' }}>
            <span className="badge badge-primary">Next-Gen Management</span>
            <h1>Modernize Your <span className="text-gradient">Library Experience</span></h1>
            <p>
              A seamless, intuitive, and premium platform to track, manage, and explore your book collection. Built with glassmorphism and modern web technologies.
            </p>
            <div className="hero-buttons">
              <Link to="/auth" className="btn btn-primary btn-lg shine-effect" style={{ textDecoration: 'none' }}>
                Get Started
              </Link>
            </div>
          </div>

          <div className="hero-cards-container fade-in-up" style={{ animationDelay: '0.5s' }}>
            <div className="glass-card feature-card card-1">
              <div className="icon-wrapper">
                <FiLayers size={24} />
              </div>
              <h3>Smart Organization</h3>
              <p>Categorize and manage books with ease using our intelligent dashboard system.</p>
            </div>
            
            <div className="glass-card feature-card card-2">
              <div className="icon-wrapper">
                <FiActivity size={24} />
              </div>
              <h3>Real-time Analytics</h3>
              <p>Track borrowing trends, active members, and library statistics instantly.</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
