import { motion } from 'framer-motion';
import { MapPin, Clock, IndianRupee, UtensilsCrossed, Car, Bike, Truck } from 'lucide-react';
import { fadeInUp, staggerContainer, staggerItem } from '@/animations/framerVariants';

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-dark-gradient opacity-20" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span variants={staggerItem} className="text-accent font-accent text-lg tracking-widest uppercase">
            Visit Us
          </motion.span>
          <motion.h2
            variants={staggerItem}
            className="mt-4 text-3xl md:text-5xl font-heading font-bold text-warm-white"
          >
            Find Your{' '}
            <span className="text-gradient">Flavor Destination</span>
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden glass border border-accent/10 h-[400px] lg:h-full min-h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557.0!2d75.787!3d26.912!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDU0JzQzLjIiTiA3NcKwNDcnMTMuMiJF!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(0.8) invert(0.9)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="The Blazing Flames Location"
              className="w-full h-full"
            />
          </motion.div>

          {/* Info */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Address */}
            <motion.div variants={staggerItem} className="glass rounded-2xl p-6 border border-accent/10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-heading text-warm-white font-semibold mb-1">Address</h3>
                  <p className="text-warm-white/60 text-sm font-body">
                    Bharat Mata Chowk, Shri Krishna Vihar,<br />
                    Jaipur, Rajasthan 302012
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Hours & Price */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div variants={staggerItem} className="glass rounded-2xl p-6 border border-accent/10">
                <Clock className="w-6 h-6 text-accent mb-3" />
                <h3 className="font-heading text-warm-white font-semibold mb-1">Hours</h3>
                <p className="text-warm-white/60 text-sm font-body">
                  Opens daily<br />11:00 AM
                </p>
              </motion.div>
              <motion.div variants={staggerItem} className="glass rounded-2xl p-6 border border-accent/10">
                <IndianRupee className="w-6 h-6 text-accent mb-3" />
                <h3 className="font-heading text-warm-white font-semibold mb-1">Price</h3>
                <p className="text-warm-white/60 text-sm font-body">
                  ₹200–400<br />per person
                </p>
              </motion.div>
            </div>

            {/* Services */}
            <motion.div variants={staggerItem} className="glass rounded-2xl p-6 border border-accent/10">
              <h3 className="font-heading text-warm-white font-semibold mb-4">Services</h3>
              <div className="space-y-3">
                {[
                  { icon: UtensilsCrossed, text: 'Dine-in Experience', available: true },
                  { icon: Car, text: 'Drive-through', available: true },
                  { icon: Bike, text: 'Delivery', available: true },
                  { icon: Truck, text: 'Catering Events', available: true },
                ].map((service) => (
                  <div key={service.text} className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        service.available ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
                      }`}
                    >
                      <service.icon size={16} />
                    </div>
                    <span className="text-warm-white/70 text-sm font-body">{service.text}</span>
                    <span className="ml-auto text-xs text-green-400">✓ Available</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}