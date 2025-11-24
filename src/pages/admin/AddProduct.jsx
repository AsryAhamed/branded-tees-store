import { useState } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Package } from 'lucide-react'
import Sidebar from '../../components/admin/Sidebar'
import GlassCard from '../../components/common/GlassCard'
import ProductForm from '../../components/admin/ProductForm'
import { supabase } from '../../lib/supabase'

const AddProduct = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (formData) => {
    setLoading(true)
    setError('')
    setSuccess(false)

    try {
      // Upload image to Supabase Storage if exists
      let imageUrl = null
      if (formData.image) {
        const fileExt = formData.image.name.split('.').pop()
        const fileName = `${Math.random()}.${fileExt}`
        const filePath = `products/${fileName}`

        const { error: uploadError } = await supabase.storage
          .from('product-images')
          .upload(filePath, formData.image)

        if (uploadError) {
          throw uploadError
        }

        // Get public URL
        const { data: { publicUrl } } = supabase.storage
          .from('product-images')
          .getPublicUrl(filePath)

        imageUrl = publicUrl
      }

      // Insert product into database
      const { error: insertError } = await supabase
        .from('products')
        .insert([
          {
            name: formData.name,
            brand: formData.brand,
            price: parseFloat(formData.price),
            discount: formData.discount ? parseInt(formData.discount) : 0,
            category: formData.category,
            sizes: formData.sizes,
            description: formData.description,
            image: imageUrl,
            is_new: true,
            rating: 0,
            reviews: 0
          }
        ])
        .select()

      if (insertError) {
        throw insertError
      }

      setSuccess(true)
      setTimeout(() => {
        navigate('/admin/manage-products')
      }, 2000)

    } catch (err) {
      console.error('Error adding product:', err)
      setError(err.message || 'Failed to add product')
    } finally {
      setLoading(false)
    }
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
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
              <Package size={24} />
            </div>
            <div>
              <h1 className="text-4xl font-bold">
                Add New <span className="neon-text">Product</span>
              </h1>
              <p className="text-white/60">
                Create a new product listing for your store
              </p>
            </div>
          </div>
        </motion.div>

        {/* Success Message */}
        {success && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 backdrop-blur-md bg-green-500/20 border border-green-500/30 rounded-xl text-green-400"
          >
            ✓ Product added successfully! Redirecting...
          </motion.div>
        )}

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 backdrop-blur-md bg-red-500/20 border border-red-500/30 rounded-xl text-red-400"
          >
            {error}
          </motion.div>
        )}

        {/* Product Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <GlassCard className="p-8">
            <ProductForm onSubmit={handleSubmit} loading={loading} />
          </GlassCard>
        </motion.div>
      </div>
    </div>
  )
}

export default AddProduct