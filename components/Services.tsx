import React from 'react';
import { SERVICES } from '../constants';
import { Check, ShieldCheck, Accessibility, CreditCard, Baby, Clock, MapPin } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <>
      {/* Highlights Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {[
                    { icon: <ShieldCheck />, label: "Women Owned" },
                    { icon: <Baby />, label: "Pediatric Care" },
                    { icon: <Accessibility />, label: "Accessible" },
                    { icon: <CreditCard />, label: "Easy Payments" },
                    { icon: <MapPin />, label: "Paid Parking" }
                ].map((feature, idx) => (
                    <div key={idx} className="flex flex-col items-center justify-center p-6 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors text-center gap-3">
                        <div className="text-accent">{feature.icon}</div>
                        <span className="font-medium text-sm">{feature.label}</span>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Main Services Grid */}
      <section id="services" className="py-24 bg-cream">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">Comprehensive Dental Solutions</h2>
            <p className="text-gray-600">From prophylaxis to complex restorations, we offer a wide range of solutions to treat our patients, doing it all with a smile.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full group">
                <div className="mb-6">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-accent mb-4 group-hover:bg-accent group-hover:text-white transition-colors">
                         {/* Dynamic simple icon based on index for variety */}
                         <span className="font-serif font-bold text-xl">{index + 1}</span>
                    </div>
                    <h3 className="text-xl font-bold text-primary mb-2">{service.title}</h3>
                    <p className="text-gray-500 text-sm mb-4 min-h-[40px]">{service.description}</p>
                </div>
                
                <ul className="space-y-2 mt-auto">
                  {service.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-700 text-sm">
                      <Check size={16} className="text-accent mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;