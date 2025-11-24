import { useState } from 'react'
import { Upload, X } from 'lucide-react'
import GlassInput from '../common/GlassInput'
import GlassButton from '../common/GlassButton'

const ProductForm = ({ onSubmit, initialData = null, loading = false }) => {
  const [formData, setFormData] = useState(initialData || {
    name: '',
    brand: '',
    price: '',
    discount: '',
    category: 'men',
    sizes: [],
    description: '',
    image: null
  })

  const [imagePreview, setImagePreview] = useState(initialData?.image || null)

  const categories = ['men', 'ladies', 'children']
  const allSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
  const brands = ['Nike', 'Adidas', 'Puma', 'Under Armour', 'Reebok', 'Champion']

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setFormData({ ...formData, image: file })
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const toggleSize = (size) => {
    const sizes = formData.sizes.includes(size)
      ? formData.sizes.filter(s => s !== size)
      : [...formData.sizes, size]
    setFormData({ ...formData, sizes })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      
      {/* Image Upload */}
      <div>
        <label className="block text-sm font-medium mb-2 text-white/80">
          Product Image
        </label>
        <div className="relative">
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
            id="image-upload"
          />
          <label
            htmlFor="image-upload"
            className="block cursor-pointer backdrop-blur-md bg-white/5 border-2 border-dashed border-white/20 rounded-xl p-8 hover:bg-white/10 transition-all"
          >
            {imagePreview ? (
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-64 object-cover rounded-xl"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault()
                    setImagePreview(null)
                    setFormData({ ...formData, image: null })
                  }}
                  className="absolute top-2 right-2 p-2 bg-red-500 rounded-full hover:bg-red-600 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
            ) : (
              <div className="text-center">
                <Upload size={48} className="mx-auto mb-4 text-white/40" />
                <p className="text-white/60">Click to upload product image</p>
                <p className="text-sm text-white/40 mt-2">PNG, JPG up to 5MB</p>
              </div>
            )}
          </label>
        </div>
      </div>

      {/* Product Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlassInput
          label="Product Name"
          type="text"
          placeholder="Classic Cotton T-Shirt"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />

        <div>
          <label className="block text-sm font-medium mb-2 text-white/80">
            Brand <span className="text-red-400">*</span>
          </label>
          <select
            value={formData.brand}
            onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
            required
            className="w-full backdrop-blur-md bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50"
          >
            <option value="" className="bg-slate-900">Select Brand</option>
            {brands.map((brand) => (
              <option key={brand} value={brand} className="bg-slate-900">
                {brand}
              </option>
            ))}
          </select>
        </div>

        <GlassInput
          label="Price ($)"
          type="number"
          step="0.01"
          placeholder="29.99"
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          required
        />

        <GlassInput
          label="Discount (%)"
          type="number"
          placeholder="0"
          value={formData.discount}
          onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
        />
      </div>

      {/* Category */}
      <div>
        <label className="block text-sm font-medium mb-3 text-white/80">
          Category <span className="text-red-400">*</span>
        </label>
        <div className="flex gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFormData({ ...formData, category: cat })}
              className={`
                flex-1 px-6 py-3 rounded-xl font-medium transition-all capitalize
                ${formData.category === cat
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-500'
                  : 'backdrop-blur-md bg-white/5 hover:bg-white/10'
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Sizes */}
      <div>
        <label className="block text-sm font-medium mb-3 text-white/80">
          Available Sizes <span className="text-red-400">*</span>
        </label>
        <div className="flex flex-wrap gap-3">
          {allSizes.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => toggleSize(size)}
              className={`
                px-6 py-3 rounded-xl font-medium transition-all
                ${formData.sizes.includes(size)
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-500'
                  : 'backdrop-blur-md bg-white/5 hover:bg-white/10'
                }
              `}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium mb-2 text-white/80">
          Description
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Enter product description..."
          rows={4}
          className="w-full backdrop-blur-md bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500/50 resize-none"
        />
      </div>

      {/* Submit Button */}
      <GlassButton
        type="submit"
        fullWidth
        size="lg"
        loading={loading}
      >
        {initialData ? 'Update Product' : 'Add Product'}
      </GlassButton>
    </form>
  )
}

export default ProductForm