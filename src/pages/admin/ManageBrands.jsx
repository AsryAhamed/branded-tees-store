import { useState, useEffect } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { Plus, Edit, Trash2, Tag } from 'lucide-react'
import Sidebar from '../../components/admin/Sidebar'
import GlassCard from '../../components/common/GlassCard'
import GlassButton from '../../components/common/GlassButton'
import GlassInput from '../../components/common/GlassInput'
import { supabase } from '../../lib/supabase'

const ManageBrands = () => {
  const [brands, setBrands] = useState([])
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingBrand, setEditingBrand] = useState(null)
  const [formData, setFormData] = useState({ name: '', logo: '', description: '' })

  useEffect(() => {
    fetchBrands()
  }, [])

  const fetchBrands = async () => {
    try {
      const { data, error } = await supabase
        .from('brands')
        .select('*')
        .order('name', { ascending: true })

      if (error) throw error
      setBrands(data || [])
    } catch (err) {
      console.error('Error fetching brands:', err)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      if (editingBrand) {
        // Update existing brand
        const { error } = await supabase
          .from('brands')
          .update(formData)
          .eq('id', editingBrand.id)

        if (error) throw error
      } else {
        // Add new brand
        const { error } = await supabase
          .from('brands')
          .insert([formData])

        if (error) throw error
      }

      fetchBrands()
      setShowAddModal(false)
      setEditingBrand(null)
      setFormData({ name: '', logo: '', description: '' })
    } catch (err) {
      console.error('Error saving brand:', err)
      alert('Failed to save brand')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this brand?')) return

    try {
      const { error } = await supabase
        .from('brands')
        .delete()
        .eq('id', id)

      if (error) throw error
      setBrands(brands.filter(b => b.id !== id))
    } catch (err) {
      console.error('Error deleting brand:', err)
      alert('Failed to delete brand')
    }
  }

  const openEditModal = (brand) => {
    setEditingBrand(brand)
    setFormData({ name: brand.name, logo: brand.logo, description: brand.description })
    setShowAddModal(true)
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
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">
                Manage <span className="neon-text">Brands</span>
              </h1>
              <p className="text-white/60">
                Add, edit, and manage product brands
              </p>
            </div>
            <GlassButton
              icon={Plus}
              onClick={() => {
                setEditingBrand(null)
                setFormData({ name: '', logo: '', description: '' })
                setShowAddModal(true)
              }}
            >
              Add Brand
            </GlassButton>
          </div>
        </motion.div>

        {/* Brands Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {brands.map((brand, index) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
            >
              <GlassCard className="p-6 text-center group">
                <div className="text-5xl mb-4">{brand.logo || '🏷️'}</div>
                <h3 className="text-xl font-bold mb-2">{brand.name}</h3>
                <p className="text-sm text-white/60 mb-4 line-clamp-2">
                  {brand.description || 'No description'}
                </p>
                
                <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => openEditModal(brand)}
                    className="p-2 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 transition-colors"
                  >
                    <Edit size={16} />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleDelete(brand.id)}
                    className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 transition-colors"
                  >
                    <Trash2 size={16} />
                  </motion.button>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Add/Edit Modal */}
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowAddModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md"
            >
              <GlassCard className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                    <Tag size={24} />
                  </div>
                  <h2 className="text-2xl font-bold">
                    {editingBrand ? 'Edit Brand' : 'Add New Brand'}
                  </h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <GlassInput
                    label="Brand Name"
                    type="text"
                    placeholder="Nike"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />

                  <GlassInput
                    label="Logo Emoji"
                    type="text"
                    placeholder="🏃"
                    value={formData.logo}
                    onChange={(e) => setFormData({ ...formData, logo: e.target.value })}
                  />

                  <div>
                    <label className="block text-sm font-medium mb-2 text-white/80">
                      Description
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Brief description of the brand..."
                      rows={3}
                      className="w-full backdrop-blur-md bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500/50 resize-none"
                    />
                  </div>

                  <div className="flex gap-3">
                    <GlassButton
                      type="button"
                      variant="outline"
                      fullWidth
                      onClick={() => setShowAddModal(false)}
                    >
                      Cancel
                    </GlassButton>
                    <GlassButton type="submit" fullWidth>
                      {editingBrand ? 'Update' : 'Add'} Brand
                    </GlassButton>
                  </div>
                </form>
              </GlassCard>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default ManageBrands