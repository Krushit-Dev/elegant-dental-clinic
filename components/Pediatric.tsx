import React from 'react';
import { Star } from 'lucide-react';

const Pediatric: React.FC = () => {
  return (
    <section id="pediatric" className="py-24 bg-orange-50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-16 items-center">
            
            <div className="order-2 lg:order-1">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-6">Pediatric Dental Care</h2>
                <p className="text-gray-700 text-lg mb-8">
                    We are family oriented dentists and we serve the dental requirements of kids too. Ensure the oral health of your kids with our wide range of options in a comfortable environment.
                </p>
                
                <div className="grid sm:grid-cols-2 gap-4">
                    {[
                        "Pit and Fissure Sealant",
                        "Restoration",
                        "Pediatric Root Canal",
                        "Stainless Steel Crowns",
                        "Space Maintainer"
                    ].map((item, idx) => (
                        <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-orange-100 flex items-center gap-3">
                            <div className="bg-orange-100 p-2 rounded-full text-accent">
                                <Star size={16} fill="currentColor" />
                            </div>
                            <span className="font-medium text-primary">{item}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="order-1 lg:order-2 relative">
                <div className="absolute -inset-4 bg-accent/20 rounded-full blur-2xl"></div>
                <img 
                    src="/images/Pediatric-Dental-Care.png" 
                    alt="Pediatric dental care" 
                    className="relative w-full aspect-square object-cover rounded-3xl shadow-2xl" 
                />
            </div>

        </div>
      </div>
    </section>
  );
};

export default Pediatric;