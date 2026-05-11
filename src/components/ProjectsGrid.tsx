import React from 'react';
import { motion } from 'motion/react';

const projects = [
  { title: "National Parliament", category: "Govt Infrastructure" },
  { title: "Election Commission", category: "Public Services" },
  { title: "Bangladesh Buro of Statistics", category: "Data Center" },
  { title: "Border Guard Bangladesh", category: "Security Solutions" },
  { title: "Rapid Action Battalion HQ", category: "Digital Evidence" },
  { title: "Bangladesh Ordnance Factories", category: "System Integration" },
  { title: "BUET", category: "Campus Networking" },
  { title: "Grace Smart Hotel Dhaka", category: "Hospitality IT" },
  { title: "Grace Cox Hotel", category: "Luxury Hospitality" },
  { title: "The Palace Hotel", category: "Enterprise Solutions" },
  { title: "Rajshahi University", category: "Education Tech" }
];

export const ProjectsGrid: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-bold text-slate-900">Our Latest Project</h2>
          <p className="text-slate-500 font-medium">Delivering Excellence Across Industrial & Government Sectors</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/40 backdrop-blur-md rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-white/50 group"
            >
              <div className="aspect-[16/10] bg-slate-100 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <span className="text-white font-bold text-sm">{project.category}</span>
                </div>
                {/* Real images would go here */}
                <div className="w-full h-full flex items-center justify-center text-slate-300 font-bold uppercase tracking-widest text-[10px]">
                  Project Image: {project.title}
                </div>
              </div>
              <div className="p-6 text-center">
                <h3 className="font-bold text-slate-900 group-hover:text-material-blue transition-colors">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
