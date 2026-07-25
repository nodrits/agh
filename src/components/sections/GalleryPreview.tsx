'use client'

import { motion } from 'framer-motion'
import { Image as ImageIcon } from 'lucide-react'

const GalleryPreview = () => {
  const images = [
    { id: 1, src: '/images/gallery-1.jpg', alt: 'Hostel Exterior' },
    { id: 2, src: '/images/gallery-2.jpg', alt: 'Reception Area' },
    { id: 3, src: '/images/gallery-3.jpg', alt: 'Room Interior' },
    { id: 4, src: '/images/gallery-4.jpg', alt: 'Dining Hall' },
    { id: 5, src: '/images/gallery-5.jpg', alt: 'Common Area' },
    { id: 6, src: '/images/gallery-6.jpg', alt: 'Study Area' },
  ]

  return (
    <section className="section-padding bg-secondary-bg" id="gallery">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Hostel Gallery</h2>
          <p className="section-subtitle">
            Take a visual tour of our premium facilities and comfortable living spaces
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div className="text-white">
                  <ImageIcon size={24} className="mb-2" />
                  <p className="font-medium">{image.alt}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="/gallery" className="btn-primary inline-block">
            View Full Gallery
          </a>
        </div>
      </div>
    </section>
  )
}

export default GalleryPreview