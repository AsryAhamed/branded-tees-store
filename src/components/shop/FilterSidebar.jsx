// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion'
import { X, SlidersHorizontal } from 'lucide-react'
import { useState } from 'react'
import { useStore } from '../../store/useStore'
import GlassCard from '../common/GlassCard'
import GlassButton from '../common/GlassButton'

const FilterSidebar = ({ isOpen, onClose }) => {
  const { filters, setFilter, resetFilters } = useStore()
  const [priceRange, setPriceRange] = useState(filters.priceRange)

  const categories = ['All', 'Men', 'Ladies', 'Children']
  const brands = ['All', 'Nike', 'Adidas', 'Puma', 'Under Armour', 'Reebok', 'Champion']
  const sizes = ['All', 'XS', 'S', 'M', 'L', 'XL', 'XXL']
  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'popular', label: 'Most Popular' },
  ]

  const handlePriceChange = (index, value) => {
    const newRange = [...priceRange]
    newRange[index] = parseInt(value)
    setPriceRange(newRange)
    setFilter('priceRange', newRange)
  }

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.div
        initial={{ x: -300 }}
        animate={{ x: isOpen ? 0 : -300 }}
        transition={{ type: 'spring', damping: 20 }}
        className={`
          fixed lg:sticky top-20 left-0 h-[calc(100vh-5rem)] w-80
          z-50 lg:z-0 overflow-y-auto
          ${isOpen ? 'block' : 'hidden lg:block'}
        `}
      >
        <GlassCard className="p-6 space-y-6 h-full">
          
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <SlidersHorizontal size={20} />
              <h2 className="text-xl font-bold">Filters</h2>
            </div>
            <button
              onClick={onClose}
              className="lg:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Category Filter */}
          <div>
            <h3 className="font-semibold mb-3">Category</h3>
            <div className="space-y-2">
              {categories.map((category) => (
                <motion.button
                  key={category}
                  whileHover={{ x: 5 }}
                  onClick={() => setFilter('category', category.toLowerCase())}
                  className={`
                    w-full text-left px-4 py-2 rounded-lg transition-all
                    ${filters.category === category.toLowerCase()
                      ? 'bg-gradient-to-r from-indigo-500/30 to-purple-500/30 border border-white/30'
                      : 'hover:bg-white/5'
                    }
                  `}
                >
                  {category}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Brand Filter */}
          <div>
            <h3 className="font-semibold mb-3">Brand</h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {brands.map((brand) => (
                <label
                  key={brand}
                  className="flex items-center gap-3 px-4 py-2 hover:bg-white/5 rounded-lg cursor-pointer transition-colors"
                >
                  <input
                    type="radio"
                    name="brand"
                    checked={filters.brand === brand.toLowerCase()}
                    onChange={() => setFilter('brand', brand.toLowerCase())}
                    className="w-4 h-4 accent-purple-500"
                  />
                  <span>{brand}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Size Filter */}
          <div>
            <h3 className="font-semibold mb-3">Size</h3>
            <div className="grid grid-cols-4 gap-2">
              {sizes.map((size) => (
                <motion.button
                  key={size}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setFilter('size', size.toLowerCase())}
                  className={`
                    px-3 py-2 rounded-lg font-medium transition-all
                    ${filters.size === size.toLowerCase()
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-500'
                      : 'backdrop-blur-md bg-white/5 hover:bg-white/10'
                    }
                  `}
                >
                  {size}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <h3 className="font-semibold mb-3">Price Range</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm text-white/60">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1]}</span>
              </div>
              
              <div className="space-y-3">
                <input
                  type="range"
                  min="0"
                  max="1000"
                  value={priceRange[0]}
                  onChange={(e) => handlePriceChange(0, e.target.value)}
                  className="w-full accent-purple-500"
                />
                <input
                  type="range"
                  min="0"
                  max="1000"
                  value={priceRange[1]}
                  onChange={(e) => handlePriceChange(1, e.target.value)}
                  className="w-full accent-purple-500"
                />
              </div>
            </div>
          </div>

          {/* Sort By */}
          <div>
            <h3 className="font-semibold mb-3">Sort By</h3>
            <select
              value={filters.sortBy}
              onChange={(e) => setFilter('sortBy', e.target.value)}
              className="w-full backdrop-blur-md bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value} className="bg-slate-900">
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Reset Button */}
          <GlassButton
            variant="outline"
            fullWidth
            onClick={resetFilters}
          >
            Reset Filters
          </GlassButton>
        </GlassCard>
      </motion.div>
    </>
  )
}

export default FilterSidebar