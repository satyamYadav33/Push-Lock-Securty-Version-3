
import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=2000" 
          alt="Modern security surveillance" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-semibold mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            5+ Years of Proven Excellence
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
            Uncompromising Security For Your <span className="text-cyan-400">Peace of Mind.</span>
          </h1>
          
          <p className="text-xl text-slate-300 mb-8 leading-relaxed">
            With a dedicated team of 150+ vetted professionals, Push Lock Security provides elite-tier protection for homes, schools, and hospitals—without the premium price tag.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all transform hover:scale-105 shadow-xl shadow-cyan-500/30">
              Get a Free Quote <ArrowRight size={20} />
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-xl font-bold transition-all">
              Learn Our Method
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2 text-slate-300">
              <CheckCircle2 size={18} className="text-cyan-400" />
              <span>Affordable Protection</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <CheckCircle2 size={18} className="text-cyan-400" />
              <span>24/7 Rapid Response</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <CheckCircle2 size={18} className="text-cyan-400" />
              <span>150+ Trained Staff</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <CheckCircle2 size={18} className="text-cyan-400" />
              <span>Modern Tech Stack</span>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Badges - Desktop Only */}
      <div className="absolute bottom-12 right-12 hidden xl:flex flex-col items-end space-y-4">
        <div className="bg-slate-900/80 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-cyan-500 flex items-center justify-center text-white font-bold">1k+</div>
          <div>
            <div className="text-white font-bold">Properties Secured</div>
            <div className="text-slate-400 text-sm">Across the region</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
