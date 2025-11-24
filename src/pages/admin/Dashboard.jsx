// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { DollarSign, Package, Users, TrendingUp, ShoppingBag, Star } from 'lucide-react'
import Sidebar from '../../components/admin/Sidebar'
import StatsCard from '../../components/admin/StatsCard'
import GlassCard from '../../components/common/GlassCard'

const Dashboard = () => {
  const stats = [
    {
      icon: DollarSign,
      label: 'Total Revenue',
      value: '$45,231',
      change: 12.5,
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: ShoppingBag,
      label: 'Total Orders',
      value: '1,284',
      change: 8.2,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Package,
      label: 'Total Products',
      value: '523',
      change: 5.1,
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Users,
      label: 'Total Customers',
      value: '8,462',
      change: 15.3,
      color: 'from-orange-500 to-red-500'
    },
  ]

  const recentOrders = [
    { id: 'ORD-1234', customer: 'John Doe', amount: 89.99, status: 'Completed', date: '2025-01-10' },
    { id: 'ORD-1235', customer: 'Jane Smith', amount: 129.99, status: 'Processing', date: '2025-01-10' },
    { id: 'ORD-1236', customer: 'Mike Johnson', amount: 54.99, status: 'Shipped', date: '2025-01-09' },
    { id: 'ORD-1237', customer: 'Sarah Williams', amount: 199.99, status: 'Completed', date: '2025-01-09' },
    { id: 'ORD-1238', customer: 'Tom Brown', amount: 74.99, status: 'Processing', date: '2025-01-08' },
  ]

  const topProducts = [
    { name: 'Nike Classic Tee', sales: 243, revenue: '$7,290', rating: 4.8 },
    { name: 'Adidas Performance', sales: 198, revenue: '$6,534', rating: 4.7 },
    { name: 'Puma Urban Style', sales: 176, revenue: '$4,928', rating: 4.6 },
    { name: 'Under Armour Pro', sales: 154, revenue: '$6,160', rating: 4.9 },
  ]

  return (
    <div className="flex min-h-screen pt-20">
      <Sidebar />
      
      <div className="flex-1 ml-[280px] p-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">
            Admin <span className="neon-text">Dashboard</span>
          </h1>
          <p className="text-white/60">
            Welcome back! Here's what's happening with your store today.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <StatsCard key={stat.label} {...stat} index={index} />
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Recent Orders */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Recent Orders</h2>
                <button className="text-purple-400 hover:text-purple-300 text-sm font-medium">
                  View All
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left py-3 px-4 text-white/60 font-medium text-sm">Order ID</th>
                      <th className="text-left py-3 px-4 text-white/60 font-medium text-sm">Customer</th>
                      <th className="text-left py-3 px-4 text-white/60 font-medium text-sm">Amount</th>
                      <th className="text-left py-3 px-4 text-white/60 font-medium text-sm">Status</th>
                      <th className="text-left py-3 px-4 text-white/60 font-medium text-sm">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <tr key={order.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="py-3 px-4 font-medium">{order.id}</td>
                        <td className="py-3 px-4">{order.customer}</td>
                        <td className="py-3 px-4 font-semibold">${order.amount}</td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            order.status === 'Completed'
                              ? 'bg-green-500/20 text-green-400'
                              : order.status === 'Processing'
                              ? 'bg-blue-500/20 text-blue-400'
                              : 'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-white/60 text-sm">{order.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          </motion.div>

          {/* Top Products */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <GlassCard className="p-6">
              <h2 className="text-2xl font-bold mb-6">Top Products</h2>
              
              <div className="space-y-4">
                {topProducts.map((product, index) => (
                  <div
                    key={product.name}
                    className="backdrop-blur-md bg-white/5 rounded-xl p-4 hover:bg-white/10 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">{product.name}</h3>
                        <p className="text-sm text-white/60">{product.sales} sales</p>
                      </div>
                      <div className="flex items-center gap-1 text-yellow-400">
                        <Star size={14} fill="currentColor" />
                        <span className="text-sm font-medium">{product.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-green-400">{product.revenue}</span>
                      <span className="text-xs text-white/40">#{index + 1}</span>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>

        {/* Sales Chart Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8"
        >
          <GlassCard className="p-6">
            <h2 className="text-2xl font-bold mb-6">Sales Overview</h2>
            <div className="h-64 flex items-center justify-center backdrop-blur-md bg-white/5 rounded-xl">
              <div className="text-center">
                <TrendingUp size={48} className="mx-auto mb-4 text-white/40" />
                <p className="text-white/60">Sales chart will be displayed here</p>
                <p className="text-sm text-white/40 mt-2">Integration with charting library coming soon</p>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  )
}

export default Dashboard