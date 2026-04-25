import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, IndianRupee, TrendingDown, Map } from 'lucide-react';
import './Problem.css';

const Problem = () => {
  const problems = [
    {
      icon: <Map className="text-red-500" size={32} />,
      title: "Lack of Motorable Roads",
      desc: "Remote farms in the NER region are entirely cut off from main transport arteries, making standard vehicular access impossible."
    },
    {
      icon: <IndianRupee className="text-red-500" size={32} />,
      title: "High Transport Costs",
      desc: "Farmers depend on manual labor or expensive third-party transport, eating significantly into their profit margins."
    },
    {
      icon: <TrendingDown className="text-red-500" size={32} />,
      title: "Post-Harvest Losses",
      desc: "Delay in transport leads to spoilage of fresh agricultural produce before it even reaches the market."
    }
  ];

  return (
    <section id="problem" className="section">
      <div className="container">
        <h2 className="section-title">The Challenge</h2>
        
        <div className="problem-grid">
          <div className="problem-text glass-panel">
            <h3 className="flex items-center gap-2 mb-4 text-2xl">
              <AlertTriangle className="text-yellow-500" />
              The Last Mile Bottleneck
            </h3>
            <p className="mb-4 text-gray-300">
              The North Eastern Region (NER) of India features challenging terrain. For thousands of farmers, the nearest motorable road is kilometers away from their farms. 
            </p>
            <p className="text-gray-300">
              This geographical isolation creates a massive logistical nightmare, resulting in inflated transport costs, heavy reliance on manual labor, and tragic post-harvest losses.
            </p>
          </div>
          
          <div className="problem-cards">
            {problems.map((p, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="problem-card glass-panel"
              >
                <div className="icon-wrapper bg-red-500/10 p-3 rounded-full mb-4 inline-block">
                  {p.icon}
                </div>
                <h4 className="text-xl font-bold mb-2">{p.title}</h4>
                <p className="text-gray-400">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;
