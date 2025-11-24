// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import GlassCard from '../common/GlassCard'

const StatsCard = ({  label, value, change, color, index }) => {
  const isPositive = change >= 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <GlassCard className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center`}>
            <Icon size={24} />
          </div>
          {change !== undefined && (
            <span className={`text-sm font-semibold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
              {isPositive ? '+' : ''}{change}%
            </span>
          )}
        </div>
        <p className="text-white/60 text-sm mb-1">{label}</p>
        <p className="text-3xl font-bold">{value}</p>
      </GlassCard>
    </motion.div>
  )
}

export default StatsCard