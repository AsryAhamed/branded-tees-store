// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Trash2, ShoppingCart, Heart } from 'lucide-react'
import { useStore } from '../store/useStore'
import GlassCard from '../components/common/GlassCard'
import GlassButton from '../components/common/GlassButton'

const Wishlist = () => {
  const { wishlist, removeFromWishlist, addToCart } = useStore()

  const handleAddToCart = (product) => {
    addToCart(product)
    removeFromWishlist(product.id)
  }

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="text-8xl mb-6">💝</div>
          <h2 className="text-3xl font-bold mb-4">Your Wishlist is Empty</h2>
          <p className="text-white/60 mb-8 max-w-md">
            Save your favorite items to your wishlist and shop them later!
          </p>
          <Link to="/shop">
            <GlassButton icon={Heart} size="lg">
              Browse Products
            </GlassButton>
          </Link>
        </motion.div>
      </div>
    )
  }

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
            My <span className="neon-text">Wishlist</span>
          </h1>
          <p className="text-white/60">
            {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved
          </p>
        </motion.div>

        {/* Wishlist Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlist.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <GlassCard className="group relative overflow-hidden h-full flex flex-col">
                
                {/* Remove Button */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => removeFromWishlist(item.id)}
                  className="absolute top-3 right-3 z-10 p-2 backdrop-blur-md bg-red-500/80 hover:bg-red-600/80 rounded-full transition-colors"
                >
                  <Trash2 size={16} />
                </motion.button>

                {/* Product Image */}
                <div className="relative aspect-square overflow-hidden rounded-xl mb-4 bg-white/5">
                  <img
                    src={item.image || 'https://via.placeholder.com/400x400?text=Product'}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  
                  {item.discount && (
                    <span className="absolute top-3 left-3 backdrop-blur-md bg-red-500/80 text-white text-xs px-3 py-1 rounded-full font-semibold">
                      -{item.discount}%
                    </span>
                  )}
                </div>

                {/* Product Info */}
                <div className="flex-1 flex flex-col">
                  <p className="text-xs text-white/50 uppercase tracking-wide mb-1">
                    {item.brand}
                  </p>
                  
                  <h3 className="font-semibold text-lg mb-2 line-clamp-2">
                    {item.name}
                  </h3>

                  {/* Price */}
                  <div className="mb-4 mt-auto">
                    {item.discount ? (
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold">
                          ${(item.price * (1 - item.discount / 100)).toFixed(2)}
                        </span>
                        <span className="text-sm text-white/50 line-through">
                          ${item.price}
                        </span>
                      </div>
                    ) : (
                      <span className="text-xl font-bold">${item.price}</span>
                    )}
                  </div>

                  {/* Add to Cart Button */}
                  <GlassButton
                    fullWidth
                    icon={ShoppingCart}
                    onClick={() => handleAddToCart(item)}
                  >
                    Add to Cart
                  </GlassButton>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Continue Shopping */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <Link to="/shop">
            <GlassButton variant="outline" size="lg">
              Continue Shopping
            </GlassButton>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}

export default Wishlist