import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import VariableProximity from './VariableProximity';
import './InteractiveDemo.css';

const InteractiveDemo = () => {
  const containerRef = React.useRef(null);

  return (
    <div className="demo-page">
      <nav className="demo-nav">
        <Link to="/" className="btn btn-outline">&larr; Back to Portfolio</Link>
        <h2 className="text-2xl font-bold">Interactive Demos</h2>
      </nav>
      
      <div className="demo-container">
        <div className="demo-section glass-panel">
          <h3>1. Variable Proximity Typography</h3>
          <p className="text-gray-400 mb-6">Hover over the text to see the fluid font weight adjustment based on cursor proximity. We use this to emphasize critical data points when operators investigate the dashboard.</p>
          
          <div 
            ref={containerRef}
            className="proximity-box"
          >
            <VariableProximity
              label={'Smart Logistics Tracking Data'}
              className={'variable-proximity-demo'}
              fromFontVariationSettings="'wght' 300, 'opsz' 9"
              toFontVariationSettings="'wght' 900, 'opsz' 40"
              containerRef={containerRef}
              radius={120}
              falloff='gaussian'
            />
          </div>
        </div>
        
        <div className="demo-section glass-panel">
          <h3>2. Pixel Snow Particle System</h3>
          <p className="text-gray-400 mb-6">Used in the Hero section. Simulates data flow and network connectivity in a tech-inspired environment.</p>
          <div className="demo-placeholder">
            <p>View this animation on the <Link to="/" className="text-primary hover:underline">Home Page</Link> background.</p>
          </div>
        </div>

        <div className="demo-section glass-panel">
          <h3>3. Fluid Splash Cursor</h3>
          <p className="text-gray-400 mb-6">Currently active globally across the application. Move your mouse around this page to interact with the fluid simulation.</p>
          <div className="demo-placeholder">
            <p>Move your cursor to see the fluid dynamics!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveDemo;
