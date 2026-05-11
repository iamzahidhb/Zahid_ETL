import { motion } from 'motion/react';
import { Target, Eye, Award, Users, ChevronRight } from 'lucide-react';

export default function About() {
  const values = [
    {
      title: "Our Mission",
      description: "To deliver superior value to our customers through innovative system integration and engineering excellence.",
      icon: <Target className="text-endeavour-green" />,
      color: "bg-green-50"
    },
    {
      title: "Our Vision",
      description: "To be the most trusted technology partner in Bangladesh, recognized for quality and reliability.",
      icon: <Eye className="text-endeavour-blue" />,
      color: "bg-blue-50"
    }
  ];

  return (
    <div className="pb-24">
      {/* Hero Section */}
      <section className="relative pt-16 pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl space-y-6"
          >
            <h1 className="text-4xl sm:text-6xl font-bold text-dark tracking-tight">
              Pioneering <span className="text-primary italic font-serif">Integration</span> <br /> since the beginning.
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Endeavour Technologies Ltd. (ETL) started as a system integration and solution-centric company. 
              Over the years, we have evolved into a unique combination of engineering resources and product distribution.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats/Overview Grid */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
        <div className="bg-slate-900 text-white p-12 rounded-[2.5rem] relative overflow-hidden group">
          <div className="relative z-10 space-y-8">
            <h2 className="text-3xl font-bold">The ETL Story</h2>
            <p className="text-slate-400 leading-relaxed">
              Founded on the principles of quality and customer satisfaction, ETL has grown into a leader in 
              six major segments of the technology market. Our team of certified engineers works tirelessly 
               to bridge the gap between complex hardware and business outcomes.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8">
              <div>
                <p className="text-4xl font-bold text-primary">10+</p>
                <p className="text-sm text-slate-500 uppercase tracking-wider font-semibold mt-1">Years Experience</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-primary">500+</p>
                <p className="text-sm text-slate-500 uppercase tracking-wider font-semibold mt-1">Projects Done</p>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700"></div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {values.map((v, i) => (
            <div key={i} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all flex gap-6 items-start">
              <div className={`w-14 h-14 rounded-2xl ${v.color} flex items-center justify-center shrink-0`}>
                {v.icon}
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-dark">{v.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{v.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="bg-endeavour-green rounded-[3rem] p-12 md:p-20 text-white flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="space-y-6 md:max-w-xl">
            <h2 className="text-3xl md:text-5xl font-bold">We Have Expertise, <br /> You Can Expect More.</h2>
            <p className="text-green-50">
              Our quality certificate and industry recognition are markers of the trust our 
              clients place in us every day. We don't just deliver boxes; we deliver 
              resilient business infrastructure.
            </p>
            <button className="flex items-center gap-2 bg-white text-endeavour-green px-8 py-3 rounded-xl font-bold hover:bg-green-50 transition-colors">
              View Certificates <ChevronRight size={20} />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="w-32 h-32 bg-white/10 rounded-2xl flex flex-col items-center justify-center backdrop-blur-md">
              <Award size={32} className="mb-2" />
              <span className="text-[10px] uppercase font-bold tracking-widest">Quality</span>
            </div>
            <div className="w-32 h-32 bg-white/10 rounded-2xl flex flex-col items-center justify-center backdrop-blur-md translate-y-8">
              <Users size={32} className="mb-2" />
              <span className="text-[10px] uppercase font-bold tracking-widest">Support</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
