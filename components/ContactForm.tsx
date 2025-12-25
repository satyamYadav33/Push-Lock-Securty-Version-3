
import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const ContactForm: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          {/* Info Side */}
          <div className="lg:w-2/5 bg-cyan-500 p-10 lg:p-16 text-white flex flex-col justify-between">
            <div>
              <h3 className="text-3xl font-extrabold mb-6">Ready to Lock Down Your Security?</h3>
              <p className="text-cyan-50 opacity-90 mb-10 text-lg">
                Get a free, no-obligation quote today. Our security consultants will evaluate your needs within 24 hours.
              </p>

              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <Phone size={24} />
                  </div>
                  <div>
                    <div className="text-sm opacity-80 uppercase font-bold tracking-wider">Call Us 24/7</div>
                    <div className="text-xl font-bold">+1 (888) PUSH-LOCK</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <Mail size={24} />
                  </div>
                  <div>
                    <div className="text-sm opacity-80 uppercase font-bold tracking-wider">Email Us</div>
                    <div className="text-xl font-bold">safe@pushlock.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <div className="text-sm opacity-80 uppercase font-bold tracking-wider">Visit Headquarters</div>
                    <div className="text-xl font-bold">1200 Security Way, NY</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-10 border-t border-white/20">
              <div className="flex gap-4">
                <div className="bg-white text-cyan-600 px-4 py-2 rounded-lg font-bold text-sm">SECURE PARTNER</div>
                <div className="bg-white/20 text-white px-4 py-2 rounded-lg font-bold text-sm">CERTIFIED 2024</div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-3/5 p-10 lg:p-16">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    placeholder="+1 (555) 000-0000" 
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com" 
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Service Type Needed</label>
                <select className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all appearance-none cursor-pointer">
                  <option>Home/Residential Security</option>
                  <option>School/Educational Security</option>
                  <option>Hospital/Healthcare Protection</option>
                  <option>Commercial/Industrial Security</option>
                  <option>Events & Private Occasions</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Brief Message</label>
                <textarea 
                  rows={4}
                  placeholder="Tell us about your security concerns..." 
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all resize-none"
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="w-full bg-slate-900 text-white py-5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors shadow-lg"
              >
                Send Request <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
