import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Box, BarChart2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import PixelSnow from './PixelSnow';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-background">
        <PixelSnow 
          color="#00f2fe"
          flakeSize={0.015}
          minFlakeSize={1.5}
          pixelResolution={150}
          speed={0.8}
          density={0.2}
          direction={160}
          brightness={1.2}
        />
        <div className="hero-overlay"></div>
      </div>

      <div className="container hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-text"
        >
          <div className="badge glass-panel">
            <span className="pulse"></span>
            NER Region Innovation
          </div>
          
          <h1 className="hero-title">
            Smart Logistics for<br />
            <span className="gradient-text">Agricultural Produce</span>
          </h1>
          
          <p className="hero-subtitle">
            Bridging the Last Mile Gap for Farmers using Smart, Low-Cost Transportation from Remote Farms to Nearest Motorable Roads.
          </p>
          
          <div className="hero-actions">
            <Link to="/dashboard" className="btn btn-primary">
              Launch Live Demo <BarChart2 size={20} style={{ marginLeft: '8px', verticalAlign: 'middle' }} />
            </Link>
            <a href="#solution" className="btn btn-outline">
              Explore Solution <ArrowRight size={20} style={{ marginLeft: '8px', verticalAlign: 'middle' }} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hero-visual"
        >
          <div className="glass-panel visual-card animate-float">
            <div className="status-header">
              <div className="status-dot green"></div>
              <span>System Live: Connected</span>
            </div>
            <div className="data-row">
              <span>Active Units:</span>
              <span className="data-value">124</span>
            </div>
            <div className="data-row">
              <span>Cost Reduction:</span>
              <span className="data-value gradient-text">65%</span>
            </div>
            <div className="data-row">
              <span>Transit Time:</span>
              <span className="data-value">-40%</span>
            </div>
            
            <div className="abstract-map">
              <div className="node n1"></div>
              <div className="line l1"></div>
              <div className="node n2"></div>
              <div className="line l2"></div>
              <div className="node n3 highlight"></div>
            </div>
          </div>
        </motion.div>
      </div>
      
      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
