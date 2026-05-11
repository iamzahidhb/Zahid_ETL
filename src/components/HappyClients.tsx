import React from 'react';

const clients = [
  { name: "Bangladesh Krishi", label: "Agriculture" },
  { name: "Govt of Bangladesh", label: "Govt" },
  { name: "Bureau of Stats", label: "Stats" },
  { name: "Security Forces", label: "Defense" },
  { name: "Engineering University", label: "Education" }
];

export const HappyClients: React.FC = () => {
  return (
    <section className="py-16 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <h3 className="text-center text-xl font-bold text-slate-900 mb-12 uppercase tracking-widest">Happy Clients</h3>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all">
          {clients.map((client, index) => (
            <div key={index} className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-[8px] font-black p-2 text-center">
                {client.name}
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase">{client.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
