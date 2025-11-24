// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import ProductCard from './ProductCard'
import LoadingSpinner from '../common/LoadingSpinner'

const ProductGrid = ({ products, loading }) => {
  if (loading) {
    return <LoadingSpinner size="lg" />
  }

  if (!products || products.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-20"
      >
        <div className="text-6xl mb-4">🔍</div>
        <h3 className="text-2xl font-bold mb-2">No Products Found</h3>
        <p className="text-white/60">Try adjusting your filters or search criteria</p>
      </motion.div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product, index) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <ProductCard product={product} />
        </motion.div>
      ))}
    </div>
  )
}

export default ProductGrid