import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Calendar, Clock, Users, User, Phone } from 'lucide-react';
import { useMutation } from '@tanstack/react-query';
import { reservationApi } from '@/lib/api';
import { reservationSchema } from '@/lib/validators';
import { Button } from '@/components/ui/button';
import { staggerContainer, staggerItem } from '@/animations/framerVariants';
import type { ReservationFormData } from '@/types';

export default function ReservationSection() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ReservationFormData>({
    resolver: zodResolver(reservationSchema),
  });

  const mutation = useMutation({
    mutationFn: reservationApi.create,
    onSuccess: () => {
      toast.success('Reservation request submitted! We will confirm shortly.');
      reset();
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to submit reservation.');
    },
  });

  const onSubmit = (data: ReservationFormData) => {
    mutation.mutate(data);
  };

  return (
    <section id="reservation" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1920&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-charcoal/80 backdrop-blur-sm" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/40 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="space-y-6"
          >
            <motion.span
              variants={staggerItem}
              className="text-accent font-accent text-lg tracking-widest uppercase"
            >
              Reserve Your Table
            </motion.span>
            <motion.h2
              variants={staggerItem}
              className="text-4xl md:text-6xl font-heading font-bold text-warm-white"
            >
              Book Your{' '}
              <span className="text-gradient">Experience</span>
            </motion.h2>
            <motion.p
              variants={staggerItem}
              className="text-warm-white/70 text-lg font-accent italic"
            >
              Join us for an unforgettable evening of fine dining and exceptional service.
            </motion.p>

            <motion.div variants={staggerItem} className="space-y-4 pt-4">
              {[
                { icon: Calendar, text: 'Open daily: 11:00 AM - 11:00 PM' },
                { icon: Users, text: 'Tables for 2 to 20 guests' },
                { icon: Clock, text: 'Special occasions & events welcome' },
                { icon: Phone, text: 'Call us: +91 123 456 7890' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3 text-warm-white/60">
                  <item.icon size={18} className="text-accent shrink-0" />
                  <span className="font-body text-sm">{item.text}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-gold rounded-3xl p-8 md:p-10"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Name */}
              <div>
                <label className="block text-sm text-warm-white/70 mb-2 font-body">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-accent/60" />
                  <input
                    {...register('name')}
                    placeholder="Enter your name"
                    className="w-full bg-white/5 border border-accent/20 rounded-xl py-3 pl-12 pr-4 text-warm-white placeholder:text-warm-white/30 focus:outline-none focus:border-accent/60 transition-colors font-body"
                  />
                </div>
                {errors.name && (
                  <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm text-warm-white/70 mb-2 font-body">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-accent/60" />
                  <input
                    {...register('phone')}
                    placeholder="+91 98765 43210"
                    className="w-full bg-white/5 border border-accent/20 rounded-xl py-3 pl-12 pr-4 text-warm-white placeholder:text-warm-white/30 focus:outline-none focus:border-accent/60 transition-colors font-body"
                  />
                </div>
                {errors.phone && (
                  <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>
                )}
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-warm-white/70 mb-2 font-body">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-accent/60" />
                    <input
                      type="date"
                      {...register('date')}
                      className="w-full bg-white/5 border border-accent/20 rounded-xl py-3 pl-12 pr-4 text-warm-white focus:outline-none focus:border-accent/60 transition-colors font-body [color-scheme:dark]"
                    />
                  </div>
                  {errors.date && (
                    <p className="text-red-400 text-xs mt-1">{errors.date.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm text-warm-white/70 mb-2 font-body">Time</label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-accent/60" />
                    <input
                      type="time"
                      {...register('time')}
                      className="w-full bg-white/5 border border-accent/20 rounded-xl py-3 pl-12 pr-4 text-warm-white focus:outline-none focus:border-accent/60 transition-colors font-body [color-scheme:dark]"
                    />
                  </div>
                  {errors.time && (
                    <p className="text-red-400 text-xs mt-1">{errors.time.message}</p>
                  )}
                </div>
              </div>

              {/* Guests */}
              <div>
                <label className="block text-sm text-warm-white/70 mb-2 font-body">
                  Number of Guests
                </label>
                <div className="relative">
                  <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-accent/60" />
                  <input
                    type="number"
                    {...register('guests', { valueAsNumber: true })}
                    min={1}
                    max={20}
                    placeholder="2"
                    className="w-full bg-white/5 border border-accent/20 rounded-xl py-3 pl-12 pr-4 text-warm-white placeholder:text-warm-white/30 focus:outline-none focus:border-accent/60 transition-colors font-body"
                  />
                </div>
                {errors.guests && (
                  <p className="text-red-400 text-xs mt-1">{errors.guests.message}</p>
                )}
              </div>

              {/* Submit */}
              <Button
                type="submit"
                variant="gold"
                size="lg"
                className="w-full text-base"
                disabled={mutation.isPending}
              >
                {mutation.isPending ? 'Submitting...' : 'Confirm Reservation'}
              </Button>

              <p className="text-warm-white/40 text-xs text-center">
                We'll confirm your reservation within 30 minutes.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}