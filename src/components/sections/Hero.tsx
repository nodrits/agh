'use client'

import { motion } from 'framer-motion'
import { ChevronDown, MessageCircle, Shield, Wifi, Utensils, Shirt } from 'lucide-react'

const Hero = () => {
  const trustBadges = [
    { icon: Shield, label: '24/7 Security' },
    { icon: Wifi, label: 'High-Speed WiFi' },
    { icon: Utensils, label: 'Nutritious Meals' },
    { icon: Shirt, label: 'Laundry Service' },
  ]

  const stats = [
    { value: '500+', label: 'Students Served' },
    { value: '50+', label: 'Rooms Available' },
    { value: '8+', label: 'Years of Trust' },
  ]

  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image/Video */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/80 to-primary/70 z-10" />
        <img
          src="/images/hero-bg.jpg"
          alt="Ammara Girls Hostel"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 container-custom text-center text-white px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold mb-6 leading-tight">
            Premium Accommodation for{' '}
            <span className="text-accent">Female Students</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto">
            Experience safe, comfortable, and homely living with modern amenities, 
            24/7 security, and a supportive community at Ammara Girls Hostel.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <a href="/#rooms" className="btn-accent w-full sm:w-auto">
              View Rooms
            </a>
            <a href="/enroll" className="btn-secondary w-full sm:w-auto">
              Enroll Now
            </a>
            <a
              href="https://wa.me/923425056818"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 bg-green-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-600 transition-all duration-300 hover:scale-105 w-full sm:w-auto"
            >
              <MessageCircle size={20} />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {trustBadges.map((badge, index) => (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                className="flex flex-col items-center space-y-2 bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20"
              >
                <badge.icon size={28} className="text-accent" />
                <span className="text-sm font-medium">{badge.label}</span>
              </motion.div>
            ))}
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 + index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-white/80">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center text-white/80 cursor-pointer"
        >
          <span className="text-sm mb-2">Scroll to explore</span>
          <ChevronDown size={24} />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero