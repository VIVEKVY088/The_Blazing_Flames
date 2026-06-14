import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { pageTransition } from '@/animations/framerVariants';

const HeroSection = lazy(() => import('@/components/sections/HeroSection'));
const AboutSection = lazy(() => import('@/components/sections/AboutSection'));
const MenuShowcaseSection = lazy(() => import('@/components/sections/MenuShowcaseSection'));
const ReviewsSection = lazy(() => import('@/components/sections/ReviewsSection'));
const ReservationSection = lazy(() => import('@/components/sections/ReservationSection'));
const ContactSection = lazy(() => import('@/components/sections/ContactSection'));

function SectionFallback() {
  return (
    <div className="min-h-[400px] flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export default function Home() {
  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="enter"
      exit="exit"
    >
      <Helmet>
        <title>The Blazing Flames — Best Restaurant in Jaipur | Fine Dining</title>
        <meta name="description" content="Experience fine dining at The Blazing Flames, Jaipur. Award-winning cuisine, premium ingredients, and unforgettable dining experiences. Reserve your table today!" />
        <meta property="og:title" content="The Blazing Flames — Best Restaurant in Jaipur | Fine Dining" />
        <meta property="og:description" content="Experience fine dining at The Blazing Flames, Jaipur. Award-winning cuisine and unforgettable dining experiences." />
        <meta property="og:type" content="restaurant" />
        <meta property="og:url" content="https://blazingflames.com" />
        <meta name="keywords" content="Best Restaurant in Jaipur, Fine Dining Jaipur, Family Restaurant Jaipur, The Blazing Flames Jaipur" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Restaurant',
            name: 'The Blazing Flames',
            image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Bharat Mata Chowk, Shri Krishna Vihar',
              addressLocality: 'Jaipur',
              addressRegion: 'Rajasthan',
              postalCode: '302012',
              addressCountry: 'IN',
            },
            servesCuisine: ['Indian', 'Contemporary', 'Fusion'],
            priceRange: '₹200–400',
            telephone: '+91 123 456 7890',
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: '4.9',
              reviewCount: '270',
            },
            openingHours: 'Mo-Su 11:00-23:00',
          })}
        </script>
      </Helmet>

      <Suspense fallback={<SectionFallback />}>
        <HeroSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <AboutSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <MenuShowcaseSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <ReviewsSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <ReservationSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <ContactSection />
      </Suspense>
    </motion.div>
  );
}