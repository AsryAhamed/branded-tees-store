import { useState, useEffect } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { useStore } from '../store/useStore'
import FilterSidebar from '../components/shop/FilterSidebar'
import ProductGrid from '../components/shop/ProductGrid'
import GlassButton from '../components/common/GlassButton'
import { SlidersHorizontal } from 'lucide-react'

const MOCK_PRODUCTS = [
  {
    id: 3,
    name: 'Women\'s Fitted T-Shirt',
    brand: 'Puma',
    price: 27.99,
    discount: 20,
    rating: 4.6,
    reviews: 210,
    image: 'https://via.placeholder.com/400x400?text=Puma+Ladies',
    category: 'ladies',
    sizes: ['XS', 'S', 'M', 'L'],
    isNew: true
  },
  {
    id: 6,
    name: 'Retro Sports T-Shirt',
    brand: 'Reebok',
    price: 32.99,
    discount: 10,
    rating: 4.3,
    reviews: 64,
    image: 'https://via.placeholder.com/400x400?text=Reebok+Tee',
    category: 'ladies',
    sizes: ['S', 'M', 'L']
  },
  {
    id: 8,
    name: 'Active Wear T-Shirt',
    brand: 'Adidas',
    price: 36.99,
    rating: 4.5,
    reviews: 143,
    image: 'https://via.placeholder.com/400x400?text=Adidas+Active',
    category: 'ladies',
    sizes: ['XS', 'S', 'M', 'L', 'XL']
  },
]

const LadiesPage = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [products, setProducts] = useState([])
  const { filters, setFilter } = useStore()

  useEffect(() => {
    setFilter('category', 'ladies')
    
    let filtered = MOCK_PRODUCTS.filter(p => p.category === 'ladies')

    if (filters.brand !== 'all') {
      filtered = filtered.filter(p => p.brand.toLowerCase() === filters.brand)
    }

    if (filters.size !== 'all') {
      filtered = filtered.filter(p => p.sizes.includes(filters.size.toUpperCase()))
    }

    filtered = filtered.filter(p => {
      const price = p.discount ? p.price * (1 - p.discount / 100) : p.price
      return price >= filters.priceRange[0] && price <= filters.priceRange[1]
    })

    switch (filters.sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price)
        break
      case 'popular':
        filtered.sort((a, b) => b.reviews - a.reviews)
        break
      case 'newest':
      default:
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProducts(filtered)
  }, [filters, setFilter])

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="text-6xl mb-4">👗</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Ladies' <span className="neon-text">Collection</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Elegant and trendy t-shirts for the modern woman
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8 backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-4"
        >
          <div className="flex items-center gap-4">
            <GlassButton
              variant="outline"
              size="sm"
              icon={SlidersHorizontal}
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="lg:hidden"
            >
              Filters
            </GlassButton>
            <span className="text-white/60">
              {products.length} Products
            </span>
          </div>
        </motion.div>

        <div className="flex gap-8">
          <FilterSidebar 
            isOpen={isFilterOpen} 
            onClose={() => setIsFilterOpen(false)} 
          />
          <div className="flex-1">
            <ProductGrid products={products} loading={false} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default LadiesPage