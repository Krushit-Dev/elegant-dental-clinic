import React from 'react';

type WhatsAppFloatingProps = {
  phone: string; // pass numeric string without spaces e.g., "+971509374577"
};

const WhatsAppFloating: React.FC<WhatsAppFloatingProps> = ({ phone }) => {
  const href = `https://wa.me/${phone.replace(/\D/g, '')}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed z-[9998] bottom-6 right-6 w-14 h-14 rounded-full bg-[#25D366] shadow-xl flex items-center justify-center hover:scale-105 transition-transform"
      style={{ boxShadow: '0 12px 28px rgba(0,0,0,0.25)' }}
    >
      <img
        src="/images/icon/WhatsApp_icon.png"
        alt="WhatsApp icon"
        className="w-7 h-7 object-contain"
        loading="lazy"
      />
    </a>
  );
};

export default WhatsAppFloating;

