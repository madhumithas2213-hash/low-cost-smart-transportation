import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import './Impact.css';

const useCountUp = (target, duration = 2000, active = false) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [active, target, duration]);
  return count;
};

const StatCard = ({ value, suffix, label, color, delay }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const count = useCountUp(value, 2000, inView);

  return (
    <motion.div
      ref={ref}
      className="stat-card glass-panel"
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
    >
      <div className="stat-ring" style={{ borderColor: color }}>
        <div className="stat-number" style={{ color }}>
          {count}{suffix}
        </div>
      </div>
      <div className="stat-label">{label}</div>
    </motion.div>
  );
};

const Impact = () => {
  const stats = [
    { value: 60,  suffix: '%', label: 'Reduction in Transport Cost',  color: 'var(--primary)', delay: 0 },
    { value: 85,  suffix: '%', label: 'Decrease in Produce Spoilage',  color: 'var(--accent)',  delay: 0.15 },
    { value: 150, suffix: '+', label: 'Farmers Potentially Reached',   color: '#f59e0b',         delay: 0.3 },
    { value: 40,  suffix: '%', label: 'Faster Time to Market',         color: '#8b5cf6',         delay: 0.45 },
  ];

  return (
    <section id="impact" className="section impact-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Projected Impact</h2>
          <p className="impact-subtitle">
            Measurable outcomes for farmers across the North Eastern Region
          </p>
        </motion.div>

        <div className="stats-grid">
          {stats.map((s, i) => (
            <StatCard key={i} {...s} />
          ))}
        </div>

        {/* Progress bars */}
        <div className="progress-section glass-panel">
          <h3 className="progress-title">Solution Readiness</h3>
          {[
            { label: 'Prototype Design',       pct: 90 },
            { label: 'IoT Integration Plan',   pct: 75 },
            { label: 'Route Optimization',     pct: 65 },
            { label: 'Field Deployment Ready', pct: 45 },
          ].map((item, i) => (
            <div key={i} className="progress-row">
              <div className="progress-label">
                <span>{item.label}</span>
                <span className="progress-pct" style={{ color: 'var(--primary)' }}>{item.pct}%</span>
              </div>
              <div className="progress-bar-bg">
                <motion.div
                  className="progress-bar-fill"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${item.pct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: i * 0.15 }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Impact;
