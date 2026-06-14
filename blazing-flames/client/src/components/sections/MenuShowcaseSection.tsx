import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';
import { menuApi } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { staggerContainer, staggerItem } from '@/animations/framerVariants';
import { horizontalScrollSection } from '@/animations/gsapAnimations';
import { formatPrice } from '@/lib/utils';
import type { MenuItem } from '@/types';

const categories = ['All', 'Starter', 'Main', 'Dessert', 'Drink'] as const;

export default function MenuShowcaseSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const { data: menuItems = [] } = useQuery({
    queryKey: ['menu'],
    queryFn: menuApi.getAll,
  });

  const filteredItems = menuItems.filter((item: MenuItem) => {
    if (activeCategory === 'All') return true;
    return item.category === activeCategory.toLowerCase();
  });

  useEffect(() => {
    if (scrollContainerRef.current && filteredItems.length > 0) {
      // GSAP horizontal scroll will be initialized if needed
    }
  }, [filteredItems]);

  return (
    <section id="menu-showcase" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-dark-gradient opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-12"
        >
          <motion.span variants={staggerItem} className="text-accent font-accent text-lg tracking-widest uppercase">
            Signature Menu
          </motion.span>
          <motion.h2
            variants={staggerItem}
            className="mt-4 text-3xl md:text-5xl font-heading font-bold text-warm-white"
          >
            Curated for the{' '}
            <span className="text-gradient">Discerning Palate</span>
          </motion.h2>
          <motion.p
            variants={staggerItem}
            className="mt-4 text-warm-white/60 max-w-xl mx-auto"
          >
            From traditional Indian flavors to contemporary fusion, each dish is crafted to perfection.
          </motion.p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat, i) => (
            <motion.button
              key={cat}
              variants={staggerItem}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-accent text-charcoal shadow-lg shadow-accent/30'
                  : 'glass text-warm-white/70 hover:text-accent hover:border-accent/50'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.slice(0, 8).map((item: MenuItem, i: number) => (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-2xl glass border border-accent/5 hover:border-accent/30 transition-all duration-500"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80'}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
                {item.isPopular && (
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-accent/90 text-charcoal text-xs font-semibold flex items-center gap-1">
                    <Flame size={12} /> Most Ordered
                  </div>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-heading text-lg text-warm-white font-semibold group-hover:text-accent transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-accent font-heading font-bold whitespace-nowrap ml-2">
                    {formatPrice(item.price)}
                  </span>
                </div>
                <p className="text-warm-white/50 text-sm line-clamp-2">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View Full Menu CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link to="/menu">
            <Button variant="gold" size="lg">
              View Full Menu
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}