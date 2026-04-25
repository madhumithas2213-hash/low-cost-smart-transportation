import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Navigation, Wifi } from 'lucide-react';
import './Solution.css';

const Solution = () => {
  return (
    <section id="solution" className="section relative">
      <div className="container">
        <h2 className="section-title">Smart Transport Solution</h2>
        
        <div className="solution-content">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="solution-visual glass-panel"
          >
            <div className="drone-concept">
              <div className="rotor r1"></div>
              <div className="rotor r2"></div>
              <div className="drone-body">
                <div className="sensor-light pulse"></div>
              </div>
              <div className="payload box-shadow">Agri-Produce</div>
            </div>
            
            <div className="terrain-line">
              <svg viewBox="0 0 500 150" preserveAspectRatio="none" style={{height: '100%', width: '100%'}}>
                <path d="M0,50 C150,150 350,0 500,100 L500,150 L0,150 Z" fill="rgba(16, 185, 129, 0.1)" stroke="var(--accent)" strokeWidth="2"></path>
              </svg>
            </div>
          </motion.div>
          
          <div className="solution-details">
            <h3 className="mb-4 text-3xl font-bold">Modular, Low-Cost & Data-Driven</h3>
            <p className="mb-6 text-gray-300">
              Our solution leverages a hybrid system of low-cost mechanical transport units (cable-assisted carts / drone payloads) integrated with an intelligent IoT backbone.
            </p>
            
            <ul className="solution-list">
              <li className="flex gap-4 mb-4 items-start">
                <CheckCircle2 className="text-accent mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-xl text-white">Terrain-Agnostic Carts</h4>
                  <p className="text-gray-400">Locally manufactured, modular transport units capable of traversing rough NER terrains via assisted cable pathways.</p>
                </div>
              </li>
              <li className="flex gap-4 mb-4 items-start">
                <Wifi className="text-accent mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-xl text-white">IoT Tracking Nodes</h4>
                  <p className="text-gray-400">Low-power LoRaWAN nodes attached to each unit for real-time location and environmental monitoring.</p>
                </div>
              </li>
              <li className="flex gap-4 mb-4 items-start">
                <Navigation className="text-accent mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-xl text-white">Route Optimization Engine</h4>
                  <p className="text-gray-400">Data analytics platform that matches farmers with the nearest available transport hub based on real-time capacity and weather conditions.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solution;
