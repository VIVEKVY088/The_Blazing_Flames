import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import {
  LayoutDashboard, UtensilsCrossed, Calendar, Star,
  LogOut, Plus, Trash2, Check, X, Loader2, Menu,
} from 'lucide-react';
import { menuApi, reservationApi, reviewApi } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { staggerContainer, staggerItem } from '@/animations/framerVariants';
import type { MenuItem, Reservation, Review } from '@/types';

type Tab = 'overview' | 'menu' | 'reservations' | 'reviews';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: menuItems = [] } = useQuery({ queryKey: ['menu'], queryFn: menuApi.getAll });
  const { data: reservations = [] } = useQuery({ queryKey: ['reservations'], queryFn: reservationApi.getAll });
  const { data: reviews = [] } = useQuery({ queryKey: ['reviews'], queryFn: reviewApi.getAll });

  const deleteMenuMutation = useMutation({
    mutationFn: menuApi.delete,
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['menu'] }); toast.success('Item deleted'); },
    onError: () => toast.error('Failed to delete'),
  });

  const deleteReviewMutation = useMutation({
    mutationFn: reviewApi.delete,
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['reviews'] }); toast.success('Review deleted'); },
    onError: () => toast.error('Failed to delete'),
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) => reservationApi.updateStatus(id, status),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['reservations'] }); toast.success('Status updated'); },
    onError: () => toast.error('Failed to update status'),
  });

  const handleLogout = () => {
    localStorage.removeItem('bf-token');
    navigate('/admin/login');
    toast.success('Logged out');
  };

  const averageRating = reviews.length > 0
    ? (reviews.reduce((acc: number, r: Review) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : '0.0';

  const statsCards = [
    { label: 'Total Menu Items', value: menuItems.length, icon: UtensilsCrossed, color: 'from-accent to-accent-light' },
    { label: 'Reservations', value: reservations.length, icon: Calendar, color: 'from-primary-light to-primary' },
    { label: 'Reviews', value: reviews.length, icon: Star, color: 'from-gold-400 to-accent' },
    { label: 'Avg Rating', value: averageRating, icon: Star, color: 'from-accent-light to-accent' },
  ];

  const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'menu', label: 'Menu', icon: UtensilsCrossed },
    { id: 'reservations', label: 'Reservations', icon: Calendar },
    { id: 'reviews', label: 'Reviews', icon: Star },
  ];

  return (
    <div className="min-h-screen bg-charcoal">
      {/* Header */}
      <header className="glass border-b border-accent/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-heading font-bold text-gradient">Admin Dashboard</h1>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-accent text-charcoal shadow-lg shadow-accent/30'
                  : 'glass text-warm-white/70 hover:text-accent'
              }`}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </div>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Overview */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {statsCards.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="glass rounded-2xl p-6 border border-accent/10"
                  >
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4`}>
                      <stat.icon className="w-6 h-6 text-charcoal" />
                    </div>
                    <h3 className="text-2xl font-heading font-bold text-warm-white">{stat.value}</h3>
                    <p className="text-warm-white/50 text-sm mt-1">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Recent Reservations */}
              <div className="glass rounded-2xl p-6 border border-accent/10">
                <h3 className="font-heading text-lg text-warm-white font-semibold mb-4">Recent Reservations</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-warm-white/50 border-b border-accent/10">
                        <th className="text-left py-3 px-2">Name</th>
                        <th className="text-left py-3 px-2">Date</th>
                        <th className="text-left py-3 px-2">Time</th>
                        <th className="text-left py-3 px-2">Guests</th>
                        <th className="text-left py-3 px-2">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reservations.slice(0, 5).map((r: Reservation) => (
                        <tr key={r._id} className="border-b border-accent/5 hover:bg-white/5">
                          <td className="py-3 px-2 text-warm-white">{r.name}</td>
                          <td className="py-3 px-2 text-warm-white/70">{new Date(r.date).toLocaleDateString()}</td>
                          <td className="py-3 px-2 text-warm-white/70">{r.time}</td>
                          <td className="py-3 px-2 text-warm-white/70">{r.guests}</td>
                          <td className="py-3 px-2">
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              r.status === 'confirmed' ? 'bg-green-500/20 text-green-400' :
                              r.status === 'cancelled' ? 'bg-red-500/20 text-red-400' :
                              'bg-yellow-500/20 text-yellow-400'
                            }`}>
                              {r.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Menu Manager */}
          {activeTab === 'menu' && (
            <div className="glass rounded-2xl p-6 border border-accent/10">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-heading text-lg text-warm-white font-semibold">Menu Items</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-warm-white/50 border-b border-accent/10">
                      <th className="text-left py-3 px-2">Name</th>
                      <th className="text-left py-3 px-2">Category</th>
                      <th className="text-left py-3 px-2">Price</th>
                      <th className="text-left py-3 px-2">Popular</th>
                      <th className="text-left py-3 px-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {menuItems.map((item: MenuItem) => (
                      <tr key={item._id} className="border-b border-accent/5 hover:bg-white/5">
                        <td className="py-3 px-2 text-warm-white">{item.name}</td>
                        <td className="py-3 px-2 text-warm-white/70 capitalize">{item.category}</td>
                        <td className="py-3 px-2 text-accent">₹{item.price}</td>
                        <td className="py-3 px-2">{item.isPopular ? <Check className="w-4 h-4 text-green-400" /> : <X className="w-4 h-4 text-warm-white/30" />}</td>
                        <td className="py-3 px-2">
                          <button
                            onClick={() => deleteMenuMutation.mutate(item._id)}
                            className="text-red-400 hover:text-red-300 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Reservations */}
          {activeTab === 'reservations' && (
            <div className="glass rounded-2xl p-6 border border-accent/10">
              <h3 className="font-heading text-lg text-warm-white font-semibold mb-6">All Reservations</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-warm-white/50 border-b border-accent/10">
                      <th className="text-left py-3 px-2">Name</th>
                      <th className="text-left py-3 px-2">Phone</th>
                      <th className="text-left py-3 px-2">Date</th>
                      <th className="text-left py-3 px-2">Time</th>
                      <th className="text-left py-3 px-2">Guests</th>
                      <th className="text-left py-3 px-2">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reservations.map((r: Reservation) => (
                      <tr key={r._id} className="border-b border-accent/5 hover:bg-white/5">
                        <td className="py-3 px-2 text-warm-white">{r.name}</td>
                        <td className="py-3 px-2 text-warm-white/70">{r.phone}</td>
                        <td className="py-3 px-2 text-warm-white/70">{new Date(r.date).toLocaleDateString()}</td>
                        <td className="py-3 px-2 text-warm-white/70">{r.time}</td>
                        <td className="py-3 px-2 text-warm-white/70">{r.guests}</td>
                        <td className="py-3 px-2">
                          <select
                            value={r.status}
                            onChange={(e) => updateStatusMutation.mutate({ id: r._id, status: e.target.value })}
                            className={`px-2 py-1 rounded-lg text-xs border cursor-pointer ${
                              r.status === 'confirmed' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
                              r.status === 'cancelled' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                              'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                            }`}
                          >
                            <option value="pending" className="bg-charcoal">Pending</option>
                            <option value="confirmed" className="bg-charcoal">Confirmed</option>
                            <option value="cancelled" className="bg-charcoal">Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Reviews */}
          {activeTab === 'reviews' && (
            <div className="glass rounded-2xl p-6 border border-accent/10">
              <h3 className="font-heading text-lg text-warm-white font-semibold mb-6">Customer Reviews</h3>
              <div className="space-y-4">
                {reviews.map((review: Review) => (
                  <div key={review._id} className="flex items-start justify-between p-4 rounded-xl bg-white/5 border border-accent/5">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-heading text-warm-white font-semibold">{review.customerName}</span>
                        <span className="text-accent text-sm">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</span>
                      </div>
                      <p className="text-warm-white/60 text-sm">{review.comment}</p>
                    </div>
                    <button
                      onClick={() => deleteReviewMutation.mutate(review._id)}
                      className="text-red-400 hover:text-red-300 ml-4 shrink-0"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}