import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Target, Globe, Lightbulb, Users } from 'lucide-react';

const reasons = [
  {
    title: "Deep Industry Experience",
    content: "We service clients across all sectors including Education, Hospitality, Defense, Financial, Health, Telecommunication, manufacturing and government sectors.",
    icon: <Target size={20} />
  },
  {
    title: "Versatile Expertise",
    content: "Our team of certified engineers brings expertise across diverse IT domains from physical infrastructure to cloud and security.",
    icon: <Lightbulb size={20} />
  },
  {
    title: "Global Partnerships",
    content: "We collaborate with global technology leaders like CISCO, DELL, and Microsoft to bring world-class solutions to Bangladesh.",
    icon: <Globe size={20} />
  },
  {
    title: "Outcomes Focused",
    content: "We don't just deliver products; we focus on business outcomes, ensuring your IT infrastructure supports your growth targets.",
    icon: <Users size={20} />
  }
];

export const WhyChooseUs: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div className="relative aspect-square md:aspect-video lg:aspect-square bg-slate-100 rounded-[3rem] overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-slate-300 font-black uppercase tracking-[2em] text-sm -rotate-45">
          Innovation & Tech
        </div>
        {/* Real image would go here */}
      </div>
      
      <div className="space-y-8">
        <div className="space-y-4">
          <h2 className="text-4xl font-bold text-slate-900 leading-tight">WHY CHOOSE US</h2>
          <div className="w-12 h-1 bg-material-blue rounded-full"></div>
        </div>
        
        <div className="space-y-3">
          {reasons.map((reason, index) => (
            <div 
              key={index}
              className={`rounded-2xl border backdrop-blur-sm transition-all overflow-hidden ${openIndex === index ? 'border-material-blue bg-white/60 shadow-lg' : 'border-white/40 bg-white/30'}`}
            >
              <button 
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-4 flex items-center justify-between text-left"
              >
                <div className="flex items-center gap-3">
                  <div className={`${openIndex === index ? 'text-material-blue' : 'text-slate-400'}`}>
                    {reason.icon}
                  </div>
                  <span className="font-bold text-slate-900">{reason.title}</span>
                </div>
                <ChevronDown className={`transition-transform ${openIndex === index ? 'rotate-180 text-material-blue' : 'text-slate-400'}`} />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-4 pb-4"
                  >
                    <p className="text-sm text-slate-500 leading-relaxed pl-8">
                      {reason.content}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
