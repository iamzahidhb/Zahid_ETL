import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface Stat {
  id: string | number;
  label: string;
  value: string;
}

const defaultStats = [
  { id: '1', label: "Projects Done", value: "1,000+" },
  { id: '2', label: "Years of Experience", value: "13+" },
  { id: '3', label: "Happy Clients", value: "435" },
  { id: '4', label: "Brands", value: "1,150+" },
  { id: '5', label: "PARTNERS", value: "100" },
  { id: '6', label: "GROWTH", value: "985%" }
];

export const Stats: React.FC = () => {
  const [statItems, setStatItems] = useState<Stat[]>([]);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const response = await fetch('/api/stats');
        if (!response.ok) throw new Error('Failed to fetch stats');
        const fetched = await response.json();
        setStatItems(fetched.length > 0 ? fetched : defaultStats);
      } catch (error) {
        console.error("Error fetching stats:", error);
        setStatItems(defaultStats);
      }
    };

    loadStats();
  }, []);

  return (
    <section id="achievements" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">Our Performance</h2>
          <div className="w-20 h-1 bg-material-blue mx-auto mt-4 rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {statItems.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/40 backdrop-blur-md p-8 rounded-2xl border border-white/50 shadow-sm hover:shadow-xl transition-all text-center group"
            >
              <div className="text-4xl font-bold text-slate-900 mb-2 group-hover:scale-110 transition-transform">
                {stat.value}
              </div>
              <div className="text-xs font-bold uppercase tracking-widest text-slate-400">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
