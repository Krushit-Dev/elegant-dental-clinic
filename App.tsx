import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/Home';
import ServicePage from './components/ServicePage';
import Footer from './components/Footer';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import BeforeAfterPage from './components/BeforeAfterPage';
import AppointmentModal from './components/AppointmentModal';
import WhatsAppFloating from './components/WhatsAppFloating';

// Scroll to hash handling for internal links
const ScrollToHash = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        // Little timeout to ensure page is rendered
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [hash]);

  return null;
};

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Attach click handlers to any .btn-book-appointment elements
  useEffect(() => {
    const handleClick = (e: Event) => {
      e.preventDefault();
      setIsModalOpen(true);
    };
    const buttons = Array.from(document.querySelectorAll('.btn-book-appointment'));
    buttons.forEach((btn) => btn.addEventListener('click', handleClick));

    const openFromEvent = () => setIsModalOpen(true);
    window.addEventListener('open-appointment-modal', openFromEvent);

    return () => {
      buttons.forEach((btn) => btn.removeEventListener('click', handleClick));
      window.removeEventListener('open-appointment-modal', openFromEvent);
    };
  }, []);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-accent selection:text-white scroll-smooth">
        <ScrollToHash />
        <Header onOpenAppointment={() => setIsModalOpen(true)} />
        <main>
          <Routes>
            <Route path="/" element={<Home onOpenAppointment={() => setIsModalOpen(true)} />} />
            <Route path="/services/:slug" element={<ServicePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/before-after" element={<BeforeAfterPage />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppFloating phone="+971509374577" />
        <AppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </div>
    </BrowserRouter>
  );
}

export default App;