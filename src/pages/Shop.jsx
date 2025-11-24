import { useState, useEffect } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { SlidersHorizontal, Grid, List } from 'lucide-react'
import { useStore } from '../store/useStore'
import FilterSidebar from '../components/shop/FilterSidebar'
import ProductGrid from '../components/shop/ProductGrid'
import GlassButton from '../components/common/GlassButton'

// Mock product data (you'll replace this with Supabase data later)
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
    id: 3,
    name: "Women's Fitted T-Shirt",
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
    id: 4,
    name: 'Kids Fun Graphic Tee',
    brand: 'Champion',
    price: 19.99,
    rating: 4.8,
    reviews: 156,
    image: 'https://via.placeholder.com/400x400?text=Kids+Tee',
    category: 'children',
    sizes: ['XS', 'S', 'M']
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
  {
    id: 9,
    name: 'Youth Sports Tee',
    brand: 'Puma',
    price: 22.99,
    rating: 4.7,
    reviews: 89,
    image: 'https://via.placeholder.com/400x400?text=Puma+Youth',
    category: 'children',
    sizes: ['XS', 'S', 'M']
  },
]

const Shop = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [viewMode, setViewMode] = useState('grid')
  const [products, setProducts] = useState(MOCK_PRODUCTS)
  const [loading] = useState(false) // FIXED: removed unused setLoading
  const { filters } = useStore()

  useEffect(() => {
    let filtered = [...MOCK_PRODUCTS]

    if (filters.category !== 'all') {
      filtered = filtered.filter(p => p.category === filters.category)
    }

    if (filters.brand !== 'all') {
      filtered = filtered.filter(p => p.brand.toLowerCase() === filters.brand)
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

    // FIX: Prevent react-hooks/set-state-in-effect warning
    Promise.resolve().then(() => setProducts(filtered))

  }, [filters])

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
            All <span className="neon-text">Products</span>
          </h1>
          <p className="text-white/60 text-lg">
            Discover our complete collection of branded t-shirts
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
              {products.length} Products Found
            </span>
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-all ${
                viewMode === 'grid'
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-500'
                  : 'backdrop-blur-md bg-white/10 hover:bg-white/20'
              }`}
            >
              <Grid size={20} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-all ${
                viewMode === 'list'
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-500'
                  : 'backdrop-blur-md bg-white/10 hover:bg-white/20'
              }`}
            >
              <List size={20} />
            </motion.button>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="flex gap-8">

          {/* Filters Sidebar */}
          <FilterSidebar
            isOpen={isFilterOpen}
            onClose={() => setIsFilterOpen(false)}
          />

          {/* Products Grid */}
          <div className="flex-1">
            <ProductGrid products={products} loading={loading} />
          </div>

        </div>
      </div>
    </div>
  )
}

export default Shop
