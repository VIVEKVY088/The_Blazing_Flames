import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import { UtensilsCrossed, Eye, EyeOff } from 'lucide-react';
import { authApi } from '@/lib/api';
import { loginSchema } from '@/lib/validators';
import { Button } from '@/components/ui/button';
import { staggerContainer, staggerItem } from '@/animations/framerVariants';
import type { LoginFormData } from '@/types';

export default function AdminLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    try {
      const res = await authApi.login(data);
      localStorage.setItem('bf-token', res.token);
      toast.success('Welcome back!');
      navigate('/admin');
    } catch (error) {
      toast.error('Invalid credentials');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-charcoal flex items-center justify-center p-4">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <motion.div variants={staggerItem} className="text-center mb-8">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full border-2 border-accent/30 flex items-center justify-center bg-primary/20">
            <UtensilsCrossed className="w-8 h-8 text-accent" />
          </div>
          <h1 className="text-2xl font-heading font-bold text-gradient">Admin Portal</h1>
          <p className="text-warm-white/50 text-sm mt-2">The Blazing Flames</p>
        </motion.div>

        {/* Form */}
        <motion.form
          variants={staggerItem}
          onSubmit={handleSubmit(onSubmit)}
          className="glass-gold rounded-3xl p-8 space-y-6"
        >
          <div>
            <label className="block text-sm text-warm-white/70 mb-2">Email</label>
            <input
              type="email"
              {...register('email')}
              placeholder="admin@blazingflames.com"
              className="w-full bg-white/5 border border-accent/20 rounded-xl py-3 px-4 text-warm-white placeholder:text-warm-white/30 focus:outline-none focus:border-accent/60 transition-colors"
            />
            {errors.email && (
              <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm text-warm-white/70 mb-2">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                {...register('password')}
                placeholder="Enter your password"
                className="w-full bg-white/5 border border-accent/20 rounded-xl py-3 px-4 pr-12 text-warm-white placeholder:text-warm-white/30 focus:outline-none focus:border-accent/60 transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-accent/60 hover:text-accent"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>
            )}
          </div>

          <Button
            type="submit"
            variant="gold"
            size="lg"
            className="w-full"
            disabled={isLoading}
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </Button>
        </motion.form>
      </motion.div>
    </div>
  );
}