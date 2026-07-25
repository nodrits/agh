'use client'

import { motion } from 'framer-motion'
import { Play } from 'lucide-react'

const VideoShowcase = () => {
  return (
    <section className="section-padding bg-primary text-white" id="video">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Experience Life at Ammara
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Take a virtual tour of our hostel and discover the vibrant community, 
            modern facilities, and homely atmosphere that make us special.
          </p>
        </motion.div>

        {/* Video Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative max-w-5xl mx-auto aspect-video rounded-2xl overflow-hidden shadow-2xl"
        >
          <img
            src="/images/video-thumbnail.jpg"
            alt="Video thumbnail"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <button
              className="w-20 h-20 bg-accent rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-2xl"
              aria-label="Play video"
            >
              <Play size={32} className="text-white ml-1" fill="white" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default VideoShowcase