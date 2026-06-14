import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { Star, Users, Utensils, Heart } from 'lucide-react';
import { fadeInLeft, fadeInRight, staggerContainer, staggerItem } from '@/animations/framerVariants';
import { animateCounters, animateStagger } from '@/animations/gsapAnimations';

const stats = [
  { icon: Star, value: 4.9, suffix: '★', label: 'Average Rating' },
  { icon: Users, value: 5000, suffix: '+', label: 'Happy Guests' },
  { icon: Utensils, value: 50, suffix: '+', label: 'Signature Dishes' },
  { icon: Heart, value: 270, suffix: '+', label: '5-Star Reviews' },
];

const storyBlocks = [
  {
    icon: '🍽',
    title: 'Chef Story',
    text: 'Our head chef brings 20+ years of culinary expertise from Michelin-starred kitchens across India and Europe.',
  },
  {
    icon: '🏛',
    title: 'Restaurant History',
    text: 'Founded in 2020, The Blazing Flames has quickly become Jaipur premier destination for fine dining.',
  },
  {
    icon: '🌿',
    title: 'Premium Ingredients',
    text: 'We source the finest local and imported ingredients, ensuring every dish is a masterpiece of flavor.',
  },
  {
    icon: '💎',
    title: 'Hospitality',
    text: 'Our trained staff provides impeccable service, making every guest feel like royalty.',
  },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    animateStagger('#about', '.story-block');
    animateCounters('#about', [
      { element: '#stat-0', value: 4.9 },
      { element: '#stat-1', value: 5000 },
      { element: '#stat-2', value: 50 },
      { element: '#stat-3', value: 270 },
    ]);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-dark-gradient opacity-30" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span variants={staggerItem} className="text-accent font-accent text-lg tracking-widest uppercase">
            Our Story
          </motion.span>
          <motion.h2
            variants={staggerItem}
            className="mt-4 text-3xl md:text-5xl font-heading font-bold text-warm-white"
          >
            Experience the{' '}
            <span className="text-gradient">Art of Dining</span>
          </motion.h2>
          <motion.p
            variants={staggerItem}
            className="mt-4 text-warm-white/60 max-w-2xl mx-auto font-body"
          >
            Discover the passion, craftsmanship, and dedication that makes The Blazing Flames
            a culinary destination unlike any other in Jaipur.
          </motion.p>
        </motion.div>

        {/* Stats Counters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl glass-gold flex items-center justify-center">
                <stat.icon className="w-7 h-7 text-accent" />
              </div>
              <div className="text-3xl md:text-4xl font-heading font-bold text-gradient">
                <span id={`stat-${index}`}>{stat.value}</span>
                {stat.suffix}
              </div>
              <div className="text-sm text-warm-white/50 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Story Blocks - Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl group">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80"
                alt="Restaurant interior"
                className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="glass p-4 rounded-xl">
                  <p className="text-warm-white text-sm font-accent italic">
                    "Every dish tells a story of passion, tradition, and innovation."
                  </p>
                  <p className="text-accent text-xs mt-2">— Chef's Philosophy</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Story Content */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {storyBlocks.map((block, i) => (
              <motion.div
                key={block.title}
                className="story-block glass rounded-xl p-6 hover:bg-white/5 transition-colors duration-300 group"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex items-start gap-4">
                  <span className="text-2xl">{block.icon}</span>
                  <div>
                    <h3 className="font-heading text-lg text-warm-white font-semibold group-hover:text-accent transition-colors">
                      {block.title}
                    </h3>
                    <p className="text-warm-white/60 text-sm mt-1 font-body">
                      {block.text}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}