// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, User, Users, Baby } from 'lucide-react'
import GlassCard from '../common/GlassCard'

const CategoryShowcase = () => {
  const categories = [
    {
      name: 'Men',
      path: '/mens',
      icon: User,
      description: 'Stylish & Comfortable',
      image: '👔',
      gradient: 'from-blue-500/30 to-cyan-500/30',
      stats: '200+ Products'
    },
    {
      name: 'Ladies',
      path: '/ladies',
      icon: Users,
      description: 'Elegant & Trendy',
      image: '👗',
      gradient: 'from-pink-500/30 to-rose-500/30',
      stats: '180+ Products'
    },
    {
      name: 'Children',
      path: '/children',
      icon: Baby,
      description: 'Fun & Playful',
      image: '🎈',
      gradient: 'from-yellow-500/30 to-orange-500/30',
      stats: '120+ Products'
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Shop by <span className="neon-text">Category</span>
        </h2>
        <p className="text-white/60 text-lg max-w-2xl mx-auto">
          Find the perfect t-shirt for everyone in your family
        </p>
      </motion.div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {categories.map((category, index) => (
          <motion.div
            key={category.name}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <Link to={category.path}>
              <GlassCard className="group relative overflow-hidden h-full">
                
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-100 transition-all duration-500`} />
                
                {/* Content */}
                <div className="relative z-10 flex flex-col items-center text-center p-8">
                  
                  {/* Icon/Image */}
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="text-8xl mb-6"
                  >
                    {category.image}
                  </motion.div>

                  {/* Category Name */}
                  <h3 className="text-3xl font-bold mb-2 group-hover:text-white transition-colors">
                    {category.name}
                  </h3>

                  {/* Description */}
                  <p className="text-white/60 mb-4">{category.description}</p>

                  {/* Stats */}
                  <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-6">
                    <span className="text-sm font-medium">{category.stats}</span>
                  </div>

                  {/* CTA */}
                  <motion.div
                    className="flex items-center gap-2 text-sm font-semibold group-hover:gap-4 transition-all"
                    whileHover={{ x: 5 }}
                  >
                    <span>Shop Now</span>
                    <ArrowRight size={16} />
                  </motion.div>
                </div>

                {/* Decorative Elements */}
                <motion.div
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-2xl"
                />
              </GlassCard>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* View All Button */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="text-center mt-12"
      >
        <Link to="/shop">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="backdrop-blur-md bg-gradient-to-r from-indigo-500/30 to-purple-500/30 border border-white/20 rounded-xl px-8 py-4 font-semibold hover:from-indigo-500/50 hover:to-purple-500/50 transition-all duration-300 inline-flex items-center gap-2"
          >
            <span>View All Products</span>
            <ArrowRight size={20} />
          </motion.button>
        </Link>
      </motion.div>
    </section>
  )
}

export default CategoryShowcase