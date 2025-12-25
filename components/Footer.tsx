
import React from 'react';
import { Shield, Facebook, Twitter, Instagram, Linkedin, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-cyan-500 p-1.5 rounded-lg">
                <Shield size={24} />
              </div>
              <span className="text-xl font-bold tracking-tight">
                PUSH LOCK <span className="text-cyan-400">SECURITY</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed mb-8">
              Reliable, affordable, and professional security solutions since 2019. Serving our community with a 150-strong team of experts.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-cyan-500 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-cyan-500 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-cyan-500 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-cyan-500 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-slate-800 pb-2 inline-block">Company</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-cyan-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Meet the Team</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">News & Media</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Testimonials</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-slate-800 pb-2 inline-block">Services</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Home Security</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Campus Safety</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Medical Center Guarding</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Corporate Offices</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Event Management</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-slate-800 pb-2 inline-block">Newsletter</h4>
            <p className="text-slate-400 mb-6 text-sm">Stay informed about safety tips and special offers.</p>
            <div className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-cyan-500"
              />
              <button className="bg-cyan-500 text-white font-bold py-3 rounded-xl hover:bg-cyan-600 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm">
          <p>© {currentYear} Push Lock Security Inc. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <a href="#" className="hover:text-slate-300">Cookie Policy</a>
          </div>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="p-3 bg-slate-900 rounded-full hover:bg-slate-800 text-white transition-all shadow-lg border border-slate-800"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
