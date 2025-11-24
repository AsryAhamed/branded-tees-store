// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { Heart, ShoppingCart, Eye, Star } from 'lucide-react'
import { useState } from 'react'
import { useStore } from '../../store/useStore'
import GlassCard from '../common/GlassCard'

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false)
  const { addToCart, addToWishlist, wishlist } = useStore()
  
  const isInWishlist = wishlist.some(item => item.id === product.id)

  const handleAddToCart = (e) => {
    e.stopPropagation()
    addToCart(product)
    // You can add a toast notification here
  }

  const handleAddToWishlist = (e) => {
    e.stopPropagation()
    addToWishlist(product)
    // You can add a toast notification here
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <GlassCard className="group relative overflow-hidden h-full flex flex-col">
        
        {/* Product Image */}
        <div className="relative aspect-square overflow-hidden rounded-xl mb-4 bg-white/5">
          <motion.img
            src={product.image || 'https://via.placeholder.com/400x400?text=T-Shirt'}
            alt={product.name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.isNew && (
              <span className="backdrop-blur-md bg-green-500/80 text-white text-xs px-3 py-1 rounded-full font-semibold">
                NEW
              </span>
            )}
            {product.discount && (
              <span className="backdrop-blur-md bg-red-500/80 text-white text-xs px-3 py-1 rounded-full font-semibold">
                -{product.discount}%
              </span>
            )}
          </div>

          {/* Quick Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
            className="absolute bottom-3 right-3 flex flex-col gap-2"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleAddToWishlist}
              className={`p-2 rounded-lg backdrop-blur-md border border-white/20 transition-all ${
                isInWishlist 
                  ? 'bg-red-500/80 text-white' 
                  : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              <Heart size={18} fill={isInWishlist ? 'currentColor' : 'none'} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-lg backdrop-blur-md bg-white/10 hover:bg-white/20 border border-white/20 transition-all"
            >
              <Eye size={18} />
            </motion.button>
          </motion.div>
        </div>

        {/* Product Info */}
        <div className="flex-1 flex flex-col">
          {/* Brand */}
          <p className="text-xs text-white/50 uppercase tracking-wide mb-1">
            {product.brand}
          </p>

          {/* Product Name */}
          <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-indigo-400 group-hover:to-purple-400 transition-all">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={i < Math.floor(product.rating || 4.5) ? 'text-yellow-400 fill-yellow-400' : 'text-white/20'}
              />
            ))}
            <span className="text-xs text-white/50 ml-1">
              ({product.reviews || 0})
            </span>
          </div>

          {/* Price & Cart Button */}
          <div className="flex items-center justify-between mt-auto">
            <div>
              {product.discount ? (
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-white">
                    ${(product.price * (1 - product.discount / 100)).toFixed(2)}
                  </span>
                  <span className="text-sm text-white/50 line-through">
                    ${product.price}
                  </span>
                </div>
              ) : (
                <span className="text-xl font-bold text-white">
                  ${product.price}
                </span>
              )}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCart}
              className="p-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 transition-all"
            >
              <ShoppingCart size={18} />
            </motion.button>
          </div>

          {/* Available Sizes */}
          {product.sizes && (
            <div className="flex items-center gap-2 mt-3">
              {product.sizes.map((size) => (
                <span
                  key={size}
                  className="text-xs backdrop-blur-md bg-white/5 border border-white/10 px-2 py-1 rounded"
                >
                  {size}
                </span>
              ))}
            </div>
          )}
        </div>
      </GlassCard>
    </motion.div>
  )
}

export default ProductCard