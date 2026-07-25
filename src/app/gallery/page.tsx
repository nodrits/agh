'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const GalleryPage = () => {
  const galleryImages = [
    { id: 1, src: '/images/gallery-1.jpg', alt: 'Hostel Exterior', title: 'Hostel Exterior' },
    { id: 2, src: '/images/gallery-2.jpg', alt: 'Reception Area', title: 'Reception Area' },
    { id: 3, src: '/images/gallery-3.jpg', alt: 'Room Interior', title: 'Room Interior' },
    { id: 4, src: '/images/gallery-4.jpg', alt: 'Common Area', title: 'Common Area' },
    { id: 5, src: '/images/gallery-5.jpg', alt: 'Dining Hall', title: 'Dining Hall' },
    { id: 6, src: '/images/gallery-6.jpg', alt: 'Study Area', title: 'Study Area' },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-primary to-primary/80 text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
              Photo Gallery
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8">
              Take a virtual tour of our hostel facilities and rooms
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section-padding bg-secondary-bg">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative aspect-video rounded-xl overflow-hidden shadow-lg cursor-pointer group"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <span className="text-white font-semibold text-lg">{image.title}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-text-secondary mb-6">
              Want to see more? Schedule a visit to our hostel!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn-primary inline-block">
                Schedule a Visit
              </a>
              <a
                href="https://wa.me/923425056818"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent inline-flex items-center justify-center space-x-2"
              >
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default GalleryPage