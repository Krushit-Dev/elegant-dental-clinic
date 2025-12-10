import React from 'react';
import { CONTACT_INFO } from '../constants';
import { MapPin, Phone, Clock, CreditCard, Accessibility, Mail } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div id="contact">
        {/* Form and Map */}
        <section className="py-24 bg-cream">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex flex-col lg:grid lg:grid-cols-2 gap-12 bg-white rounded-3xl overflow-hidden shadow-xl">
                    
                    {/* Form Side */}
                    <div className="p-8 md:p-12">
                        <h2 className="text-3xl font-serif font-bold text-primary mb-2">Visit Elegant Dental Clinic</h2>
                        <p className="text-gray-500 mb-8">Fill out the form below or call us to book your appointment.</p>
                        
                        <div className="space-y-4 mb-8">
                            <div className="flex items-start gap-3 text-gray-700">
                                <MapPin className="text-accent shrink-0 mt-1" size={20} />
                                <p className="text-sm">{CONTACT_INFO.address}</p>
                            </div>
                            <div className="flex items-center gap-3 text-gray-700">
                                <Phone className="text-accent shrink-0" size={20} />
                                <p className="text-sm font-bold">{CONTACT_INFO.phone1} / {CONTACT_INFO.phone2}</p>
                            </div>
                            <div className="flex items-center gap-3 text-gray-700">
                                <Mail className="text-accent shrink-0" size={20} />
                                <a href={`mailto:${CONTACT_INFO.email}`} className="text-sm font-bold hover:text-accent transition-colors">
                                    {CONTACT_INFO.email}
                                </a>
                            </div>
                        </div>

                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-2 gap-4">
                                <input type="text" placeholder="Name" className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:border-accent focus:ring-0 outline-none transition-colors" />
                                <input type="tel" placeholder="Phone" className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:border-accent focus:ring-0 outline-none transition-colors" />
                            </div>
                            <input type="email" placeholder="Email" className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:border-accent focus:ring-0 outline-none transition-colors" />
                            <select className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:border-accent focus:ring-0 outline-none transition-colors text-gray-500">
                                <option>Service Needed</option>
                                <option>General Consultation</option>
                                <option>Cleaning</option>
                                <option>Pain / Emergency</option>
                                <option>Cosmetic</option>
                            </select>
                            <button className="w-full py-4 bg-primary text-white font-bold rounded-lg hover:bg-navy-800 transition-colors shadow-lg">
                                Request Appointment
                            </button>
                        </form>
                    </div>

                    {/* Map Side */}
                    <div className="relative h-[400px] lg:h-auto bg-gray-200">
                        <iframe 
                            src={CONTACT_INFO.mapUrl} 
                            width="100%" 
                            height="100%" 
                            style={{ border: 0 }} 
                            allowFullScreen 
                            loading="lazy" 
                            title="Clinic Location"
                            className="absolute inset-0"
                        ></iframe>
                    </div>

                </div>
            </div>
        </section>

        {/* CTA Strip */}
        <div className="bg-accent text-white py-12 text-center">
            <div className="container mx-auto px-4">
                <h2 className="text-2xl md:text-3xl font-serif font-bold mb-4">Ready for a healthier smile?</h2>
                <button
                  className="btn-book-appointment bg-white text-accent px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors shadow-lg"
                >
                  Book Now
                </button>
            </div>
        </div>
    </div>
  );
};

export default Contact;