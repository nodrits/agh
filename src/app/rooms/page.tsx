'use client'

import { motion } from 'framer-motion'
import { Check, MessageCircle, Eye } from 'lucide-react'
import Image from 'next/image'

const RoomsPage = () => {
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

  const additionalFees = [
    { name: 'Security Deposit', amount: 2000, type: 'Refundable' },
    { name: 'Registration Fee', amount: 3000, type: 'Non-refundable' },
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
              Our Room Options
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8">
              Choose from our comfortable and well-furnished rooms designed for your comfort and productivity
            </p>
          </motion.div>
        </div>
      </section>

      {/* Rooms Section */}
      <section className="section-padding bg-secondary-bg">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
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
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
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

          {/* Additional Fees */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="card p-8 max-w-4xl mx-auto"
          >
            <h3 className="text-2xl font-heading font-bold text-text-primary mb-6 text-center">
              Additional Fees
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {additionalFees.map((fee) => (
                <div key={fee.name} className="flex items-center justify-between p-4 bg-secondary-bg rounded-lg">
                  <div>
                    <div className="font-semibold text-text-primary">{fee.name}</div>
                    <div className="text-sm text-text-secondary">{fee.type}</div>
                  </div>
                  <div className="text-xl font-bold text-primary">
                    Rs. {fee.amount.toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <div className="text-center mt-12">
            <a href="/enroll" className="btn-primary inline-block">
              Enroll Now
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default RoomsPage