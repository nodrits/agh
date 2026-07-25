'use client'

import { motion } from 'framer-motion'
import { Phone, Clock } from 'lucide-react'

const AnnouncementBar = () => {
  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-primary text-white py-2.5 px-4"
    >
      <div className="container-custom flex flex-col sm:flex-row items-center justify-between text-sm">
        <div className="flex items-center space-x-6">
          <a href="tel:03425056818" className="flex items-center space-x-2 hover:text-accent transition-colors">
            <Phone size={16} />
            <span className="font-medium">0342 5056818</span>
          </a>
          <div className="flex items-center space-x-2">
            <Clock size={16} />
            <span>Office Hours: 9:00 AM - 6:00 PM</span>
          </div>
        </div>
        <div className="mt-2 sm:mt-0">
          <span className="text-accent font-medium">Limited Rooms Available - Enroll Now!</span>
        </div>
      </div>
    </motion.div>
  )
}

export default AnnouncementBar