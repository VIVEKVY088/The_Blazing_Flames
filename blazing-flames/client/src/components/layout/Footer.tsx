import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Footer() {
  return (
    <footer className="relative bg-charcoal border-t border-accent/10">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/5 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <span className="text-2xl font-heading font-bold text-gradient">The Blazing Flames</span>
            <p className="text-warm-white/60 text-sm leading-relaxed font-body">
              Where every meal becomes a memory. Experience fine dining at its finest in the heart of Jaipur.
            </p>
            <div className="flex space-x-3 pt-2">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full border border-accent/20 flex items-center justify-center text-accent/60 hover:text-accent hover:border-accent/60 transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <h3 className="font-heading text-lg text-warm-white font-semibold">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', href: '/' },
                { name: 'Menu', href: '/menu' },
                { name: 'About Us', href: '/#about' },
                { name: 'Contact', href: '/#contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-warm-white/60 hover:text-accent text-sm transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <h3 className="font-heading text-lg text-warm-white font-semibold">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-warm-white/60 text-sm">
                <MapPin size={16} className="text-accent mt-1 shrink-0" />
                <span>
                  Bharat Mata Chowk, Shri Krishna Vihar,<br />
                  Jaipur, Rajasthan 302012
                </span>
              </li>
              <li className="flex items-center space-x-3 text-warm-white/60 text-sm">
                <Clock size={16} className="text-accent shrink-0" />
                <span>Opens daily: 11:00 AM</span>
              </li>
              <li className="flex items-center space-x-3 text-warm-white/60 text-sm">
                <Phone size={16} className="text-accent shrink-0" />
                <span>+91 123 456 7890</span>
              </li>
              <li className="flex items-center space-x-3 text-warm-white/60 text-sm">
                <Mail size={16} className="text-accent shrink-0" />
                <span>info@blazingflames.com</span>
              </li>
            </ul>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="space-y-4"
          >
            <h3 className="font-heading text-lg text-warm-white font-semibold">Reserve a Table</h3>
            <p className="text-warm-white/60 text-sm">
              Book your table now and experience culinary excellence.
            </p>
            <Button
              variant="gold"
              size="lg"
              className="w-full"
              onClick={() => {
                const el = document.getElementById('reservation');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <Phone className="w-4 h-4 mr-2" />
              Book Now
            </Button>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="text-xs px-3 py-1 rounded-full border border-accent/20 text-accent/70">
                Dine-in ✓
              </span>
              <span className="text-xs px-3 py-1 rounded-full border border-accent/20 text-accent/70">
                Drive-through ✓
              </span>
              <span className="text-xs px-3 py-1 rounded-full border border-accent/20 text-accent/70">
                Delivery ✓
              </span>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-accent/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-warm-white/40 text-xs">
            © {new Date().getFullYear()} The Blazing Flames. All rights reserved.
          </p>
          <div className="flex space-x-6 text-xs text-warm-white/40">
            <span className="text-accent/60">₹200–400/person</span>
            <span className="text-accent/60">4.9 ★ Rating</span>
          </div>
        </div>
      </div>
    </footer>
  );
}