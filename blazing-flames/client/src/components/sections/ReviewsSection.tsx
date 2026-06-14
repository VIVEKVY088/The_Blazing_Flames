import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { reviewApi } from '@/lib/api';
import { staggerContainer, staggerItem } from '@/animations/framerVariants';
import { getInitials } from '@/lib/utils';
import type { Review } from '@/types';

export default function ReviewsSection() {
  const { data: reviews = [] } = useQuery({
    queryKey: ['reviews'],
    queryFn: reviewApi.getAll,
  });

  const displayReviews = reviews.slice(0, 8);

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-dark-gradient opacity-30" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span variants={staggerItem} className="text-accent font-accent text-lg tracking-widest uppercase">
            Testimonials
          </motion.span>
          <motion.h2
            variants={staggerItem}
            className="mt-4 text-3xl md:text-5xl font-heading font-bold text-warm-white"
          >
            What Our{' '}
            <span className="text-gradient">Guests Say</span>
          </motion.h2>
        </motion.div>

        {/* Reviews Grid */}
        {displayReviews.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 border border-accent/10"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-accent/20 animate-pulse" />
                  <div className="space-y-2 flex-1">
                    <div className="h-4 bg-accent/10 rounded animate-pulse w-3/4" />
                    <div className="h-3 bg-accent/10 rounded animate-pulse w-1/2" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-3 bg-accent/10 rounded animate-pulse w-full" />
                  <div className="h-3 bg-accent/10 rounded animate-pulse w-5/6" />
                  <div className="h-3 bg-accent/10 rounded animate-pulse w-4/6" />
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayReviews.map((review: Review, i: number) => (
              <motion.div
                key={review._id}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass rounded-2xl p-6 border border-accent/10 hover:border-accent/30 transition-all duration-500 group"
              >
                {/* Avatar & Name */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-accent-light flex items-center justify-center text-charcoal font-bold text-sm">
                    {getInitials(review.customerName)}
                  </div>
                  <div>
                    <h3 className="font-heading text-warm-white font-semibold text-sm">
                      {review.customerName}
                    </h3>
                    <div className="flex gap-0.5 mt-1">
                      {[...Array(5)].map((_, s) => (
                        <Star
                          key={s}
                          size={12}
                          className={s < review.rating ? 'fill-accent text-accent' : 'text-accent/20'}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Review Text */}
                <p className="text-warm-white/60 text-sm leading-relaxed font-body">
                  "{review.comment}"
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}