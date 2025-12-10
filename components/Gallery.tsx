import React from 'react';
import { GALLERY_ITEMS } from '../constants';
import { ArrowRight } from 'lucide-react';

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 bg-cream">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">Before & After Smiles</h2>
          <p className="text-gray-600">Real results from our patients.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {GALLERY_ITEMS.map((item, index) => (
            <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group">
              <div className="relative h-64 flex">
                <div className="w-1/2 relative border-r border-white">
                    <img src={item.beforeImg} alt="Before" className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500" />
                    <span className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded">Before</span>
                </div>
                <div className="w-1/2 relative">
                    <img src={item.afterImg} alt="After" className="w-full h-full object-cover" />
                    <span className="absolute bottom-2 right-2 bg-accent text-white text-xs px-2 py-1 rounded">After</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-primary mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm mb-2">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;