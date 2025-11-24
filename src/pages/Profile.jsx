// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { User, Mail, Phone, MapPin, Calendar, Package, Heart, Settings } from 'lucide-react'
import { useStore } from '../store/useStore'
import GlassCard from '../components/common/GlassCard'
import GlassButton from '../components/common/GlassButton'

const Profile = () => {
  const { user } = useStore()

  const stats = [
    { icon: Package, label: 'Orders', value: '12', color: 'from-blue-500 to-cyan-500' },
    { icon: Heart, label: 'Wishlist', value: '8', color: 'from-pink-500 to-rose-500' },
    { icon: Settings, label: 'Reviews', value: '5', color: 'from-purple-500 to-indigo-500' },
  ]

  const recentOrders = [
    {
      id: 'ORD-001',
      date: '2025-01-10',
      status: 'Delivered',
      total: 89.97,
      items: 3
    },
    {
      id: 'ORD-002',
      date: '2025-01-05',
      status: 'In Transit',
      total: 129.99,
      items: 4
    },
    {
      id: 'ORD-003',
      date: '2024-12-28',
      status: 'Delivered',
      total: 54.98,
      items: 2
    },
  ]

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="neon-text">Profile</span>
          </h1>
          <p className="text-white/60">
            Manage your account and view your order history
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Left Column - Profile Info */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Profile Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <GlassCard className="text-center p-8">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-4xl"
                >
                  {user?.avatar || '👤'}
                </motion.div>
                
                <h2 className="text-2xl font-bold mb-1">
                  {user?.name || 'John Doe'}
                </h2>
                <p className="text-white/60 mb-6">
                  {user?.email || 'john.doe@example.com'}
                </p>

                <GlassButton fullWidth icon={Settings}>
                  Edit Profile
                </GlassButton>
              </GlassCard>
            </motion.div>

            {/* Stats Cards */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-4"
            >
              {stats.map((stat) => (
                <GlassCard key={stat.label} className="p-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center flex-shrink-0`}>
                      <stat.icon size={24} />
                    </div>
                    <div className="flex-1">
                      <p className="text-white/60 text-sm">{stat.label}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <GlassCard className="p-6">
                <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-white/80">
                    <Mail size={18} className="text-white/50" />
                    <span className="text-sm">{user?.email || 'john.doe@example.com'}</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/80">
                    <Phone size={18} className="text-white/50" />
                    <span className="text-sm">+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/80">
                    <MapPin size={18} className="text-white/50" />
                    <span className="text-sm">New York, NY 10001</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/80">
                    <Calendar size={18} className="text-white/50" />
                    <span className="text-sm">Joined January 2024</span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </div>

          {/* Right Column - Orders */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <GlassCard className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">Recent Orders</h2>
                  <GlassButton variant="outline" size="sm">
                    View All
                  </GlassButton>
                </div>

                <div className="space-y-4">
                  {recentOrders.map((order, index) => (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="font-semibold text-lg mb-1">
                            Order {order.id}
                          </h3>
                          <p className="text-sm text-white/60">
                            {new Date(order.date).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          order.status === 'Delivered'
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-blue-500/20 text-blue-400'
                        }`}>
                          {order.status}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-white/60">
                          <span>{order.items} items</span>
                          <span>•</span>
                          <span className="text-xl font-bold text-white">
                            ${order.total.toFixed(2)}
                          </span>
                        </div>
                        <GlassButton variant="outline" size="sm">
                          View Details
                        </GlassButton>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>

            {/* Address Section */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-6"
            >
              <GlassCard className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">Saved Addresses</h2>
                  <GlassButton variant="outline" size="sm">
                    Add New
                  </GlassButton>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-4">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-semibold">Home</h3>
                      <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded-full">
                        Default
                      </span>
                    </div>
                    <p className="text-sm text-white/60 leading-relaxed">
                      123 Main Street<br />
                      Apartment 4B<br />
                      New York, NY 10001<br />
                      United States
                    </p>
                  </div>

                  <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-4">
                    <h3 className="font-semibold mb-3">Office</h3>
                    <p className="text-sm text-white/60 leading-relaxed">
                      456 Business Ave<br />
                      Suite 200<br />
                      New York, NY 10002<br />
                      United States
                    </p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile