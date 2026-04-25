import React from 'react';
import { motion } from 'framer-motion';
import './HowItWorks.css';

const steps = [
  {
    number: '01',
    icon: '🌾',
    title: 'Farmer Submits Request',
    desc: 'Farmer enters their location, produce type, quantity, and preferred pickup time through the mobile-friendly interface.',
    detail: 'Supports both map-pin drop and manual lat/lng entry for areas with low connectivity.',
    color: '#00f2fe',
  },
  {
    number: '02',
    icon: '🔵',
    title: 'Smart Clustering Engine',
    desc: 'The system scans all pending requests and automatically groups farmers within a 15 km radius sharing similar pickup windows.',
    detail: 'Algorithm: Distance-based grouping → reduces number of trips by up to 60%.',
    color: '#10b981',
  },
  {
    number: '03',
    icon: '🗺️',
    title: 'Route Optimization',
    desc: 'A Nearest-Neighbor algorithm computes the most efficient pickup sequence from clustered farms to the nearest motorable road.',
    detail: 'Dynamically re-routes if a new farmer joins an existing group before dispatch.',
    color: '#f59e0b',
  },
  {
    number: '04',
    icon: '🚛',
    title: 'Transporter Matching',
    desc: 'Available transporters receive the optimized job card. Once accepted, cost is automatically split among grouped farmers.',
    detail: 'Formula: (Base Cost + Distance × ₹12/km) ÷ Number of Farmers in Group.',
    color: '#8b5cf6',
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="section hiw-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">How AgriRoute AI Works</h2>
          <p className="hiw-subtitle">
            A fully software-driven pipeline — from farmer request to optimized dispatch in under 60 seconds.
          </p>
        </motion.div>

        {/* Step flow */}
        <div className="hiw-flow">
          {steps.map((step, i) => (
            <React.Fragment key={i}>
              <motion.div
                className="hiw-step glass-panel"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -6 }}
              >
                <div className="step-number" style={{ color: step.color }}>{step.number}</div>
                <div className="step-icon">{step.icon}</div>
                <h3 className="step-title" style={{ color: step.color }}>{step.title}</h3>
                <p className="step-desc">{step.desc}</p>
                <div className="step-detail">
                  <span className="detail-tag">⚙ </span>{step.detail}
                </div>
              </motion.div>

              {i < steps.length - 1 && (
                <div className="hiw-arrow">
                  <svg viewBox="0 0 40 20" className="arrow-svg">
                    <path d="M0 10 H32 M24 4 L36 10 L24 16" stroke="rgba(255,255,255,0.2)" strokeWidth="2" fill="none" strokeLinecap="round" />
                  </svg>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Algorithm explainer */}
        <motion.div
          className="algo-panel glass-panel"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="algo-title">🧠 Algorithm at a Glance</h3>
          <div className="algo-grid">
            <div className="algo-block">
              <div className="algo-block-title" style={{ color: '#10b981' }}>Clustering Logic</div>
              <pre className="algo-code">{`IF distance(farmer_A, farmer_B) < 15km
AND |time_A - time_B| < 2 hours
  → MERGE into same group`}</pre>
            </div>
            <div className="algo-block">
              <div className="algo-block-title" style={{ color: '#f59e0b' }}>Route Optimization</div>
              <pre className="algo-code">{`current = startPoint
WHILE unvisited:
  next = nearest(current, unvisited)
  route.append(next)
  current = next`}</pre>
            </div>
            <div className="algo-block">
              <div className="algo-block-title" style={{ color: '#8b5cf6' }}>Cost Split Formula</div>
              <pre className="algo-code">{`total = BASE_COST + distance × ₹12
per_farmer = total ÷ group_size
savings = individual_cost - per_farmer`}</pre>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
