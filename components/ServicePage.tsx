import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { SERVICE_DETAILS } from '../serviceData';
import { Check, Calendar, Phone, ArrowLeft, HelpCircle, Download, ExternalLink } from 'lucide-react';
import { BROCHURE_URL } from '../constants';

const ServicePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? SERVICE_DETAILS[slug] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream">
        <h2 className="text-3xl font-serif text-primary mb-4">Service Not Found</h2>
        <Link to="/" className="text-accent underline flex items-center gap-2">
            <ArrowLeft size={16} /> Return Home
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center bg-navy-900">
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-white">
            <Link to="/" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 text-sm uppercase tracking-wider">
                <ArrowLeft size={16} /> Back to Home
            </Link>
            <span className="block text-accent font-bold tracking-widest uppercase mb-2">{service.category}</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4">{service.title}</h1>
            <p className="text-xl md:text-2xl text-gray-200 font-light max-w-2xl">{service.subtitle}</p>
            <div className="mt-8">
                <a
                  href="#book-now"
                  className="btn-book-appointment inline-flex items-center gap-2 bg-accent hover:bg-orange-600 text-white px-8 py-3 rounded-full font-bold transition-all shadow-lg"
                >
                    <Calendar size={20} /> Book Appointment
                </a>
            </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8">
            <div className="flex flex-col lg:grid lg:grid-cols-12 gap-12">
                
                {/* Left Column (Content) */}
                <div className="lg:col-span-8 space-y-12">
                    
                    {/* What is it */}
                    <div>
                        <h2 className="text-3xl font-serif font-bold text-primary mb-6">What is this treatment?</h2>
                        <p className="text-lg text-gray-700 leading-relaxed">{service.description}</p>
                    </div>

                    {/* Procedure Steps */}
                    <div className="bg-cream rounded-3xl p-8 border border-gray-100">
                         <h3 className="text-2xl font-serif font-bold text-primary mb-8">The Procedure</h3>
                         <div className="space-y-8 relative">
                             {/* Vertical Line */}
                             <div className="absolute left-[19px] top-2 bottom-4 w-0.5 bg-gray-200"></div>
                             
                             {service.procedureSteps.map((step, idx) => (
                                 <div key={idx} className="relative flex gap-6">
                                     <div className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center font-bold shrink-0 z-10 shadow-sm border-4 border-cream">
                                         {idx + 1}
                                     </div>
                                     <div>
                                         <h4 className="text-xl font-bold text-primary mb-2">{step.title}</h4>
                                         <p className="text-gray-600">{step.description}</p>
                                     </div>
                                 </div>
                             ))}
                         </div>
                    </div>

                    {/* Who needs it & Benefits */}
                    <div className="grid md:grid-cols-2 gap-8">
                        <div>
                             <h3 className="text-xl font-serif font-bold text-primary mb-4">Who needs this?</h3>
                             <ul className="space-y-3">
                                 {service.whoNeedsIt.map((item, i) => (
                                     <li key={i} className="flex items-start gap-3 text-gray-700">
                                         <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0"></div>
                                         <span>{item}</span>
                                     </li>
                                 ))}
                             </ul>
                        </div>
                        <div>
                             <h3 className="text-xl font-serif font-bold text-primary mb-4">Benefits</h3>
                             <ul className="space-y-3">
                                 {service.benefits.map((item, i) => (
                                     <li key={i} className="flex items-start gap-3 text-gray-700">
                                         <Check size={18} className="text-green-500 mt-1 shrink-0" />
                                         <span>{item}</span>
                                     </li>
                                 ))}
                             </ul>
                        </div>
                    </div>

                    {/* Before & After (Conditional) */}
                    {service.beforeAfterImage && (
                        <div>
                            <h3 className="text-2xl font-serif font-bold text-primary mb-6">Real Results</h3>
                            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 flex flex-col md:flex-row h-80">
                                <div className="md:w-1/2 relative">
                                    <img src={service.beforeAfterImage.before} alt="Before" className="w-full h-full object-cover" />
                                    <span className="absolute bottom-4 left-4 bg-black/60 text-white px-3 py-1 rounded text-sm">Before</span>
                                </div>
                                <div className="md:w-1/2 relative">
                                    <img src={service.beforeAfterImage.after} alt="After" className="w-full h-full object-cover" />
                                    <span className="absolute bottom-4 right-4 bg-accent text-white px-3 py-1 rounded text-sm">After</span>
                                </div>
                            </div>
                            <p className="text-center text-sm text-gray-500 mt-2 italic">{service.beforeAfterImage.label}</p>
                        </div>
                    )}

                    {/* FAQ */}
                    <div>
                        <h3 className="text-2xl font-serif font-bold text-primary mb-6">Frequently Asked Questions</h3>
                        <div className="space-y-4">
                            {service.faqs.map((faq, idx) => (
                                <div key={idx} className="bg-gray-50 p-6 rounded-xl">
                                    <h4 className="font-bold text-primary flex items-center gap-2 mb-2">
                                        <HelpCircle size={18} className="text-accent" /> {faq.question}
                                    </h4>
                                    <p className="text-gray-600 pl-7">{faq.answer}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

                {/* Right Sidebar (Sticky CTA) */}
                <div className="lg:col-span-4">
                    <div className="sticky top-28 space-y-8">
                        {/* Care Tips Box */}
                        <div className="bg-primary text-white p-8 rounded-2xl shadow-xl">
                            <h3 className="text-xl font-serif font-bold mb-4">Aftercare Tips</h3>
                            <ul className="space-y-3 text-gray-300 text-sm">
                                {service.aftercare.map((tip, i) => (
                                    <li key={i} className="flex items-start gap-2 border-b border-white/10 pb-2 last:border-0">
                                        <span>•</span> {tip}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Booking Box */}
                        <div id="book-now" className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 text-center">
                            <h3 className="text-2xl font-serif font-bold text-primary mb-2">Ready to book?</h3>
                            <p className="text-gray-600 mb-6 text-sm">Schedule your {service.title} at Elegant Dental Clinic today.</p>
                            
                            <div className="space-y-3">
                                <button onClick={() => window.dispatchEvent(new Event('open-appointment-modal'))} className="btn-book-appointment block w-full bg-accent hover:bg-orange-600 text-white py-3 rounded-lg font-bold transition-colors">
                                    Book Appointment
                                </button>
                                <a href="tel:+971509374577" className="block w-full border-2 border-primary text-primary hover:bg-primary hover:text-white py-3 rounded-lg font-bold transition-colors flex items-center justify-center gap-2">
                                    <Phone size={18} /> Call Us
                                </a>
                            </div>
                        </div>

                        {/* Brochure Box */}
                        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 text-center">
                            <h3 className="text-2xl font-serif font-bold text-primary mb-2">Clinic Brochure</h3>
                            <p className="text-gray-600 mb-6 text-sm">
                                View our full treatment brochure with all services and before after results.
                            </p>
                            <div className="space-y-3">
                                <a
                                    href={BROCHURE_URL}
                                    download
                                    className="block w-full bg-accent hover:bg-orange-600 text-white py-3 rounded-lg font-bold transition-colors flex items-center justify-center gap-2"
                                >
                                    <Download size={18} /> Download PDF
                                </a>
                                <a
                                    href={BROCHURE_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block w-full text-primary hover:text-accent font-bold py-3 rounded-lg flex items-center justify-center gap-2"
                                >
                                    <ExternalLink size={18} /> Open in browser
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
      </section>

      {/* Final CTA Strip */}
      <section className="bg-accent py-12 text-white text-center">
          <div className="container mx-auto px-4">
               <h2 className="text-2xl font-serif font-bold mb-4">Take the first step towards a healthy smile.</h2>
              <button onClick={() => window.dispatchEvent(new Event('open-appointment-modal'))} className="btn-book-appointment inline-block bg-white text-accent px-8 py-3 rounded-full font-bold hover:bg-gray-50 transition-colors shadow-lg">
                Contact Us Now
              </button>
          </div>
      </section>
    </div>
  );
};

export default ServicePage;