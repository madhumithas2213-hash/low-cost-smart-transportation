import React from 'react';
import { motion } from 'framer-motion';
import { Truck, MapPin, Database, Activity, Battery, Cloud } from 'lucide-react';

const Features = () => {
  const features = [
    { icon: <MapPin />, title: "Real-time Tracking", desc: "Conceptual IoT tracking system monitors cargo location in transit." },
    { icon: <Truck />, title: "Low-cost Units", desc: "Modular, easy-to-repair transport units tailored for rural pathways." },
    { icon: <Database />, title: "Route Optimization", desc: "Data analytics backend to determine the fastest path to motorable roads." },
    { icon: <Activity />, title: "Farmer-Friendly UI", desc: "Simple interface accessible via basic smartphones in local languages." },
    { icon: <Battery />, title: "Energy Efficient", desc: "Hybrid manual-electric assisted systems to preserve power." },
    { icon: <Cloud />, title: "Cloud Integration", desc: "Syncs offline data once network connectivity is restored at hubs." }
  ];

  return (
    <section id="features" className="section bg-black/40">
      <div className="container">
        <h2 className="section-title">Key Features</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel"
              style={{ padding: '30px', textAlign: 'center', transition: 'transform 0.3s' }}
              whileHover={{ y: -10 }}
            >
              <div style={{ display: 'inline-flex', padding: '15px', borderRadius: '50%', background: 'rgba(0, 242, 254, 0.1)', color: 'var(--primary)', marginBottom: '20px' }}>
                {f.icon}
              </div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '15px' }}>{f.title}</h3>
              <p style={{ color: 'var(--text-muted)' }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
