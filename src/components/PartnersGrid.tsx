import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface Partner {
  id: string | number;
  name: string;
  logo: string;
  imageUrl?: string;
}

const defaultPartners = [
  { id: '1', name: "Dell", logo: "DELL" },
  { id: '2', name: "Huawei", logo: "HUAWEI" },
  { id: '3', name: "Cisco", logo: "CISCO" },
  { id: '4', name: "Microsoft", logo: "Microsoft" },
  { id: '5', name: "Fortinet", logo: "FORTINET" },
  { id: '6', name: "HPE", logo: "HPE" },
];

export const PartnersGrid: React.FC = () => {
  const [partnerItems, setPartnerItems] = useState<Partner[]>([]);

  useEffect(() => {
    const loadPartners = async () => {
      try {
        const response = await fetch('/api/partners');
        if (!response.ok) throw new Error('Failed to fetch partners');
        const fetched = await response.json();
        setPartnerItems(fetched.length > 0 ? fetched : defaultPartners);
      } catch (error) {
        console.error("Error fetching partners:", error);
        setPartnerItems(defaultPartners);
      }
    };

    loadPartners();
  }, []);

  return (
    <section id="partners" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-slate-900 mb-12">Partnering For Success</h2>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">
          {partnerItems.map((partner, index) => (
            <motion.div
              key={partner.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              className="flex flex-col items-center justify-center space-y-3 grayscale hover:grayscale-0 transition-all cursor-pointer group"
            >
              <div className="w-full aspect-square bg-white rounded-2xl flex items-center justify-center p-6 border border-slate-100 group-hover:shadow-xl group-hover:border-material-blue/30 transition-all overflow-hidden relative">
                 {partner.imageUrl ? (
                   <img 
                    src={partner.imageUrl} 
                    alt={partner.name} 
                    className="w-full h-full object-contain"
                   />
                 ) : (
                   <span className="text-sm font-black text-slate-400 group-hover:text-slate-900 transition-colors uppercase tracking-tight text-center">
                    {partner.logo}
                   </span>
                 )}
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{partner.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
