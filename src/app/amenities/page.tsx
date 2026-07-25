'use client'

import { motion } from 'framer-motion'
import { Wifi, Utensils, Shirt, Car, BookOpen, Dumbbell, Shield, Zap, Droplets } from 'lucide-react'

const AmenitiesPage = () => {
  const amenities = [
    {
      icon: Wifi,
      title: 'High-Speed WiFi',
      description: '24/7 high-speed internet connectivity throughout the hostel for studying and personal use.',
    },
    {
      icon: Zap,
      title: 'Generator/UPS Backup',
      description: 'Uninterrupted power supply with backup generator to ensure comfort during power outages.',
    },
    {
      icon: Utensils,
      title: 'Mess/Food Service',
      description: 'Nutritious and hygienic meals served 3 times a day in our fully functional mess facility.',
    },
    {
      icon: Shield,
      title: '24/7 Security & CCTV',
      description: 'Round-the-clock security personnel and complete CCTV surveillance for your safety.',
    },
    {
      icon: Shirt,
      title: 'Laundry Service',
      description: 'Convenient laundry facilities available for all residents.',
    },
    {
      icon: Droplets,
      title: 'Clean Water Supply',
      description: '24/7 clean water supply with water purification system.',
    },
    {
      icon: BookOpen,
      title: 'Study Area',
      description: 'Dedicated quiet study spaces for focused learning and academic excellence.',
    },
    {
      icon: Car,
      title: 'Parking',
      description: 'Secure parking facility for residents who own vehicles.',
    },
    {
      icon: Dumbbell,
      title: 'Recreation Room',
      description: 'Common area with indoor games and entertainment for relaxation.',
    },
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
              Our Amenities
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8">
              Modern facilities and services designed for your comfort and convenience
            </p>
          </motion.div>
        </div>
      </section>

      {/* Amenities Section */}
      <section className="section-padding bg-secondary-bg">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="section-title">What We Offer</h2>
            <p className="section-subtitle">
              Premium amenities to make your stay comfortable and hassle-free
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {amenities.map((amenity, index) => (
              <motion.div
                key={amenity.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="card p-6 text-center group"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <amenity.icon size={32} className="text-primary" />
                </div>
                <h3 className="text-xl font-heading font-bold text-text-primary mb-3">
                  {amenity.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {amenity.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-text-secondary mb-6">
              Ready to experience these amenities firsthand?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/enroll" className="btn-primary inline-block">
                Enroll Now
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

export default AmenitiesPage