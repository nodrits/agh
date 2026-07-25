'use client'

import { motion } from 'framer-motion'
import { MessageCircle, Eye, Check } from 'lucide-react'

const FeaturedRooms = () => {
  const rooms = [
    {
      id: 1,
      name: '3 Seater Room',
      rent: 17500,
      type: 'Triple Sharing',
      sharing: '3 Persons',
      image: '/images/room-1.jpg',
      facilities: ['AC', 'Attached Bathroom', 'WiFi', 'Study Table', 'Wardrobe', 'Laundry Service'],
      available: true,
    },
    {
      id: 2,
      name: '4 Seater Room',
      rent: 16500,
      type: 'Quad Sharing',
      sharing: '4 Persons',
      image: '/images/room-2.jpg',
      facilities: ['AC', 'Attached Bathroom', 'WiFi', 'Study Table', 'Wardrobe', 'Laundry Service'],
      available: true,
    },
  ]

  return (
    <section className="section-padding bg-secondary-bg" id="rooms">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Featured Rooms</h2>
          <p className="section-subtitle">
            Choose from our range of well-furnished rooms designed for comfort and productivity
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="card overflow-hidden group"
            >
              {/* Room Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {!room.available && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="bg-danger text-white px-4 py-2 rounded-lg font-semibold">
                      Currently Full
                    </span>
                  </div>
                )}
                <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Rs. {room.rent.toLocaleString()}/month
                </div>
              </div>

              {/* Room Details */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-2xl font-heading font-bold text-text-primary mb-2">
                    {room.name}
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-text-secondary">
                    <span className="bg-primary/10 text-primary px-3 py-1 rounded-full">
                      {room.type}
                    </span>
                    <span>{room.sharing}</span>
                  </div>
                </div>

                {/* Facilities */}
                <div className="space-y-2">
                  <h4 className="font-semibold text-text-primary text-sm">Facilities:</h4>
                  <div className="flex flex-wrap gap-2">
                    {room.facilities.map((facility) => (
                      <span
                        key={facility}
                        className="flex items-center space-x-1 text-xs bg-secondary-bg text-text-secondary px-2 py-1 rounded"
                      >
                        <Check size={12} className="text-success" />
                        <span>{facility}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <button className="flex-1 flex items-center justify-center space-x-2 bg-primary text-white px-4 py-3 rounded-lg hover:bg-primary/90 transition-colors">
                    <Eye size={18} />
                    <span>View Details</span>
                  </button>
                  <a
                    href="https://wa.me/923425056818"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 bg-green-500 text-white px-4 py-3 rounded-lg hover:bg-green-600 transition-colors"
                  >
                    <MessageCircle size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="/rooms" className="btn-primary inline-block">
            View All Rooms
          </a>
        </div>
      </div>
    </section>
  )
}

export default FeaturedRooms