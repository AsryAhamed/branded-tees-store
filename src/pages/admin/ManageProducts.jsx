import { useState, useEffect } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { Search, Edit, Trash2, Eye, Filter } from 'lucide-react'
import Sidebar from '../../components/admin/Sidebar'
import GlassCard from '../../components/common/GlassCard'
import GlassButton from '../../components/common/GlassButton'
import GlassInput from '../../components/common/GlassInput'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import { supabase } from '../../lib/supabase'

const ManageProducts = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')
  const [selectedProducts, setSelectedProducts] = useState([])

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error

      setProducts(data || [])
    } catch (err) {
      console.error('Error fetching products:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this product?')) return

    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id)

      if (error) throw error

      setProducts(products.filter(p => p.id !== id))
    } catch (err) {
      console.error('Error deleting product:', err)
      alert('Failed to delete product')
    }
  }

  const handleBulkDelete = async () => {
    if (!confirm(`Delete ${selectedProducts.length} products?`)) return

    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .in('id', selectedProducts)

      if (error) throw error

      setProducts(products.filter(p => !selectedProducts.includes(p.id)))
      setSelectedProducts([])
    } catch (err) {
      console.error('Error deleting products:', err)
      alert('Failed to delete products')
    }
  }

  const toggleSelectProduct = (id) => {
    setSelectedProducts(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    )
  }

  const toggleSelectAll = () => {
    if (selectedProducts.length === filteredProducts.length) {
      setSelectedProducts([])
    } else {
      setSelectedProducts(filteredProducts.map(p => p.id))
    }
  }

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.brand.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = filterCategory === 'all' || product.category === filterCategory
    return matchesSearch && matchesCategory
  })

  if (loading) {
    return (
      <div className="flex min-h-screen pt-20">
        <Sidebar />
        <div className="flex-1 ml-[280px] flex items-center justify-center">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen pt-20">
      <Sidebar />
      
      <div className="flex-1 ml-[280px] p-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">
            Manage <span className="neon-text">Products</span>
          </h1>
          <p className="text-white/60">
            View, edit, and manage all your products
          </p>
        </motion.div>

        {/* Toolbar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <GlassCard className="p-6 mb-6">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              
              {/* Search */}
              <div className="flex-1 w-full md:max-w-md">
                <GlassInput
                  type="text"
                  placeholder="Search products..."
                  icon={Search}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* Category Filter */}
              <div className="flex gap-2">
                {['all', 'men', 'ladies', 'children'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilterCategory(cat)}
                    className={`
                      px-4 py-2 rounded-lg font-medium transition-all capitalize
                      ${filterCategory === cat
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-500'
                        : 'backdrop-blur-md bg-white/5 hover:bg-white/10'
                      }
                    `}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Bulk Actions */}
              {selectedProducts.length > 0 && (
                <GlassButton
                  variant="danger"
                  onClick={handleBulkDelete}
                  icon={Trash2}
                >
                  Delete ({selectedProducts.length})
                </GlassButton>
              )}
            </div>
          </GlassCard>
        </motion.div>

        {/* Products Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <GlassCard className="p-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-4 px-4">
                      <input
                        type="checkbox"
                        checked={selectedProducts.length === filteredProducts.length && filteredProducts.length > 0}
                        onChange={toggleSelectAll}
                        className="w-4 h-4 rounded accent-purple-500"
                      />
                    </th>
                    <th className="text-left py-4 px-4 text-white/60 font-medium">Image</th>
                    <th className="text-left py-4 px-4 text-white/60 font-medium">Product</th>
                    <th className="text-left py-4 px-4 text-white/60 font-medium">Brand</th>
                    <th className="text-left py-4 px-4 text-white/60 font-medium">Category</th>
                    <th className="text-left py-4 px-4 text-white/60 font-medium">Price</th>
                    <th className="text-left py-4 px-4 text-white/60 font-medium">Stock</th>
                    <th className="text-left py-4 px-4 text-white/60 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((product, index) => (
                    <motion.tr
                      key={product.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors"
                    >
                      <td className="py-4 px-4">
                        <input
                          type="checkbox"
                          checked={selectedProducts.includes(product.id)}
                          onChange={() => toggleSelectProduct(product.id)}
                          className="w-4 h-4 rounded accent-purple-500"
                        />
                      </td>
                      <td className="py-4 px-4">
                        <img
                          src={product.image || 'https://via.placeholder.com/80x80?text=No+Image'}
                          alt={product.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                      </td>
                      <td className="py-4 px-4">
                        <div className="font-semibold">{product.name}</div>
                        <div className="text-sm text-white/40">ID: {product.id}</div>
                      </td>
                      <td className="py-4 px-4">{product.brand}</td>
                      <td className="py-4 px-4">
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-500/20 text-blue-400 capitalize">
                          {product.category}
                        </span>
                      </td>
                      <td className="py-4 px-4 font-semibold">
                        ${product.price}
                        {product.discount > 0 && (
                          <span className="ml-2 text-sm text-green-400">
                            -{product.discount}%
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          product.stock > 10
                            ? 'bg-green-500/20 text-green-400'
                            : product.stock > 0
                            ? 'bg-yellow-500/20 text-yellow-400'
                            : 'bg-red-500/20 text-red-400'
                        }`}>
                          {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2 rounded-lg hover:bg-blue-500/20 text-blue-400 transition-colors"
                          >
                            <Eye size={18} />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2 rounded-lg hover:bg-purple-500/20 text-purple-400 transition-colors"
                          >
                            <Edit size={18} />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleDelete(product.id)}
                            className="p-2 rounded-lg hover:bg-red-500/20 text-red-400 transition-colors"
                          >
                            <Trash2 size={18} />
                          </motion.button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>

              {filteredProducts.length === 0 && (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">📦</div>
                  <h3 className="text-xl font-bold mb-2">No Products Found</h3>
                  <p className="text-white/60">Try adjusting your search or filters</p>
                </div>
              )}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  )
}

export default ManageProducts