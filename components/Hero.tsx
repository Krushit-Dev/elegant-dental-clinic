import React, { useEffect, useState } from 'react';
import { Phone, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

type HeroProps = {
  onOpenAppointment?: () => void;
};

const Hero: React.FC<HeroProps> = ({ onOpenAppointment }) => {
  const fullQuote = 'We do it all with a smile.';
  const [typedQuote, setTypedQuote] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypedQuote(fullQuote.slice(0, index + 1));
      index += 1;
      if (index === fullQuote.length) {
        clearInterval(interval);
      }
    }, 60);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative bg-cream pt-12 pb-20 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="space-y-8 text-center lg:text-left z-10">
            <div className="inline-block px-4 py-1.5 bg-blue-100 text-primary text-xs font-bold rounded-full uppercase tracking-wider mb-2">
              Al Nahda 1, Dubai
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary leading-tight">
              Affordable, Quality <br />
              <span className="text-accent">Dental Care</span> in Dubai
            </h1>
            
            <p className="text-lg text-gray-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Quality and affordability are the two sides of our coin. We restore your lost smile, repair aching teeth, and replace missing teeth with cutting-edge technology.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <div className="flex items-center gap-2 text-gray-700">
                <CheckCircle2 size={20} className="text-accent" />
                <span>General & Cosmetic</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <CheckCircle2 size={20} className="text-accent" />
                <span>Family & Pediatric</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <CheckCircle2 size={20} className="text-accent" />
                <span>Women Owned Clinic</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button 
                onClick={() => onOpenAppointment?.()} 
                className="btn-book-appointment px-8 py-4 bg-primary text-white rounded-full font-bold shadow-lg hover:bg-navy-800 transition-all hover:scale-105"
              >
                Book Your Appointment
              </button>
              <a 
                href="tel:+971509374577" 
                className="px-8 py-4 bg-white text-primary border-2 border-primary rounded-full font-bold hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
              >
                <Phone size={20} />
                +971 50 937 4577
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative w-full h-[400px] lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl group">
             {/* Decorative blob behind */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
            
            <img 
              src="/images/hero.png" 
              alt="Dentist with patient" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            
            {/* Overlay card */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white">
                <p className="font-serif italic text-primary text-lg">
                  "{typedQuote}"
                  <span className="inline-block w-2 ml-0.5 align-baseline animate-pulse">|</span>
                </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;