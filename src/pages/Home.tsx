import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, ShieldCheck, Zap, BarChart3, Cloud, Layout as LayoutIcon, Network, UserCog, Wrench, ShoppingBag, ChevronRight, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import { Stats } from '../components/Stats';
import { PartnersGrid } from '../components/PartnersGrid';
import { ProjectsGrid } from '../components/ProjectsGrid';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { HappyClients } from '../components/HappyClients';
import { Gallery } from '../components/Gallery';

interface Recognition {
  id: string | number;
  title: string;
  subtitle?: string;
  description?: string;
  imageUrl?: string;
  type: 'primary' | 'secondary' | 'banner';
}

const defaultRecognitions: Recognition[] = [
  { id: 'r1', title: 'Member: Bangladesh Computer Samity', type: 'primary' },
  { id: 'r2', title: 'ESSAB', subtitle: 'Electronics Safety & Security Association of Bangladesh', type: 'secondary' },
  { id: 'r3', title: 'Corporate Recognition', type: 'banner' }
];

export default function Home() {
  const [recognitions, setRecognitions] = useState<Recognition[]>([]);

  useEffect(() => {
    const fetchRecognitions = async () => {
      try {
        const response = await fetch('/api/recognitions');
        if (!response.ok) throw new Error('Fetch failed');
        const data = await response.json();
        setRecognitions(data.length > 0 ? data : defaultRecognitions);
      } catch (err) {
        setRecognitions(defaultRecognitions);
      }
    };
    fetchRecognitions();
  }, []);

  const serviceCategories = [
    {
      title: "System Integration",
      description: "Complex system design and implementation, bringing together hardware and software for a unified infrastructure.",
      icon: <Network className="text-endeavour-green" />,
      color: "bg-green-50"
    },
    {
      title: "Consultancy & PM",
      description: "Reference site about Lorem Ipsum, giving information on its origins and product distribution.",
      icon: <UserCog className="text-endeavour-blue" />,
      color: "bg-blue-50"
    },
    {
      title: "Managed Service",
      description: "Reference site about Lorem Ipsum, giving information on its origins and product distribution.",
      icon: <Wrench className="text-endeavour-green" />,
      color: "bg-green-50"
    },
    {
      title: "Product Distribution",
      description: "Reference site about Lorem Ipsum, giving information on its origins and product distribution.",
      icon: <ShoppingBag className="text-endeavour-blue" />,
      color: "bg-blue-50"
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <header className="relative pt-16 pb-24 lg:pt-24 lg:pb-32 bg-slate-50/30 overflow-hidden">
        {/* Animated Background Blobs */}
        <div className="absolute top-0 -left-4 w-72 h-72 bg-material-blue/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-material-blue-light/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50/50 backdrop-blur-sm border border-blue-100 text-material-blue text-xs font-bold uppercase tracking-wider">
              <span>Hybrid IT systems integrator</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.1]">
              Empowering Enterprise <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-material-blue to-material-blue-dark">Infrastructure</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              "Your Trusted Partner in IT Infrastructure"
            </p>
            <p className="text-base text-slate-500 max-w-xl mx-auto lg:mx-0 leading-relaxed italic">
              Leading IT infrastructure and software engineering in Bangladesh since 2004.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link to="/contact" className="w-full sm:w-auto bg-material-blue hover:bg-material-blue-dark text-white font-bold px-8 py-4 rounded-2xl transition-all shadow-lg shadow-blue-600/30 text-center">
                Get Started
              </Link>
              <Link to="/services" className="w-full sm:w-auto bg-white/60 backdrop-blur-md hover:bg-white/80 text-slate-700 font-bold px-8 py-4 rounded-2xl border border-white/40 transition-all text-center shadow-sm">
                View Solutions
              </Link>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6 relative"
          >
            <div className="aspect-[4/3] bg-slate-100 rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl">
               <div className="w-full h-full flex items-center justify-center text-slate-300 font-black uppercase tracking-[2em] -rotate-12 text-sm">
                 Digital Transformation
               </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Quick Services Grid */}
      <section className="-mt-16 relative z-20 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {serviceCategories.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`p-8 rounded-3xl backdrop-blur-md ${item.color.replace('bg-', 'bg-')}/40 border border-white/50 shadow-xl shadow-slate-200/50 space-y-4 group hover:-translate-y-2 transition-transform`}
            >
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                {item.icon}
              </div>
              <h3 className="font-bold text-slate-900">{item.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">{item.description}</p>
              <Link to="/services" className="flex items-center gap-2 text-xs font-bold text-material-blue group-hover:gap-3 transition-all pt-2">
                Details <ArrowRight size={14} />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Expertise & Certifications */}
      <section className="py-24 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        <div className="lg:col-span-6 space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight">
              We Have Expertise, You Can <br /> Expect More ...
            </h2>
            <div className="w-12 h-1 bg-material-blue rounded-full"></div>
          </div>
          
          <p className="text-slate-500 leading-relaxed">
            Endeavour Technologies Ltd., being originally started as an system integration and solution centric company, has during the last few years evolved and now has a unique combination of engineering resources and product distribution.
          </p>

          <p className="text-slate-500 leading-relaxed italic">
            Endeavour focused in Six major segments of products and solution. Following departments are working to fulfill the business needs:
          </p>

          <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-sm font-bold text-slate-700">
            <li className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-full bg-blue-50 text-material-blue flex items-center justify-center text-[10px]">1</span>
              System Engineering
            </li>
            <li className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-material-blue-dark flex items-center justify-center text-[10px]">2</span>
              IT Infrastructure solution
            </li>
            <li className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-full bg-blue-50 text-material-blue flex items-center justify-center text-[10px]">3</span>
              Power System Engineering
            </li>
            <li className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-material-blue-dark flex items-center justify-center text-[10px]">4</span>
              Security & Surveillance
            </li>
            <li className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-full bg-blue-50 text-material-blue flex items-center justify-center text-[10px]">5</span>
              Retail & Digitization
            </li>
            <li className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-material-blue-dark flex items-center justify-center text-[10px]">6</span>
              Distribution & Reseller
            </li>
          </ol>

          <div className="flex flex-wrap gap-4 pt-4">
            <div className="px-6 py-4 rounded-2xl bg-white/60 backdrop-blur-sm border border-white/40 flex items-center gap-3">
              <CheckCircle2 className="text-material-blue" />
              <span className="text-xs font-bold text-slate-700 uppercase tracking-widest">ISO 9001:2015 CERTIFIED</span>
            </div>
            <div className="px-6 py-4 rounded-2xl bg-white/60 backdrop-blur-sm border border-white/40 flex items-center gap-3">
              <CheckCircle2 className="text-material-blue-dark" />
              <span className="text-xs font-bold text-slate-700 uppercase tracking-widest">ISO 27001:2013 CERTIFIED</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          {recognitions.map((rec) => {
            if (rec.type === 'primary') {
              return (
                <div key={rec.id} className="aspect-square bg-slate-100 rounded-3xl flex flex-col items-center justify-center text-[10px] text-slate-900 font-bold uppercase text-center p-8 gap-4 border border-slate-200 shadow-sm overflow-hidden relative group">
                  {rec.imageUrl && <img src={rec.imageUrl} className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity" alt="" />}
                  <span className="relative z-10">{rec.title}</span>
                  {rec.subtitle && <span className="relative z-10 text-[8px] opacity-60">{rec.subtitle}</span>}
                </div>
              );
            }
            if (rec.type === 'secondary') {
              return (
                <div key={rec.id} className="aspect-square bg-slate-900 rounded-3xl flex flex-col items-center justify-center text-[10px] text-white font-bold uppercase text-center p-8 gap-4 overflow-hidden relative group">
                  {rec.imageUrl && <img src={rec.imageUrl} className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity" alt="" />}
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center relative z-10">
                    <Award className="text-white" size={24} />
                  </div>
                  <span className="text-xl relative z-10">{rec.title}</span>
                  <span className="relative z-10">{rec.subtitle}</span>
                </div>
              );
            }
            if (rec.type === 'banner') {
              return (
                <div key={rec.id} className="col-span-2 aspect-video bg-blue-600 rounded-3xl flex flex-col items-center justify-center text-white font-bold uppercase tracking-widest p-12 text-center gap-4 overflow-hidden relative group">
                   {rec.imageUrl && <img src={rec.imageUrl} className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-50 transition-opacity" alt="" />}
                   <span className="text-2xl relative z-10">{rec.title}</span>
                   {rec.subtitle && <span className="text-xs opacity-80 relative z-10">{rec.subtitle}</span>}
                </div>
              );
            }
            return null;
          })}
        </div>
      </section>

      {/* Stats Section */}
      <Stats />

      {/* Global Solutions Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold text-slate-900">Get Our All Solutions</h2>
          <p className="text-slate-500">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
           {[
             "Telecommunication Engineering", "IT Infrastructure", "Power System", "Security System", "Retail Technologies",
             "Consumer Electronics", "On The Shelf Software", "Data Center/DR", "Mass Digitization", "Smart Automation/IoT"
           ].map((sol, index) => (
             <div key={index} className="p-6 rounded-2xl bg-white/40 backdrop-blur-sm border border-white/50 hover:border-material-blue hover:shadow-xl transition-all text-center space-y-4 cursor-pointer group">
               <div className="w-12 h-12 bg-white/60 rounded-full flex items-center justify-center mx-auto group-hover:bg-blue-50 transition-colors">
                  <LayoutIcon size={20} className="text-slate-400 group-hover:text-material-blue" />
               </div>
               <span className="block text-xs font-bold text-slate-900 leading-tight">{sol}</span>
             </div>
           ))}
        </div>
      </section>

      {/* Partners Grid */}
      <PartnersGrid />

      {/* Projects Grid */}
      <ProjectsGrid />

      {/* Gallery Section */}
      <Gallery />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* News Carousel Placeholder */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold text-slate-900 uppercase">Latest News</h2>
            <Link to="/about" className="flex items-center gap-2 text-sm font-bold text-material-blue">
              See All Posts <ChevronRight size={16} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/60 backdrop-blur-md rounded-2xl overflow-hidden shadow-sm border border-white/40">
               <div className="aspect-video bg-slate-100 flex items-center justify-center text-slate-300 font-bold uppercase tracking-widest text-[10px]">News Image</div>
               <div className="p-6 space-y-2">
                 <span className="text-[10px] font-bold text-material-blue uppercase tracking-widest">Case Study</span>
                 <h4 className="font-bold text-slate-900 leading-tight">Endeavour Technologies Got Happy Customers</h4>
               </div>
            </div>
            <div className="bg-white/60 backdrop-blur-md rounded-2xl overflow-hidden shadow-sm border border-white/40">
               <div className="aspect-video bg-slate-100 flex items-center justify-center text-slate-300 font-bold uppercase tracking-widest text-[10px]">Insights</div>
               <div className="p-6 space-y-2">
                 <span className="text-[10px] font-bold text-material-blue-dark uppercase tracking-widest">Thought Leadership</span>
                 <h4 className="font-bold text-slate-900 leading-tight">I Dream Hyper Scale Cloud Based Datacenters Soon</h4>
               </div>
            </div>
            <div className="bg-white/60 backdrop-blur-md rounded-2xl overflow-hidden shadow-sm border border-white/40">
               <div className="aspect-video bg-slate-100 flex items-center justify-center text-slate-300 font-bold uppercase tracking-widest text-[10px]">Resources</div>
               <div className="p-6 space-y-2">
                 <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Resources</span>
                 <h4 className="font-bold text-slate-900 leading-tight">Infrastructure Best Practices in 2026</h4>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Happy Clients */}
      <HappyClients />

      {/* CTA Section */}
      <section className="py-24 bg-dark text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-material-blue/10 skew-x-12 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl space-y-6">
            <h2 className="text-3xl sm:text-5xl font-bold leading-tight">Ready to modernize your <br /><span className="text-material-blue-light">IT Infrastructure?</span></h2>
            <p className="text-slate-400 text-lg">Join the hundreds of enterprises in Bangladesh that trust ETL for their technical backbone.</p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/contact" className="bg-material-blue hover:bg-material-blue-dark text-white font-bold px-8 py-4 rounded-xl text-center transition-all shadow-xl shadow-blue-500/20">
                Speak with an Expert
              </Link>
              <Link to="/about" className="bg-white/10 hover:bg-white/20 text-white font-medium px-8 py-4 rounded-xl text-center backdrop-blur-sm transition-all border border-white/10">
                Contact Our Office
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

