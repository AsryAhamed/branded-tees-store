import { useState, useEffect } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { useStore } from '../store/useStore'
import FilterSidebar from '../components/shop/FilterSidebar'
import ProductGrid from '../components/shop/ProductGrid'
import GlassButton from '../components/common/GlassButton'
import { SlidersHorizontal } from 'lucide-react'

// Mock data
const MOCK_PRODUCTS = [
  {
    id: 1,
    name: 'Classic Cotton T-Shirt',
    brand: 'Nike',
    price: 29.99,
    discount: 15,
    rating: 4.5,
    reviews: 128,
    image: 'https://via.placeholder.com/400x400?text=Nike+Tee',
    category: 'men',
    sizes: ['S', 'M', 'L', 'XL'],
    isNew: true
  },
  {
    id: 2,
    name: 'Performance Athletic Tee',
    brand: 'Adidas',
    price: 34.99,
    rating: 4.7,
    reviews: 95,
    image: 'https://via.placeholder.com/400x400?text=Adidas+Tee',
    category: 'men',
    sizes: ['M', 'L', 'XL', 'XXL']
  },
  {
    id: 5,
    name: 'Premium V-Neck Tee',
    brand: 'Under Armour',
    price: 39.99,
    rating: 4.4,
    reviews: 78,
    image: 'https://via.placeholder.com/400x400?text=UA+Tee',
    category: 'men',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 7,
    name: 'Essential Crew Neck',
    brand: 'Nike',
    price: 24.99,
    rating: 4.6,
    reviews: 198,
    image: 'https://via.placeholder.com/400x400?text=Nike+Essential',
    category: 'men',
    sizes: ['M', 'L', 'XL', 'XXL'],
    isNew: true
  }
]

const MensPage = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [products, setProducts] = useState([])
  const { filters, setFilter } = useStore()

  // ---------------------------
  // FIX 1: Set category only once
  // ---------------------------
  useEffect(() => {
    setFilter('category', 'men')
  }, [setFilter])

  // ---------------------------
  // FIX 2: Filter products safely
  // ---------------------------
  useEffect(() => {
    let filtered = MOCK_PRODUCTS

    // Apply other filters
    if (filters.brand !== 'all') {
      filtered = filtered.filter(
        p => p.brand.toLowerCase() === filters.brand
      )
    }

    if (filters.size !== 'all') {
      filtered = filtered.filter(p =>
        p.sizes.includes(filters.size.toUpperCase())
      )
    }

    filtered = filtered.filter(p => {
      const price = p.discount
        ? p.price * (1 - p.discount / 100)
        : p.price
      return (
        price >= filters.priceRange[0] &&
        price <= filters.priceRange[1]
      )
    })

    // Sorting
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
      default:
        filtered.sort(
          (a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)
        )
    }

    // FIX: No direct setState inside effect body
    Promise.resolve().then(() => setProducts(filtered))
  }, [filters])

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="text-6xl mb-4">👔</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Men's <span className="neon-text">Collection</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Discover stylish and comfortable t-shirts designed for modern men
          </p>
        </motion.div>

        {/* Toolbar */}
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

        {/* Main Content */}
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

export default MensPage
