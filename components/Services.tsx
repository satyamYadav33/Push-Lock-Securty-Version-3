
import React from 'react';
import { Home, School, Hospital, Briefcase, ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      title: 'Residential Security',
      description: 'Advanced protection for your family and home, featuring smart surveillance and on-call patrolling.',
      icon: <Home className="w-8 h-8" />,
      image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800',
    },
    {
      title: 'Educational Security',
      description: 'Safeguarding students and staff with tailored campus monitoring and emergency response protocols.',
      icon: <School className="w-8 h-8" />,
      image: 'https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=800',
    },
    {
      title: 'Healthcare Protection',
      description: 'Specialized 24/7 security for hospitals and clinics, ensuring patient safety and asset protection.',
      icon: <Hospital className="w-8 h-8" />,
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800',
    },
    {
      title: 'Commercial Security',
      description: 'Comprehensive solutions for offices, warehouses, and retail spaces at a cost that fits your budget.',
      icon: <Briefcase className="w-8 h-8" />,
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    },
  ];

  return (
    <section id="services" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-cyan-500 font-bold uppercase tracking-widest text-sm mb-4">Our Services</h2>
          <h3 className="text-4xl font-extrabold text-slate-900 sm:text-5xl mb-6">
            Complete Security Tailored To Your World
          </h3>
          <p className="text-lg text-slate-600">
            From single-family homes to large-scale hospital campuses, our team of 150+ professionals brings military-grade precision to every assignment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className="group relative bg-slate-50 rounded-3xl overflow-hidden border border-slate-100 hover:border-cyan-200 transition-all hover:shadow-2xl hover:shadow-cyan-500/10"
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-8">
                <div className="w-14 h-14 bg-cyan-500 rounded-2xl flex items-center justify-center text-white mb-6 -mt-16 relative z-10 shadow-lg group-hover:rotate-6 transition-transform">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <button className="text-cyan-600 font-bold flex items-center gap-2 group/btn hover:text-cyan-700 transition-colors">
                  Learn More <ArrowRight size={18} className="transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
