import React, { useState, useRef } from 'react';
import { Menu, X, Calendar, ChevronDown, ChevronRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { SERVICE_CATEGORIES } from '../serviceData';

type HeaderProps = {
  onOpenAppointment?: () => void;
};

const NAV_LINKS = [
  { label: 'About', href: '/about', isRoute: true },
  { label: 'Services', href: '/#services', isMega: true },
  { label: 'Before & After', href: '/before-after', isRoute: true },
  { label: 'Pediatric Care', href: '/#pediatric' },
  { label: 'Testimonials', href: '/#testimonials' },
  { label: 'Contact', href: '/contact', isRoute: true },
];

const Header: React.FC<HeaderProps> = ({ onOpenAppointment }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false); // Mobile toggle
  const [isDesktopServicesHover, setIsDesktopServicesHover] = useState(false); // Desktop hover
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const location = useLocation();

  // Helper to handle hash scroll when on different pages
  const handleNavClick = () => {
    setIsOpen(false);
    setIsServicesOpen(false);
  };

  const handleMouseEnter = (isMega: boolean) => {
    if (!isMega) return;
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsDesktopServicesHover(true);
  };

  const handleMouseLeave = (isMega: boolean) => {
    if (!isMega) return;
    timeoutRef.current = setTimeout(() => {
      setIsDesktopServicesHover(false);
    }, 200); // 200ms delay makes it feel "sticky"
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex justify-between items-center h-24">
          
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/images/logo/Elegant Dental Clinic-logo.webp"
              alt="Elegant Dental Clinic logo"
              className="h-16 w-auto object-contain drop-shadow-sm"
              loading="lazy"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8 h-full">
            {NAV_LINKS.map((link) => (
              <div 
                key={link.label} 
                className="relative h-full flex items-center"
                onMouseEnter={() => handleMouseEnter(!!link.isMega)}
                onMouseLeave={() => handleMouseLeave(!!link.isMega)}
              >
                {link.isMega ? (
                  <button className="text-sm font-medium text-gray-700 hover:text-accent transition-colors flex items-center gap-1 focus:outline-none h-full border-b-2 border-transparent hover:border-accent">
                    {link.label} <ChevronDown size={14} />
                  </button>
                ) : link.isRoute ? (
                  <Link
                    to={link.href}
                    className="text-sm font-medium text-gray-700 hover:text-accent transition-colors h-full flex items-center border-b-2 border-transparent hover:border-accent"
                    onClick={handleNavClick}
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a 
                    href={link.href} 
                    className="text-sm font-medium text-gray-700 hover:text-accent transition-colors h-full flex items-center border-b-2 border-transparent hover:border-accent"
                  >
                    {link.label}
                  </a>
                )}

                {/* Mega Menu Dropdown */}
                {link.isMega && isDesktopServicesHover && (
                    <div 
                        className="absolute top-full left-1/2 transform -translate-x-1/2 w-[900px] bg-white shadow-xl border-t-2 border-accent rounded-b-xl p-8 grid grid-cols-3 gap-8 animate-in fade-in slide-in-from-top-2 duration-200 cursor-default"
                        onMouseEnter={() => handleMouseEnter(true)}
                        onMouseLeave={() => handleMouseLeave(true)}
                    >
                        {SERVICE_CATEGORIES.map((category, idx) => (
                            <div key={idx}>
                                <h4 className="font-serif font-bold text-primary mb-4 border-b border-gray-100 pb-2 uppercase tracking-wider text-sm flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                                    {category.title}
                                </h4>
                                <ul className="space-y-2">
                                    {category.services.map((service, sIdx) => (
                                        <li key={sIdx}>
                                            <Link 
                                                to={`/services/${service.slug}`}
                                                className="text-gray-600 hover:text-accent hover:pl-1 transition-all text-sm block py-1"
                                                onClick={() => setIsDesktopServicesHover(false)}
                                            >
                                                {service.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                )}
              </div>
            ))}
            <button 
              onClick={() => onOpenAppointment?.()}
              className="btn-book-appointment bg-accent hover:bg-orange-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-md hover:shadow-lg flex items-center gap-2"
            >
              <Calendar size={16} />
              Book Appointment
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="lg:hidden text-primary p-2 focus:outline-none"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 absolute w-full shadow-xl max-h-[90vh] overflow-y-auto">
          <div className="flex flex-col p-4 space-y-2">
            {NAV_LINKS.map((link) => (
              <div key={link.label}>
                  {link.isMega ? (
                      <div className="border-b border-gray-50">
                          <button 
                              onClick={() => setIsServicesOpen(!isServicesOpen)}
                              className="w-full flex justify-between items-center text-lg font-medium text-gray-800 py-3"
                          >
                              {link.label}
                              <ChevronRight size={20} className={`transform transition-transform ${isServicesOpen ? 'rotate-90' : ''}`} />
                          </button>
                          
                          {/* Mobile Mega Menu Accordion */}
                          {isServicesOpen && (
                              <div className="bg-gray-50 px-4 py-2 space-y-6 mb-2">
                                  {SERVICE_CATEGORIES.map((category, idx) => (
                                      <div key={idx}>
                                          <h5 className="font-bold text-sm text-accent uppercase mb-2">{category.title}</h5>
                                          <ul className="space-y-2 border-l-2 border-gray-200 pl-3">
                                              {category.services.map((service, sIdx) => (
                                                  <li key={sIdx}>
                                                      <Link 
                                                          to={`/services/${service.slug}`}
                                                          className="block text-gray-600 py-1 text-sm"
                                                          onClick={handleNavClick}
                                                      >
                                                          {service.label}
                                                      </Link>
                                                  </li>
                                              ))}
                                          </ul>
                                      </div>
                                  ))}
                              </div>
                          )}
                      </div>
                  ) : link.isRoute ? (
                    <Link 
                      to={link.href} 
                      onClick={handleNavClick}
                      className="block text-lg font-medium text-gray-800 py-3 border-b border-gray-50"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a 
                      href={link.href} 
                      onClick={handleNavClick}
                      className="block text-lg font-medium text-gray-800 py-3 border-b border-gray-50"
                    >
                      {link.label}
                    </a>
                  )}
              </div>
            ))}
            <button 
              onClick={() => { handleNavClick(); onOpenAppointment?.(); }}
              className="btn-book-appointment bg-accent text-white py-3 rounded-lg text-center font-bold shadow-md mt-4"
            >
              Book Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;