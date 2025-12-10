import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">Patient Stories</h2>
          <p className="text-gray-600">See what our community says about their experience with us.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, idx) => (
                <div key={idx} className="bg-cream p-8 rounded-2xl relative border border-gray-100 hover:shadow-lg transition-shadow">
                    <Quote className="text-accent/20 absolute top-6 right-6" size={48} />
                    <p className="text-gray-700 italic mb-6 relative z-10 leading-relaxed">"{t.quote}"</p>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                            {t.name.charAt(0)}
                        </div>
                        <div>
                            <h5 className="font-bold text-primary">{t.name}</h5>
                            <div className="flex text-yellow-400 text-xs">
                                ★★★★★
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