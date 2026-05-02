import { ShieldCheck, UserCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-gold font-medium tracking-widest text-sm uppercase mb-3 block">About Me</span>
          <h1 className="text-4xl md:text-5xl font-serif text-brand-navy">Your Trusted Partner for Gujarat Travel</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <img 
              src="/images/car_image.jpeg" 
              alt="My Car" 
              className="w-full h-[500px] object-cover rounded-2xl"
            />
            <div className="absolute -bottom-8 -right-8 bg-brand-navy p-8 rounded-2xl shadow-xl hidden md:block">
              <div className="text-brand-gold text-4xl font-serif font-bold mb-2">10+</div>
              <div className="text-white text-sm tracking-wider uppercase">Years of<br/>Experience</div>
            </div>
          </motion.div>
          
          <motion.div
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.6 }}
          >
            <h2 className="text-brand-navy text-3xl font-serif mb-6">Hello, I am <span className="text-brand-gold italic">Baraiya Alpesh</span></h2>
            <p className="text-gray-600 mb-6 leading-relaxed text-lg">
              Welcome to Krishna Tour & Travels! I believe that the journey is just as important as the destination. Based right here in Bhavnagar, Gujarat, I personally drive and manage all tours to provide an unmatched, personalized service for you and your family.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed text-lg">
              Driving isn't just my job, it's my passion. Over the last decade, I have driven thousands of kilometers across Gujarat. Whether you're seeking blessings at the Somnath Temple, marveling at the Statue of Unity, or going on a business trip, I know the best routes, the best places to eat, and how to get you there safely.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex gap-3 bg-brand-light p-4 rounded-xl">
                <ShieldCheck className="w-8 h-8 text-brand-gold shrink-0" />
                <div>
                  <h4 className="font-semibold text-brand-navy mb-1">Owner Driven</h4>
                  <p className="text-sm text-gray-500">I own and drive the car myself, ensuring top quality.</p>
                </div>
              </div>
              <div className="flex gap-3 bg-brand-light p-4 rounded-xl">
                <UserCheck className="w-8 h-8 text-brand-gold shrink-0" />
                <div>
                  <h4 className="font-semibold text-brand-navy mb-1">No Middlemen</h4>
                  <p className="text-sm text-gray-500">Book directly with me. Fair pricing without agency cuts.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
