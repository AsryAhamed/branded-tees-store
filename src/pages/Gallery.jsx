// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { useState } from 'react'
import { X, ZoomIn } from 'lucide-react'
import GlassCard from '../components/common/GlassCard'

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null)

  const galleryImages = [
    {
      id: 1,
      url: 'https://via.placeholder.com/600x800?text=Nike+Collection',
      title: 'Nike Premium Collection',
      category: 'Men',
      color: 'from-blue-500/30 to-cyan-500/30'
    },
    {
      id: 2,
      url: 'https://via.placeholder.com/600x800?text=Adidas+Style',
      title: 'Adidas Athletic Wear',
      category: 'Ladies',
      color: 'from-pink-500/30 to-rose-500/30'
    },
    {
      id: 3,
      url: 'https://via.placeholder.com/800x600?text=Puma+Urban',
      title: 'Puma Urban Collection',
      category: 'Men',
      color: 'from-purple-500/30 to-indigo-500/30'
    },
    {
      id: 4,
      url: 'https://via.placeholder.com/600x800?text=Champion+Kids',
      title: 'Champion Kids Fun',
      category: 'Children',
      color: 'from-yellow-500/30 to-orange-500/30'
    },
    {
      id: 5,
      url: 'https://via.placeholder.com/800x600?text=Under+Armour',
      title: 'Under Armour Performance',
      category: 'Men',
      color: 'from-green-500/30 to-emerald-500/30'
    },
    {
      id: 6,
      url: 'https://via.placeholder.com/600x800?text=Reebok+Retro',
      title: 'Reebok Retro Series',
      category: 'Ladies',
      color: 'from-red-500/30 to-orange-500/30'
    },
    {
      id: 7,
      url: 'https://via.placeholder.com/600x800?text=Nike+Women',
      title: 'Nike Women Collection',
      category: 'Ladies',
      color: 'from-indigo-500/30 to-purple-500/30'
    },
    {
      id: 8,
      url: 'https://via.placeholder.com/800x600?text=Puma+Kids',
      title: 'Puma Kids Active',
      category: 'Children',
      color: 'from-cyan-500/30 to-blue-500/30'
    },
    {
      id: 9,
      url: 'https://via.placeholder.com/600x800?text=Adidas+Original',
      title: 'Adidas Original',
      category: 'Men',
      color: 'from-orange-500/30 to-red-500/30'
    },
  ]

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Our <span className="neon-text">Gallery</span>
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Explore our stunning collection through captivating visuals
          </p>
        </motion.div>

        {/* Masonry Gallery Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="break-inside-avoid"
            >
              <motion.div
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 5,
                  rotateX: 5,
                }}
                style={{ 
                  perspective: 1000,
                  transformStyle: 'preserve-3d' 
                }}
                className="relative group cursor-pointer overflow-hidden rounded-2xl"
                onClick={() => setSelectedImage(image)}
              >
                {/* Image Container */}
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${image.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay`} />
                  
                  {/* Info Overlay */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <span className="text-xs text-white/80 uppercase tracking-wider mb-2">
                      {image.category}
                    </span>
                    <h3 className="text-xl font-bold text-white mb-3">
                      {image.title}
                    </h3>
                    <div className="flex items-center gap-2 text-white/80">
                      <ZoomIn size={16} />
                      <span className="text-sm">Click to view</span>
                    </div>
                  </motion.div>
                </div>

                {/* 3D Border Effect */}
                <div className="absolute inset-0 border-2 border-white/20 rounded-2xl pointer-events-none group-hover:border-white/40 transition-colors" />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 bg-black/90 backdrop-blur-xl z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 p-2 backdrop-blur-md bg-white/10 hover:bg-white/20 rounded-full transition-colors"
              >
                <X size={24} />
              </button>

              {/* Image */}
              <motion.img
                layoutId={`image-${selectedImage.id}`}
                src={selectedImage.url}
                alt={selectedImage.title}
                className="w-full h-auto rounded-2xl"
              />

              {/* Info */}
              <GlassCard className="mt-6 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-white/60 uppercase tracking-wider mb-2">
                      {selectedImage.category}
                    </p>
                    <h2 className="text-2xl font-bold">{selectedImage.title}</h2>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default Gallery