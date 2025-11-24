// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react'
import { useStore } from '../store/useStore'
import GlassCard from '../components/common/GlassCard'
import GlassButton from '../components/common/GlassButton'

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useStore()

  const subtotal = cart.reduce((sum, item) => {
    const price = item.discount 
      ? item.price * (1 - item.discount / 100) 
      : item.price
    return sum + (price * item.quantity)
  }, 0)

  const shipping = subtotal > 50 ? 0 : 5.99
  const tax = subtotal * 0.1
  const total = subtotal + shipping + tax

  if (cart.length === 0) {
    return (
      <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="text-8xl mb-6">🛒</div>
          <h2 className="text-3xl font-bold mb-4">Your Cart is Empty</h2>
          <p className="text-white/60 mb-8 max-w-md">
            Looks like you haven't added anything to your cart yet. Start shopping now!
          </p>
          <Link to="/shop">
            <GlassButton icon={ShoppingBag} size="lg">
              Start Shopping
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
            Shopping <span className="neon-text">Cart</span>
          </h1>
          <p className="text-white/60">
            {cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard className="p-6">
                  <div className="flex gap-6">
                    
                    {/* Product Image */}
                    <div className="w-24 h-24 rounded-xl overflow-hidden bg-white/5 flex-shrink-0">
                      <img
                        src={item.image || 'https://via.placeholder.com/200x200?text=Product'}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="text-xs text-white/50 uppercase mb-1">
                            {item.brand}
                          </p>
                          <h3 className="font-semibold text-lg mb-1">
                            {item.name}
                          </h3>
                          <p className="text-sm text-white/60">
                            Size: {item.selectedSize || 'M'}
                          </p>
                        </div>
                        
                        {/* Remove Button */}
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 hover:bg-red-500/20 rounded-lg transition-colors text-red-400"
                        >
                          <Trash2 size={18} />
                        </motion.button>
                      </div>

                      {/* Price & Quantity */}
                      <div className="flex items-center justify-between mt-4">
                        
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-3 backdrop-blur-md bg-white/5 rounded-xl p-1">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                            disabled={item.quantity <= 1}
                          >
                            <Minus size={16} />
                          </motion.button>
                          
                          <span className="w-8 text-center font-semibold">
                            {item.quantity}
                          </span>
                          
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                          >
                            <Plus size={16} />
                          </motion.button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          {item.discount ? (
                            <div>
                              <div className="text-xl font-bold">
                                ${(item.price * (1 - item.discount / 100) * item.quantity).toFixed(2)}
                              </div>
                              <div className="text-sm text-white/50 line-through">
                                ${(item.price * item.quantity).toFixed(2)}
                              </div>
                            </div>
                          ) : (
                            <div className="text-xl font-bold">
                              ${(item.price * item.quantity).toFixed(2)}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}

            {/* Clear Cart Button */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <GlassButton
                variant="danger"
                fullWidth
                onClick={clearCart}
                icon={Trash2}
              >
                Clear Cart
              </GlassButton>
            </motion.div>
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1"
          >
            <GlassCard className="p-6 sticky top-24">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-white/80">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between text-white/80">
                  <span>Shipping</span>
                  <span>
                    {shipping === 0 ? (
                      <span className="text-green-400">FREE</span>
                    ) : (
                      `$${shipping.toFixed(2)}`
                    )}
                  </span>
                </div>
                
                <div className="flex justify-between text-white/80">
                  <span>Tax (10%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>

                {subtotal < 50 && (
                  <div className="text-sm text-white/60 backdrop-blur-md bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
                    💡 Add ${(50 - subtotal).toFixed(2)} more for FREE shipping!
                  </div>
                )}

                <div className="border-t border-white/10 pt-4">
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span className="neon-text">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <GlassButton
                fullWidth
                size="lg"
                icon={ArrowRight}
              >
                Proceed to Checkout
              </GlassButton>

              <div className="mt-6 text-center">
                <Link to="/shop" className="text-sm text-white/60 hover:text-white transition-colors">
                  ← Continue Shopping
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <div className="space-y-3 text-sm text-white/60">
                  <div className="flex items-center gap-3">
                    <span>✓</span>
                    <span>Secure Payment</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span>✓</span>
                    <span>30-Day Returns</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span>✓</span>
                    <span>Fast Delivery</span>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Cart