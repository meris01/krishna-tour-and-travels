import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-32 pb-24 bg-brand-light min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-gold font-medium tracking-widest text-sm uppercase mb-3 block">Contact Us</span>
          <h1 className="text-4xl md:text-5xl font-serif text-brand-navy">We'd Love to Hear From You</h1>
          <p className="text-gray-600 mt-4 text-lg">
            Have questions about a trip, want a quote, or ready to book? Reach out directly.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Details */}
          <div className="bg-brand-navy rounded-3xl p-10 text-white shadow-xl relative overflow-hidden">
             {/* Decorative Background Element */}
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-brand-gold rounded-full blur-[80px] opacity-20"></div>

            <h2 className="text-3xl font-serif mb-8 relative z-10">Get in Touch</h2>
            
            <div className="space-y-8 relative z-10 text-lg">
              <div className="flex items-start gap-4">
                <Phone className="w-8 h-8 text-brand-gold shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400 text-sm mb-1 uppercase tracking-wider">Phone</p>
                  <a href="tel:+919723782049" className="hover:text-brand-gold font-medium transition-colors block">+91 97237 82049</a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Mail className="w-8 h-8 text-brand-gold shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400 text-sm mb-1 uppercase tracking-wider">Email</p>
                  <a href="mailto:baraiyaalpesh55479@gmail.com" className="hover:text-brand-gold font-medium transition-colors block break-all">baraiyaalpesh55479@gmail.com</a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <MapPin className="w-8 h-8 text-brand-gold shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400 text-sm mb-1 uppercase tracking-wider">Location</p>
                  <p className="font-medium">Bhavnagar, Gujarat, India</p>
                </div>
              </div>
            </div>

            <div className="mt-12 relative z-10">
              <a href="https://wa.me/919723782049" target="_blank" rel="noreferrer" className="w-full bg-[#25D366] text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-3 shadow-lg hover:bg-[#1ebd5c] transition-colors">
                <MessageCircle className="w-6 h-6" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Contact FAQ / Info */}
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-center">
            <h3 className="text-2xl font-serif text-brand-navy mb-6">Why Book Direct?</h3>
            <ul className="space-y-4 text-gray-600">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-brand-gold mt-2 shrink-0"></div>
                <p><strong>Instant Confirmation:</strong> When you call or WhatsApp, you speak directly with the driver. No waiting for agency approvals.</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-brand-gold mt-2 shrink-0"></div>
                <p><strong>No Hidden Fees:</strong> Pricing is transparent up-front. No surprise agency commissions added later.</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-brand-gold mt-2 shrink-0"></div>
                <p><strong>Customizable Itineraries:</strong> Have a specific spot in mind? Let us know and we'll adjust the route on the fly.</p>
              </li>
            </ul>

            <div className="mt-8 p-6 bg-brand-light rounded-xl border border-gray-200">
              <p className="text-sm text-gray-500 italic">"The fastest way to book is via WhatsApp. Feel free to list your passenger count, travel dates, and destinations, and I will reply promptly with a quote!"</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
