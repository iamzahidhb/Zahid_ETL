import { motion } from 'motion/react';
import { ExternalLink, Search } from 'lucide-react';
import { useState } from 'react';

export default function Portfolio() {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Data Center', 'Network', 'Software', 'Managed Services'];

  const projects = [
    {
      title: "Bank Infrastructure Overhaul",
      client: "Leading Commercial Bank",
      category: "Data Center",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Nationwide SD-WAN Deployment",
      client: "Government Agency",
      category: "Network",
      image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Smart Office Cloud Integration",
      client: "Global MNC",
      category: "Software",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "24/7 SOC Implementation",
      client: "Insurance Provider",
      category: "Managed Services",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Hyper-Converged Infrastructure",
      client: "University IT Center",
      category: "Data Center",
      image: "https://images.unsplash.com/photo-1597733336794-12d05021d510?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Enterprise ERP Migration",
      client: "Manufacturing Group",
      category: "Software",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
    }
  ];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="pb-24">
      <header className="pt-24 pb-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-6">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-6xl font-bold text-dark tracking-tight"
          >
            Our Latest <span className="text-primary italic">Projects</span>.
          </motion.h1>
          <p className="max-w-2xl mx-auto text-slate-500 text-lg">
            A showcase of our recent transformations and complex engineering deliveries across Bangladesh.
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-16">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all border ${
                filter === cat 
                  ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20' 
                  : 'bg-white text-slate-500 border-slate-200 hover:border-primary/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div 
              layout
              key={project.title}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="group relative bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all h-[400px]"
            >
              <img 
                src={project.image} 
                alt={project.title} 
                className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/95 via-dark/40 to-transparent group-hover:via-dark/60 transition-colors"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8 space-y-3 transform group-hover:-translate-y-2 transition-transform duration-500">
                <span className="text-[10px] uppercase font-bold tracking-widest text-primary bg-primary/10 border border-primary/20 px-3 py-1 rounded-full backdrop-blur-md">
                  {project.category}
                </span>
                <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-300 text-xs font-medium uppercase tracking-wider">{project.client}</p>
                
                <div className="pt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="flex items-center gap-2 text-white text-sm font-bold border-b border-white/30 pb-1">
                    View Case Study <ExternalLink size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
