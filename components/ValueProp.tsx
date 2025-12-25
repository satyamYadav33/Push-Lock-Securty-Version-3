
import React from 'react';
import { DollarSign, Shield, Zap, Target } from 'lucide-react';

const ValueProp: React.FC = () => {
  const benefits = [
    {
      title: 'Reasonable Cost',
      desc: 'High-quality protection doesn’t have to break the bank. We offer transparent, competitive pricing models.',
      icon: <DollarSign className="w-6 h-6" />,
      accent: 'bg-green-100 text-green-600'
    },
    {
      title: 'Vetted Experts',
      desc: 'Our 150+ team members undergo rigorous background checks and continuous tactical training.',
      icon: <Shield className="w-6 h-6" />,
      accent: 'bg-blue-100 text-blue-600'
    },
    {
      title: '24/7 Response',
      desc: 'Our command center operates every second of the year, with rapid physical response units ready to deploy.',
      icon: <Zap className="w-6 h-6" />,
      accent: 'bg-yellow-100 text-yellow-600'
    },
    {
      title: 'Modern Tech Stack',
      desc: 'We leverage AI-enhanced surveillance and cloud-based monitoring to provide real-time visibility.',
      icon: <Target className="w-6 h-6" />,
      accent: 'bg-cyan-100 text-cyan-600'
    }
  ];

  return (
    <section id="about" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-cyan-500/5 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-blue-500/5 blur-3xl rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-cyan-500 font-bold uppercase tracking-widest text-sm mb-4">Why Push Lock Security?</h2>
            <h3 className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight mb-8">
              High-Quality Security Doesn't Have to Break the Bank.
            </h3>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              Founded five years ago with a mission to make elite protection accessible, Push Lock Security has grown into a regional powerhouse. We combine the scale of a major agency with the personalized attention of a boutique firm.
            </p>
            
            <div className="space-y-6">
              <div className="flex gap-4 items-start p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
                <div className="bg-cyan-500 text-white p-3 rounded-xl">
                  <Shield size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">Integrated Risk Management</h4>
                  <p className="text-slate-500">We don't just provide guards; we build a fortress of integrated technology and personnel.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
                <div className="bg-slate-900 text-white p-3 rounded-xl">
                  <Users size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">The "150-Pro" Standard</h4>
                  <p className="text-slate-500">Every guard is a full-time professional employee, not a temporary contractor.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {benefits.map((benefit, idx) => (
              <div 
                key={idx} 
                className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:scale-[1.02] transition-transform duration-300"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${benefit.accent}`}>
                  {benefit.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-4">{benefit.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Re-using Lucide Users icon locally to avoid import collision if needed
const Users = (props: any) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

export default ValueProp;
