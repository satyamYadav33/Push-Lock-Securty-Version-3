
import React from 'react';
import { Users, History, Building2, ShieldCheck } from 'lucide-react';

const Stats: React.FC = () => {
  const stats = [
    { label: 'Security Experts', value: '150+', icon: <Users size={28} /> },
    { label: 'Years Experience', value: '5+', icon: <History size={28} /> },
    { label: 'Properties Guarded', value: '1,200+', icon: <Building2 size={28} /> },
    { label: 'Client Retention', value: '98%', icon: <ShieldCheck size={28} /> },
  ];

  return (
    <section className="bg-slate-900 py-12 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center group">
              <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-slate-800 text-cyan-400 mb-4 group-hover:bg-cyan-500 group-hover:text-white transition-all duration-300">
                {stat.icon}
              </div>
              <div className="text-3xl lg:text-4xl font-extrabold text-white mb-1">
                {stat.value}
              </div>
              <div className="text-sm font-medium text-slate-400 uppercase tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
