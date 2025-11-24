import { Link, useLocation } from 'react-router-dom'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { 
  LayoutDashboard, 
  Package, 
  Plus, 
  Tag, 
  Users, 
  Settings,
  LogOut,
  ChevronLeft
} from 'lucide-react'
import { useState } from 'react'

const Sidebar = () => {
  const location = useLocation()
  const [collapsed, setCollapsed] = useState(false)

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
    { icon: Package, label: 'Manage Products', path: '/admin/manage-products' },
    { icon: Plus, label: 'Add Product', path: '/admin/add-product' },
    { icon: Tag, label: 'Manage Brands', path: '/admin/manage-brands' },
    { icon: Users, label: 'Customers', path: '/admin/customers' },
    { icon: Settings, label: 'Settings', path: '/admin/settings' },
  ]

  return (
    <motion.div
      initial={{ x: -300 }}
      animate={{ x: 0, width: collapsed ? '80px' : '280px' }}
      transition={{ duration: 0.3 }}
      className="fixed left-0 top-20 h-[calc(100vh-5rem)] backdrop-blur-xl bg-white/5 border-r border-white/10 z-40"
    >
      <div className="flex flex-col h-full p-4">
        
        {/* Toggle Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-6 w-6 h-6 rounded-full backdrop-blur-md bg-purple-500 flex items-center justify-center"
        >
          <ChevronLeft 
            size={16} 
            className={`transition-transform ${collapsed ? 'rotate-180' : ''}`}
          />
        </motion.button>

        {/* Menu Items */}
        <nav className="flex-1 space-y-2 mt-8">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path
            return (
              <Link key={item.path} to={item.path}>
                <motion.div
                  whileHover={{ x: 5 }}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                    ${isActive
                      ? 'bg-gradient-to-r from-indigo-500/30 to-purple-500/30 border border-white/30'
                      : 'hover:bg-white/5'
                    }
                  `}
                >
                  <item.icon size={20} />
                  {!collapsed && (
                    <span className="font-medium">{item.label}</span>
                  )}
                </motion.div>
              </Link>
            )
          })}
        </nav>

        {/* Logout Button */}
        <motion.button
          whileHover={{ x: 5 }}
          className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-500/20 text-red-400 transition-all"
        >
          <LogOut size={20} />
          {!collapsed && <span className="font-medium">Logout</span>}
        </motion.button>
      </div>
    </motion.div>
  )
}

export default Sidebar