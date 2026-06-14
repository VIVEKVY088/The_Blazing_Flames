import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { useQuery } from '@tanstack/react-query';
import { Search, ArrowUpDown, Flame } from 'lucide-react';
import { menuApi } from '@/lib/api';
import { staggerContainer, staggerItem, pageTransition } from '@/animations/framerVariants';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import type { MenuItem } from '@/types';

const categories = ['All', 'Starter', 'Main', 'Dessert', 'Drink'];
const sortOptions = [
  { label: 'Default', value: '' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Popular First', value: 'popular' },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('');

  const { data: menuItems = [], isLoading } = useQuery({
    queryKey: ['menu'],
    queryFn: menuApi.getAll,
  });

  const filteredItems = menuItems
    .filter((item: MenuItem) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory.toLowerCase();
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a: MenuItem, b: MenuItem) => {
      switch (sortBy) {
        case 'price_asc': return a.price - b.price;
        case 'price_desc': return b.price - a.price;
        case 'popular': return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
        default: return 0;
      }
    });

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="enter"
      exit="exit"
      className="pt-24 pb-16 min-h-screen"
    >
      <Helmet>
        <title>Menu — The Blazing Flames | Fine Dining Jaipur</title>
        <meta name="description" content="Explore our curated menu featuring starters, mains, desserts, and drinks. Premium ingredients meet culinary mastery at The Blazing Flames, Jaipur." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="text-center mb-12"
        >
          <motion.span variants={staggerItem} className="text-accent font-accent text-lg tracking-widest uppercase">
            Explore
          </motion.span>
          <motion.h1
            variants={staggerItem}
            className="mt-4 text-4xl md:text-6xl font-heading font-bold text-warm-white"
          >
            Our{' '}
            <span className="text-gradient">Culinary Collection</span>
          </motion.h1>
          <motion.p
            variants={staggerItem}
            className="mt-4 text-warm-white/60 max-w-xl mx-auto"
          >
            Discover dishes crafted with passion, using the finest ingredients from around the world.
          </motion.p>
        </motion.div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8 items-center justify-between">
          {/* Search */}
          <div className="relative w-full lg:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-accent/60" />
            <input
              type="text"
              placeholder="Search dishes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-accent/20 rounded-xl py-3 pl-12 pr-4 text-warm-white placeholder:text-warm-white/30 focus:outline-none focus:border-accent/60 transition-colors"
            />
          </div>

          {/* Sort */}
          <div className="flex gap-2 w-full lg:w-auto">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white/5 border border-accent/20 rounded-xl py-3 px-4 text-warm-white text-sm focus:outline-none focus:border-accent/60 transition-colors cursor-pointer"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value} className="bg-charcoal">
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-accent text-charcoal shadow-lg shadow-accent/30'
                  : 'glass text-warm-white/70 hover:text-accent border border-accent/10'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="glass rounded-2xl overflow-hidden border border-accent/10">
                <div className="h-48 bg-accent/5 animate-pulse" />
                <div className="p-5 space-y-3">
                  <div className="h-5 bg-accent/10 rounded animate-pulse w-3/4" />
                  <div className="h-4 bg-accent/10 rounded animate-pulse w-1/2" />
                  <div className="h-3 bg-accent/10 rounded animate-pulse w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-warm-white/40 text-lg">No dishes found matching your criteria.</p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory + searchTerm}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {filteredItems.map((item: MenuItem, i: number) => (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -5 }}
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
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </motion.div>
  );
}