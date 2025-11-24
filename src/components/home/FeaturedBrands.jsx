// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import GlassCard from '../common/GlassCard'

const FeaturedBrands = () => {
  const brands = [
    { 
      name: 'Nike', 
      logo: '🏃', 
      description: 'Just Do It',
      color: 'from-orange-500/30 to-red-500/30'
    },
    { 
      name: 'Adidas', 
      logo: '⚽', 
      description: 'Impossible is Nothing',
      color: 'from-blue-500/30 to-cyan-500/30'
    },
    { 
      name: 'Puma', 
      logo: '🐆', 
      description: 'Forever Faster',
      color: 'from-yellow-500/30 to-orange-500/30'
    },
    { 
      name: 'Under Armour', 
      logo: '💪', 
      description: 'I Will',
      color: 'from-red-500/30 to-pink-500/30'
    },
    { 
      name: 'Reebok', 
      logo: '🏋️', 
      description: 'Be More Human',
      color: 'from-purple-500/30 to-indigo-500/30'
    },
    { 
      name: 'Champion', 
      logo: '🏆', 
      description: 'It Takes a Little More',
      color: 'from-green-500/30 to-teal-500/30'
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
          Featured <span className="neon-text">Brands</span>
        </h2>
        <p className="text-white/60 text-lg max-w-2xl mx-auto">
          Shop from the world's most iconic sports and lifestyle brands
        </p>
      </motion.div>

      {/* Brands Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {brands.map((brand, index) => (
          <motion.div
            key={brand.name}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <GlassCard className="group cursor-pointer">
              <div className={`absolute inset-0 bg-gradient-to-br ${brand.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl`} />
              
              <div className="relative z-10 text-center">
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="text-6xl mb-4"
                >
                  {brand.logo}
                </motion.div>
                <h3 className="text-2xl font-bold mb-2">{brand.name}</h3>
                <p className="text-white/60 text-sm">{brand.description}</p>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default FeaturedBrands