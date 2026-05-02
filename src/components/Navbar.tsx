import { motion } from 'motion/react';
import { MapPin, Car, Phone, MessageCircle, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10">
        <MapPin className="text-brand-navy w-9 h-9 sm:w-10 sm:h-10 absolute z-10" strokeWidth={1.5} />
        <div className="w-3 h-3 rounded-full bg-brand-gold absolute top-[10px] z-10"></div>
        <Car className="text-brand-navy w-5 h-5 absolute -right-3 bottom-0 bg-brand-light rounded-sm p-[2px] z-20" strokeWidth={2} />
      </div>
      <div className="flex flex-col pt-1 min-w-0">
        <span className="font-sans font-bold text-base sm:text-xl tracking-wide text-brand-navy leading-none">KRISHNA</span>
        <span className="font-sans font-medium text-[0.55rem] sm:text-[0.65rem] tracking-[0.18em] sm:tracking-[0.2em] text-brand-gold leading-none mt-1 uppercase">Tour & Travels</span>
      </div>
    </div>
  );
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (hash: string) => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/' + hash);
    } else {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled || location.pathname !== '/' ? 'bg-white shadow-lg py-3' : 'bg-white/95 backdrop-blur-sm py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="transform transition hover:scale-105" onClick={() => window.scrollTo(0, 0)}>
            <Logo />
          </Link>
          
          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6">
            <button onClick={() => handleNavClick('#about')} className="text-sm font-medium text-brand-navy hover:text-brand-gold transition-colors">About Me</button>
            <button onClick={() => handleNavClick('#services')} className="text-sm font-medium text-brand-navy hover:text-brand-gold transition-colors">Services</button>
            <Link to="/destinations" className="text-sm font-medium text-brand-navy hover:text-brand-gold transition-colors">Destinations</Link>
            <button onClick={() => handleNavClick('#vehicle')} className="text-sm font-medium text-brand-navy hover:text-brand-gold transition-colors">My Vehicle</button>
            <Link to="/review" className="text-sm font-medium text-brand-navy hover:text-brand-gold transition-colors">Write a Review</Link>
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-2 text-brand-navy">
              <Phone className="w-4 h-4 text-brand-gold" />
              <span className="font-semibold text-sm">+91 97237 82049</span>
            </div>
            <a href="https://wa.me/919723782049" target="_blank" rel="noreferrer" className="bg-[#25D366] text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-[#1ebd5c] transition-colors border border-transparent shadow-sm flex items-center gap-2">
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="lg:hidden text-brand-navy" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 flex flex-col py-4 px-4 gap-4"
        >
          <button onClick={() => handleNavClick('#about')} className="text-brand-navy font-medium p-2 text-left w-full">About Me</button>
          <button onClick={() => handleNavClick('#services')} className="text-brand-navy font-medium p-2 text-left w-full">Services</button>
          <Link to="/destinations" onClick={() => setMobileMenuOpen(false)} className="text-brand-navy font-medium p-2 text-left w-full">Destinations</Link>
          <button onClick={() => handleNavClick('#vehicle')} className="text-brand-navy font-medium p-2 text-left w-full">My Vehicle</button>
          <Link to="/review" onClick={() => setMobileMenuOpen(false)} className="text-brand-navy font-medium p-2 text-left w-full">Write a Review</Link>
          <div className="h-px bg-gray-100 w-full my-2"></div>
          <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="text-brand-navy font-medium p-2 text-left w-full text-center border rounded">Contact Page</Link>
          <a href="https://wa.me/919723782049" onClick={() => setMobileMenuOpen(false)} target="_blank" rel="noreferrer" className="bg-[#25D366] text-white text-center px-4 py-3 rounded-lg font-medium flex items-center justify-center gap-2">
            <MessageCircle className="w-5 h-5" />
            Chat on WhatsApp
          </a>
        </motion.div>
      )}
    </nav>
  );
}
