import { MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-brand-dark pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="bg-white/5 inline-block p-4 rounded-xl border border-white/10 mb-6">
              <div className="flex items-center gap-3">
                <div className="relative flex items-center justify-center w-8 h-8">
                  <MapPin className="text-white w-8 h-8 absolute z-10" strokeWidth={1.5} />
                  <div className="w-2.5 h-2.5 rounded-full bg-brand-gold absolute top-[8px] z-10"></div>
                </div>
                <div className="flex flex-col pt-1 text-white">
                  <span className="font-sans font-bold leading-none tracking-wide">KRISHNA</span>
                  <span className="font-sans font-medium text-[0.55rem] tracking-[0.2em] text-brand-gold leading-none mt-1 uppercase">Tour & Travels</span>
                </div>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed max-w-sm mb-6 text-sm">
              Your premium travel partner in Gujarat. Direct booking with an experienced individual driver for comfortable, safe, and reliable car tours across the state.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link to="/about" className="hover:text-brand-gold transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-brand-gold transition-colors">Contact Us</Link></li>
              <li><Link to="/review" className="hover:text-brand-gold transition-colors">Write a Review</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6">Legal</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link to="/terms-and-conditions" className="hover:text-brand-gold transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-brand-gold transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Krishna Tour & Travels. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed elegantly for Gujarat.</p>
        </div>
      </div>
    </footer>
  );
}
