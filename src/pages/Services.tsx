import { motion } from 'motion/react';
import { Server, UserCog, Wrench, ShoppingBag, ArrowUpRight, Monitor, Network, Database } from 'lucide-react';

export default function Services() {
  const serviceCategories = [
    {
      title: "System Integration",
      description: "Complex system design and implementation, bringing together hardware and software for a unified infrastructure.",
      details: ["Corporate IT Setup", "Network Infrastructure", "Software Deployment"],
      icon: <Network className="text-endeavour-green" />,
      color: "green"
    },
    {
      title: "Consultancy & Project Management",
      description: "Strategic planning and expert management of IT projects to ensure compliance and efficiency.",
      details: ["Strategic Planning", "Project Lifecycle Management", "Compliance Audits"],
      icon: <UserCog className="text-endeavour-blue" />,
      color: "blue"
    },
    {
      title: "Managed Services",
      description: "Proactive maintenance and 24/7 support for your critical IT operations.",
      details: ["24/7 Monitoring", "Disaster Recovery", "System Maintenance"],
      icon: <Wrench className="text-endeavour-green" />,
      color: "green"
    },
    {
      title: "Product Distribution",
      description: "Authorised distribution of premium IT hardware and software from global giants.",
      details: ["Enterprise Hardware", "Software Licensing", "Spare Parts Logistics"],
      icon: <ShoppingBag className="text-endeavour-blue" />,
      color: "blue"
    }
  ];

  return (
    <div className="pb-24">
      {/* Header */}
      <section className="pt-24 pb-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-6">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-6xl font-bold text-dark tracking-tight"
          >
            Capabilities <span className="text-primary italic">Redefined</span>.
          </motion.h1>
          <p className="max-w-2xl mx-auto text-slate-500 text-lg">
            Our multi-disciplinary team brings expertise across 6 major technology segments 
            to help you build a resilient digital foundation.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {serviceCategories.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-3xl p-10 border border-slate-100 shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="flex justify-between items-start mb-8">
                <div className={`w-16 h-16 rounded-2xl bg-${service.color}-50 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-500`}>
                  {service.icon}
                </div>
                <button className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-white transition-all">
                  <ArrowUpRight size={20} />
                </button>
              </div>
              
              <h2 className="text-2xl font-bold text-dark mb-4">{service.title}</h2>
              <p className="text-slate-500 text-sm leading-relaxed mb-8">{service.description}</p>
              
              <div className="flex flex-wrap gap-2">
                {service.details.map((detail, idx) => (
                  <span key={idx} className="bg-slate-50 text-slate-600 text-[10px] uppercase font-bold tracking-widest px-3 py-1.5 rounded-full border border-slate-100">
                    {detail}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Solutions Banner */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="bg-dark rounded-[3.5rem] p-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px]"></div>
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                Specialized Solutions for <br /> Every Industry.
              </h2>
              <p className="text-slate-400">
                From banking and finance to manufacturing, we provide tailored integration 
                strategies that respect your industry's specific regulations and speed.
              </p>
              <div className="flex flex-wrap gap-10 pt-4">
                <div className="flex items-center gap-3">
                  <Database className="text-primary" />
                  <span className="text-white font-medium">Datacenter</span>
                </div>
                <div className="flex items-center gap-3">
                  <Monitor className="text-primary" />
                  <span className="text-white font-medium">Software</span>
                </div>
                <div className="flex items-center gap-3">
                  <Server className="text-primary" />
                  <span className="text-white font-medium">Infrastructure</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="h-40 bg-white/5 rounded-3xl border border-white/10 flex items-center justify-center">
                <p className="text-4xl font-bold text-white">99%</p>
              </div>
              <div className="h-40 bg-primary rounded-3xl flex items-center justify-center translate-y-6">
                <p className="text-4xl font-bold text-white">24/7</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
