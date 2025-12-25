
import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: 'Sarah Thompson',
      role: 'Estate Manager',
      text: 'Push Lock Security transformed our gated community. The guards are professional, polite, and extremely vigilant. It’s the best investment we’ve made.',
      avatar: 'https://i.pravatar.cc/150?u=sarah',
      rating: 5
    },
    {
      name: 'Dr. Michael Chen',
      role: 'Hospital Administrator',
      text: 'Managing security in a high-traffic hospital is complex. Push Lock’s team integrated seamlessly with our protocols and significantly reduced incidents.',
      avatar: 'https://i.pravatar.cc/150?u=michael',
      rating: 5
    },
    {
      name: 'James Wilson',
      role: 'Private Homeowner',
      text: 'Finally, a security agency that is affordable but doesn’t cut corners. Their monitoring tech is top-notch, and the staff is always responsive.',
      avatar: 'https://i.pravatar.cc/150?u=james',
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-cyan-500 font-bold uppercase tracking-widest text-sm mb-4">Client Feedback</h2>
          <h3 className="text-4xl font-extrabold text-slate-900">What Our Partners Say</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="bg-slate-50 p-8 rounded-3xl relative">
              <Quote className="absolute top-6 right-8 text-cyan-200 w-12 h-12 -z-0 opacity-50" />
              <div className="relative z-10">
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-cyan-500 text-cyan-500" />
                  ))}
                </div>
                <p className="text-slate-700 italic mb-8 leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-4">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name} 
                    className="w-12 h-12 rounded-full border-2 border-white shadow-md"
                  />
                  <div>
                    <h5 className="font-bold text-slate-900">{testimonial.name}</h5>
                    <p className="text-sm text-slate-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
