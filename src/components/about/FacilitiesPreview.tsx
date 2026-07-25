'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const FacilitiesPreview = () => {
  const facilities = [
    { id: 1, src: '/images/facility-1.jpg', alt: 'Hostel Exterior', title: 'Exterior' },
    { id: 2, src: '/images/facility-2.jpg', alt: 'Reception', title: 'Reception' },
    { id: 3, src: '/images/facility-3.jpg', alt: 'Rooms', title: 'Rooms' },
    { id: 4, src: '/images/facility-4.jpg', alt: 'Kitchen', title: 'Kitchen' },
    { id: 5, src: '/images/facility-5.jpg', alt: 'Dining', title: 'Dining Hall' },
    { id: 6, src: '/images/facility-6.jpg', alt: 'Common Area', title: 'Common Area' },
  ]

  return (
    <section className="section-padding bg-secondary-bg">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Our Facilities</h2>
          <p className="section-subtitle">
            Take a look at our well-maintained facilities and comfortable spaces
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((facility, index) => (
            <motion.div
              key={facility.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="relative aspect-video rounded-xl overflow-hidden shadow-lg cursor-pointer group"
            >
              <Image
                src={facility.src}
                alt={facility.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white font-semibold text-lg">{facility.title}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FacilitiesPreview