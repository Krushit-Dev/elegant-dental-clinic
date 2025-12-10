import React from 'react';
import { CONTACT_INFO } from '../constants';
import { Facebook, Instagram } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../serviceData';
import { BROCHURE_URL } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-gray-300 py-12 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-4 lg:grid-cols-5 gap-8 mb-8">
          
          <div>
            <img
              src="/images/logo/Elegant Dental Clinic-logo.webp"
              alt="Elegant Dental Clinic logo"
              className="h-16 w-auto object-contain mb-4 drop-shadow-sm"
              loading="lazy"
            />
            <p className="text-sm text-gray-400 mb-6 max-w-xs">
              Bridging gaps in dentistry and providing affordable, effective quality services for our community.
            </p>

            <div className="flex gap-4">
                <a href="#" className="hover:text-accent transition-colors"><Facebook size={20} /></a>
                <a href="#" className="hover:text-accent transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Contact</h4>
            <p className="text-sm mb-2 max-w-xs">{CONTACT_INFO.address}</p>
            <p className="text-sm text-accent font-semibold">{CONTACT_INFO.phone1}</p>
            <p className="text-sm text-accent font-semibold">{CONTACT_INFO.phone2}</p>
            <a href={`mailto:${CONTACT_INFO.email}`} className="text-sm text-accent font-semibold hover:underline">
              {CONTACT_INFO.email}
            </a>
            <div className="mt-3">
              <a
                href={BROCHURE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-300 hover:text-accent underline"
              >
                Download Brochure (PDF)
              </a>
            </div>
          </div>

          {(() => {
            const services = SERVICE_CATEGORIES.flatMap((cat) => cat.services);
            const colCount = 3;
            const size = Math.ceil(services.length / colCount);
            const columns = Array.from({ length: colCount }, (_, i) =>
              services.slice(i * size, (i + 1) * size)
            );
            return columns.map((col, idx) => (
              <div key={idx}>
                {idx === 0 && <h4 className="text-white font-bold mb-4">Services</h4>}
                <ul className="space-y-2 text-sm text-gray-300">
                  {col.map((service) => (
                    <li key={service.slug} className="leading-relaxed">
                      <a
                        href={`/services/${service.slug}`}
                        className="hover:text-accent transition-colors"
                      >
                        {service.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ));
          })()}


        </div>
        <div className="border-t border-white/10 pt-8 text-center text-xs text-gray-500">
            © {new Date().getFullYear()} Elegant Dental Clinic LLC. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;