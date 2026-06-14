import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown, Star, UtensilsCrossed } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { animateHero } from '@/animations/gsapAnimations';
import { staggerContainer, staggerItem } from '@/animations/framerVariants';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;
    const ctx = animateHero(`#${heroRef.current.id}`);
    return () => {
      ctx.kill();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <div
        id={heroRef.current?.id || 'hero-anim'}
        ref={heroRef}
        className="hero-bg absolute inset-0"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80')`,
          }}
        />
        {/* Dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-charcoal" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-transparent" />
      </div>

      {/* Gold Particles */}
      <div className="hero-gold-particles absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-accent rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
              y: [0, -30, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* Spotlight Effect */}
      <div className="hero-spotlight absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-3xl animate-spotlight pointer-events-none" />

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-5xl mx-auto px-4 text-center"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {/* Logo Area */}
        <div className="hero-logo mb-8">
          <motion.div variants={staggerItem} className="inline-block">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full border-2 border-accent/30 flex items-center justify-center bg-primary/20 backdrop-blur-sm">
              <UtensilsCrossed className="w-8 h-8 text-accent" />
            </div>
          </motion.div>
        </div>

        {/* Info Card */}
        <motion.div
          variants={staggerItem}
          className="hero-subtext inline-flex items-center gap-6 px-6 py-3 rounded-full glass-gold mb-8"
        >
          <span className="flex items-center gap-1 text-accent">
            <Star className="w-4 h-4 fill-accent" /> 4.9
          </span>
          <span className="text-warm-white/70">270+ Reviews</span>
          <span className="text-warm-white/70">₹200–400/person</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={staggerItem}
          className="hero-headline text-4xl md:text-6xl lg:text-8xl font-heading font-bold text-warm-white leading-tight mb-6"
        >
          Where Every Meal{' '}
          <span className="text-gradient block md:inline">Becomes a Memory</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          variants={staggerItem}
          className="hero-subtext text-lg md:text-xl text-warm-white/60 font-accent italic max-w-2xl mx-auto mb-12"
        >
          The Blazing Flames — Fine Dining, Jaipur
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={staggerItem}
          className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            variant="gold"
            size="xl"
            onClick={() => {
              const el = document.getElementById('reservation');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-lg px-10"
          >
            Reserve a Table
          </Button>
          <Link to="/menu">
            <Button variant="outline" size="xl" className="text-lg">
              Explore Menu
            </Button>
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="hero-scroll-indicator absolute bottom-8 left-1/2 -translate-x-1/2"
        variants={staggerItem}
        initial="hidden"
        animate="visible"
      >
        <div className="flex flex-col items-center gap-2 text-warm-white/40">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown className="w-5 h-5 animate-scroll-down" />
        </div>
      </motion.div>
    </section>
  );
}