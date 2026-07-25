'use client'

import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'

const AboutHero = () => {
  return (
    <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/80 to-primary/70 z-10" />
        <img
          src="/images/about-hero.jpg"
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
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold mb-6">
            About Ammara Girls Hostel
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-8">
            Building a safe, supportive community for female students and professionals since 2015
          </p>

          {/* Breadcrumb */}
          <div className="flex items-center justify-center space-x-2 text-sm">
            <a href="/" className="text-white/80 hover:text-white transition-colors">
              Home
            </a>
            <ChevronRight size={16} className="text-white/60" />
            <span className="text-white font-medium">About Us</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutHero