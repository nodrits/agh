'use client'

import { motion } from 'framer-motion'
import { Wifi, Shirt, Utensils, BookOpen, Car, Flame, Droplets, Shield, Tv } from 'lucide-react'

const AmenitiesPreview = () => {
  const amenities = [
    { icon: Wifi, name: 'High-Speed WiFi', description: '24/7 internet connectivity' },
    { icon: Shirt, name: 'Laundry Service', description: 'Self-service & paid laundry' },
    { icon: Utensils, name: 'Dining Hall', description: 'Nutritious home-cooked meals' },
    { icon: BookOpen, name: 'Study Area', description: 'Quiet study spaces' },
    { icon: Car, name: 'Parking', description: 'Secure vehicle parking' },
    { icon: Flame, name: 'Kitchen', description: 'Fully equipped kitchen' },
    { icon: Droplets, name: 'Clean Water', description: 'RO purified water' },
    { icon: Shield, name: 'CCTV Security', description: '24/7 surveillance' },
    { icon: Tv, name: 'Recreation Room', description: 'TV & leisure area' },
  ]

  return (
    <section className="section-padding bg-white" id="amenities">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Our Amenities</h2>
          <p className="section-subtitle">
            Modern facilities and amenities designed for your comfort and convenience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {amenities.map((amenity, index) => (
            <motion.div
              key={amenity.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              className="glass-card p-6 flex items-start space-x-4 group cursor-pointer"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                <amenity.icon size={28} className="text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-heading font-bold text-text-primary mb-1">
                  {amenity.name}
                </h3>
                <p className="text-text-secondary text-sm">
                  {amenity.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AmenitiesPreview