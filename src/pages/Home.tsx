import { motion } from 'motion/react';
import { ShieldCheck, UserCheck, ChevronRight, BadgeCheck, CheckCircle2, Phone, Mail, MapPin, MessageCircle, Quote, Star, ChevronDown, Map, Navigation, Car, Clock } from 'lucide-react';
import { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useReviews } from '../hooks/useReviews';
import md5 from 'md5';

const destinations = [
  {
    name: 'Somnath Temple',
    region: 'Somnath',
    image: '/images/destinations/somnath-temple.jpg',
    desc: 'The eternal shrine of Lord Shiva.'
  },
  {
    name: 'Statue of Unity',
    region: 'Kevadia',
    image: '/images/destinations/statue-of-unity.jpg',
    desc: 'World\'s tallest statue, purely majestic.'
  },
  {
    name: 'Dwarkadhish Temple',
    region: 'Dwarka',
    image: '/images/destinations/dwarkadhish-temple.jpg',
    desc: 'The legendary kingdom of Lord Krishna.'
  },
  {
    name: 'Gir National Park',
    region: 'Sasan Gir',
    image: '/images/destinations/gir-national-park.jpg',
    desc: 'Home of the majestic Asiatic Lion.'
  }
];

type HomeDestination = typeof destinations[number];

function TopDestinationCard({ destination, index }: { destination: HomeDestination; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link
        to="/destinations"
        className="group relative rounded-2xl overflow-hidden aspect-[4/5] cursor-pointer block bg-brand-light shadow-sm"
      >
        <img
          src={destination.image}
          alt={destination.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/30 to-transparent flex flex-col justify-end p-6">
          <div className="flex items-center gap-2 text-brand-gold text-xs font-semibold uppercase tracking-widest mb-2">
            <MapPin className="w-4 h-4" />
            {destination.region}
          </div>
          <h3 className="text-xl font-serif text-white mb-2">{destination.name}</h3>
          <p className="text-gray-200 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
            {destination.desc}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}

const services = [
  { icon: <Map className="w-8 h-8 text-brand-gold" />, title: 'Local Sightseeing', desc: 'Explore the hidden gems of Gujarat with my extensive knowledge of local routes.' },
  { icon: <Navigation className="w-8 h-8 text-brand-gold" />, title: 'Outstation Travel', desc: 'Safe and comfortable long-distance journeys across all cities in Gujarat.' },
  { icon: <Car className="w-8 h-8 text-brand-gold" />, title: 'Airport Transfers', desc: 'Punctual pick-up and drop-off services to and from major airports in Gujarat.' },
  { icon: <Clock className="w-8 h-8 text-brand-gold" />, title: 'Flexible Timing', desc: 'As an independent driver, I offer flexible pickup and drop-off times suited to your schedule.' }
];

const faqs = [
  { q: "Do you provide cars for out-of-Gujarat travel?", a: "Our core services are focused exclusively within Gujarat. We specialize in providing the best local experience across all destinations within the state." },
  { q: "Are you an experienced driver?", a: "Yes! I personally have years of driving experience, hold a valid commercial license, and deeply know Gujarat's highways and every local route." },
  { q: "How can I book a ride?", a: "You can easily book a ride by calling us directly or messaging us on WhatsApp using the floating button on this site."}
];

export default function Home() {
  const { hash } = useLocation();
  const { topReviews } = useReviews();

  useEffect(() => {
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden flex items-center min-h-[90vh]">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2000&auto=format&fit=crop" 
            alt="Scenic road" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-navy/80 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="w-12 h-px bg-brand-gold"></div>
              <span className="text-brand-gold font-medium tracking-widest text-sm uppercase">Welcome to Gujarat</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-serif text-white leading-tight mb-6">
              Journey with <br/><span className="text-brand-gold italic">Comfort</span> & Style
            </h1>
            <p className="text-lg text-gray-200 mb-10 leading-relaxed font-light max-w-xl">
              Experience the rich heritage of Gujarat directly with me, Baraiya Alpesh. I provide a highly personalized, comfortable, and safe travel experience in my own well-maintained car across all cities in Gujarat.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="bg-brand-gold text-brand-navy px-8 py-4 rounded bg-opacity-90 hover:bg-opacity-100 transition-all font-semibold text-center flex items-center justify-center gap-2">
                Plan Your Trip <ChevronRight className="w-4 h-4" />
              </a>
              <a href="#vehicle" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded hover:bg-white/20 transition-all font-semibold text-center">
                See My Car
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <img 
                src="/images/car_image.jpeg" 
                alt="My Car" 
                className="w-full h-[560px] object-cover object-bottom rounded-2xl"
              />
              <div className="absolute -bottom-8 right-8 bg-brand-navy p-8 rounded-2xl shadow-xl hidden md:block">
                <div className="text-brand-gold text-4xl font-serif font-bold mb-2">10+</div>
                <div className="text-white text-sm tracking-wider uppercase">Years of<br/>Experience</div>
              </div>
            </motion.div>
            
            <motion.div
               initial={{ opacity: 0, x: 20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6 }}
            >
              <h2 className="text-brand-navy text-4xl font-serif mb-6">Hello, I am <span className="text-brand-gold italic">Baraiya Alpesh</span></h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Welcome to Krishna Tour & Travels! I believe that the journey is just as important as the destination. Based in Bhavnagar, Gujarat, I personally drive and manage all tours to provide an unmatched, personalized service.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                By booking with me directly, you avoid agency commissions and get a dedicated, experienced driver who cares about your comfort and safety. Whether you're visiting the Statue of Unity, Somnath, or Dwarka, I guarantee a smooth and memorable ride in my maintained car.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex gap-3">
                  <ShieldCheck className="w-6 h-6 text-brand-gold shrink-0" />
                  <div>
                    <h4 className="font-semibold text-brand-navy mb-1">Owner Driven</h4>
                    <p className="text-sm text-gray-500">Personal care and safe driving.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <UserCheck className="w-6 h-6 text-brand-gold shrink-0" />
                  <div>
                    <h4 className="font-semibold text-brand-navy mb-1">No Middlemen</h4>
                    <p className="text-sm text-gray-500">Direct booking & fair pricing.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-brand-gold font-medium tracking-widest text-sm uppercase mb-3 block">What We Offer</span>
            <h2 className="text-4xl font-serif text-brand-navy">Premium Travel Services</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((svc, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                key={i} 
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group"
              >
                <div className="bg-brand-light w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-navy transition-colors">
                  <div className="group-hover:scale-110 transition-transform">{svc.icon}</div>
                </div>
                <h3 className="text-xl font-semibold text-brand-navy mb-3">{svc.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm">{svc.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section id="destinations" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-2xl">
              <span className="text-brand-gold font-medium tracking-widest text-sm uppercase mb-3 block">Explore</span>
              <h2 className="text-4xl font-serif text-brand-navy">Top Destinations in Gujarat</h2>
            </div>
            <Link to="/destinations" className="mt-6 md:mt-0 bg-brand-navy text-white px-6 py-3 rounded-full font-medium hover:bg-brand-dark transition-colors flex items-center gap-2">
              View All Destinations
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {destinations.map((dest, i) => (
              <TopDestinationCard key={dest.name} destination={dest} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Driver Profile Section */}
      <section id="driver" className="py-24 bg-brand-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-brand-gold font-medium tracking-widest text-sm uppercase mb-3 block">Your Private Chauffeur</span>
              <h2 className="text-4xl font-serif mb-6">Baraiya Alpesh</h2>
              <p className="text-gray-300 mb-6 leading-relaxed text-lg">
                I am a passionate local driver based in Bhavnagar, Gujarat. Driving is not just my profession; it is my way of connecting people with the incredible culture, landscapes, and spirituality of Gujarat.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3">
                  <BadgeCheck className="w-6 h-6 text-brand-gold shrink-0" />
                  <span className="text-gray-200">Deep knowledge of all Gujarat highways and local roads</span>
                </li>
                <li className="flex items-center gap-3">
                  <BadgeCheck className="w-6 h-6 text-brand-gold shrink-0" />
                  <span className="text-gray-200">Fluent in Gujarati and Hindi, with good understanding of English</span>
                </li>
                <li className="flex items-center gap-3">
                  <BadgeCheck className="w-6 h-6 text-brand-gold shrink-0" />
                  <span className="text-gray-200">Polite, punctual, and highly family-friendly behavior</span>
                </li>
                <li className="flex items-center gap-3">
                  <BadgeCheck className="w-6 h-6 text-brand-gold shrink-0" />
                  <span className="text-gray-200">Always maintains the car in top condition for your comfort</span>
                </li>
              </ul>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
               <img 
                src="/images/driver-alpesh.jpeg" 
                alt="Portrait of driver" 
                className="w-full h-[500px] object-cover rounded-2xl border-4 border-brand-dark/50"
              />
              <div className="absolute top-6 -left-6 bg-brand-gold text-brand-navy p-6 rounded-2xl shadow-xl">
                <div className="font-bold text-xl mb-1 mt-1">Excellent</div>
                <div className="text-sm font-medium">Local Expertise</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vehicle Section */}
      <section id="vehicle" className="py-24 bg-white relative">
        <div className="absolute top-0 left-0 right-0 h-1/2 bg-brand-light z-0"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-brand-gold font-medium tracking-widest text-sm uppercase mb-3 block">My Vehicle</span>
            <h2 className="text-4xl font-serif text-brand-navy">Comfortable & Spacious</h2>
            <p className="text-gray-600 mt-4">I drive a well-maintained White Maruti Suzuki Ertiga, ensuring absolute comfort for your journeys.</p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden flex flex-col md:flex-row max-w-5xl mx-auto"
          >
            <div className="md:w-1/2 p-0 bg-gray-50 flex items-center justify-center overflow-hidden">
              <img 
                src="/images/car_image.jpeg" 
                alt="White Car GJ05RQ9407" 
                className="w-full h-full min-h-[400px] object-cover"
              />
            </div>
            <div className="md:w-1/2 p-6 sm:p-8 md:p-10 flex flex-col justify-center bg-white">
              <h3 className="text-3xl font-serif text-brand-navy mb-2">Maruti Suzuki Ertiga</h3>
              <p className="text-brand-gold font-bold text-xl tracking-wider mb-6">GJ-05-RQ-9407</p>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-light flex items-center justify-center text-brand-gold">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-brand-navy">Spacious Seating</p>
                    <p className="text-sm text-gray-500">Perfect for families & groups (Up to 6 guests)</p>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-light flex items-center justify-center text-brand-gold">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-brand-navy">Fully Air-Conditioned</p>
                    <p className="text-sm text-gray-500">Excellent cooling for all passengers</p>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-light flex items-center justify-center text-brand-gold">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-brand-navy">Immaculate Hygiene</p>
                    <p className="text-sm text-gray-500">Cleaned and sanitized daily</p>
                  </div>
                </li>
              </ul>
              
              <a href="https://wa.me/919723782049" target="_blank" rel="noreferrer" className="w-full text-center block bg-brand-navy text-white py-4 rounded-xl font-medium hover:bg-brand-dark transition-colors shadow-md">
                Book My Car
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      {topReviews.length > 0 && (
        <section id="testimonials" className="py-24 bg-brand-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16">
              <div className="max-w-xl text-center md:text-left mx-auto md:mx-0">
                <span className="text-brand-gold font-medium tracking-widest text-sm uppercase mb-3 block">Reviews</span>
                <h2 className="text-4xl font-serif text-brand-navy">What Our Travelers Say</h2>
              </div>
              <div className="mt-6 md:mt-0 mx-auto md:mx-0">
                <Link to="/review" className="bg-white text-brand-navy px-6 py-3 rounded-full font-medium hover:bg-gray-50 transition-colors border border-gray-200 shadow-sm flex items-center gap-2">
                  <Star className="w-4 h-4 fill-brand-gold text-brand-gold" />
                  Write a Review
                </Link>
              </div>
            </div>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                visible: {
                  transition: {
                    staggerChildren: 0.15
                  }
                }
              }}
              className="grid md:grid-cols-3 gap-8"
            >
              {topReviews.map((t, i) => (
                <motion.div 
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } }
                  }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  key={t.id || i} 
                  className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full hover:shadow-xl transition-shadow duration-300"
                >
                  <Quote className="w-10 h-10 text-brand-gold/20 mb-6 shrink-0" />
                  <div className="flex text-brand-gold mb-4">
                    {[...Array(t.rating)].map((_, idx) => <Star key={idx} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-gray-600 mb-8 italic flex-grow leading-relaxed">"{t.content}"</p>
                  <div className="flex items-center gap-4 pt-4 border-t border-gray-50">
                    <img 
                      src={t.email ? `https://www.gravatar.com/avatar/${md5(t.email.toLowerCase().trim())}?d=identicon` : `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=random&color=fff&size=100`} 
                      alt={t.name}
                      className="w-12 h-12 rounded-full object-cover shadow-sm bg-gray-100"
                    />
                    <div>
                      <p className="font-bold text-brand-navy leading-tight mb-0.5">{t.name}</p>
                      <p className="text-xs text-gray-500 uppercase tracking-widest">
                        {t.createdAt ? new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(t.createdAt)) : 'Traveler'}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section id="faq" className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-brand-navy mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-600">Everything you need to know about booking with us.</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-brand-light rounded-xl overflow-hidden [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex items-center justify-between p-6 cursor-pointer font-medium text-brand-navy">
                  {faq.q}
                  <ChevronDown className="w-5 h-5 transition-transform group-open:-rotate-180 text-brand-gold" />
                </summary>
                <div className="p-6 pt-0 text-gray-600 leading-relaxed text-sm border-t border-gray-200/50 mt-2">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Contact Section */}
      <section id="contact" className="py-24 bg-brand-navy relative overflow-hidden select-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-dark/50 -skew-x-12 transform origin-top translate-x-32 hidden lg:block"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-brand-gold font-medium tracking-widest text-sm uppercase mb-4 block">Get in Touch</span>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Ready to Travel Across Gujarat?</h2>
          <p className="text-gray-300 mb-10 leading-relaxed max-w-2xl mx-auto text-lg">
            Whether you need a car for a day trip or a complete tour package across Gujarat, we are just a message away. Fast bookings, reliable service, and memories that last a lifetime.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-brand-dark/50 backdrop-blur border border-white/10 p-6 rounded-2xl flex flex-col items-center">
              <Phone className="w-8 h-8 text-brand-gold mb-3" />
              <p className="text-sm text-gray-400 mb-1">Call Us 24/7</p>
              <p className="font-semibold text-white text-lg">+91 97237 82049</p>
            </div>
            <div className="bg-brand-dark/50 backdrop-blur border border-white/10 p-6 rounded-2xl flex flex-col items-center">
              <Mail className="w-8 h-8 text-brand-gold mb-3" />
              <p className="text-sm text-gray-400 mb-1">Email Address</p>
              <p className="font-semibold text-white text-sm break-all">baraiyaalpesh55479<br/>@gmail.com</p>
            </div>
            <div className="bg-brand-dark/50 backdrop-blur border border-white/10 p-6 rounded-2xl flex flex-col items-center">
              <MapPin className="w-8 h-8 text-brand-gold mb-3" />
              <p className="text-sm text-gray-400 mb-1">Office Location</p>
              <p className="font-semibold text-white text-lg">Bhavnagar, Gujarat</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://wa.me/919723782049" target="_blank" rel="noreferrer" className="bg-[#25D366] text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-[#1ebd5c] transition-colors flex items-center justify-center gap-3 shadow-lg">
              <MessageCircle className="w-6 h-6" />
              Chat on WhatsApp
            </a>
            <a href="tel:+919723782049" className="bg-white text-brand-navy px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-colors flex items-center justify-center gap-3 shadow-lg">
              <Phone className="w-6 h-6" />
              Call Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
