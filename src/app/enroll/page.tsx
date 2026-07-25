'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Check, MessageCircle, User, Phone, Users } from 'lucide-react'

const EnrollPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    cnic: '',
    phone: '',
    guardianPhone: '',
    roomType: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const roomOptions = [
    { id: '3seater', name: '3 Seater Room', rent: 17500 },
    { id: '4seater', name: '4 Seater Room', rent: 16500 },
  ]

  const selectedRoom = roomOptions.find(room => room.id === formData.roomType)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!selectedRoom) return

    const securityDeposit = 2000
    const registrationFee = 3000
    const total = selectedRoom.rent + securityDeposit + registrationFee

    const message = `*New Enrollment Inquiry - Ammara Girls Hostel*

*Student Details:*
Name: ${formData.fullName}
CNIC/B-Form: ${formData.cnic}
Phone: ${formData.phone}
Guardian Phone: ${formData.guardianPhone}

*Room Selection:*
Room Type: ${selectedRoom.name}
Monthly Rent: Rs. ${selectedRoom.rent.toLocaleString()}

*Fee Breakdown:*
Room Rent: Rs. ${selectedRoom.rent.toLocaleString()}
Security Deposit (Refundable): Rs. ${securityDeposit.toLocaleString()}
Registration Fee (Non-refundable): Rs. ${registrationFee.toLocaleString()}

*Total First Month: Rs. ${total.toLocaleString()}*

Please confirm availability and next steps.`

    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/923425056818?text=${encodedMessage}`, '_blank')
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary-bg">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card p-12 max-w-2xl mx-auto text-center"
        >
          <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={48} className="text-success" />
          </div>
          <h2 className="text-3xl font-heading font-bold text-text-primary mb-4">
            Enrollment Inquiry Sent!
          </h2>
          <p className="text-text-secondary mb-8">
            Thank you for your interest in Ammara Girls Hostel. Your details have been sent via WhatsApp. 
            We will contact you shortly to confirm availability and complete the enrollment process.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://wa.me/923425056818" target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center justify-center space-x-2">
              <MessageCircle size={20} />
              <span>Open WhatsApp</span>
            </a>
            <a href="/" className="btn-secondary inline-block">
              Return to Home
            </a>
          </div>
        </motion.div>
      </div>
    )
  }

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
              Enrollment Form
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8">
              Fill out the form below to start your enrollment process
            </p>
          </motion.div>
        </div>
      </section>

      {/* Enrollment Form */}
      <section className="section-padding bg-secondary-bg">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="card p-8"
              >
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Full Name */}
                  <div>
                    <label className="block text-text-primary font-semibold mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Enter your full name"
                      />
                    </div>
                  </div>

                  {/* CNIC/B-Form */}
                  <div>
                    <label className="block text-text-primary font-semibold mb-2">
                      CNIC / B-Form Number *
                    </label>
                    <div className="relative">
                      <Users size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
                      <input
                        type="text"
                        required
                        value={formData.cnic}
                        onChange={(e) => setFormData({ ...formData, cnic: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Enter your CNIC or B-Form number"
                      />
                    </div>
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label className="block text-text-primary font-semibold mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Enter your phone number"
                      />
                    </div>
                  </div>

                  {/* Guardian Phone */}
                  <div>
                    <label className="block text-text-primary font-semibold mb-2">
                      Guardian/Parent Contact Number *
                    </label>
                    <div className="relative">
                      <Phone size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
                      <input
                        type="tel"
                        required
                        value={formData.guardianPhone}
                        onChange={(e) => setFormData({ ...formData, guardianPhone: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Enter guardian/parent phone number"
                      />
                    </div>
                  </div>

                  {/* Room Type */}
                  <div>
                    <label className="block text-text-primary font-semibold mb-2">
                      Select Room Type *
                    </label>
                    <select
                      required
                      value={formData.roomType}
                      onChange={(e) => setFormData({ ...formData, roomType: e.target.value })}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">Select a room type</option>
                      {roomOptions.map((room) => (
                        <option key={room.id} value={room.id}>
                          {room.name} - Rs. {room.rent.toLocaleString()}/month
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={!formData.roomType}
                    className="w-full bg-green-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-600 transition-all duration-300 hover:scale-105 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center space-x-2"
                  >
                    <MessageCircle size={20} />
                    <span>Send Details via WhatsApp</span>
                  </button>
                </form>
              </motion.div>
            </div>

            {/* Fee Summary */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="card p-6 sticky top-24"
              >
                <h3 className="text-2xl font-heading font-bold text-text-primary mb-6">
                  Fee Breakdown
                </h3>

                {selectedRoom ? (
                  <div className="space-y-4">
                    <div className="p-4 bg-secondary-bg rounded-lg">
                      <div className="font-semibold text-text-primary mb-1">
                        {selectedRoom.name}
                      </div>
                      <div className="text-sm text-text-secondary">Monthly Rent</div>
                      <div className="text-xl font-bold text-primary mt-2">
                        Rs. {selectedRoom.rent.toLocaleString()}
                      </div>
                    </div>

                    <div className="p-4 bg-secondary-bg rounded-lg">
                      <div className="font-semibold text-text-primary mb-1">
                        Security Deposit
                      </div>
                      <div className="text-sm text-text-secondary">Refundable</div>
                      <div className="text-xl font-bold text-primary mt-2">
                        Rs. 2,000
                      </div>
                    </div>

                    <div className="p-4 bg-secondary-bg rounded-lg">
                      <div className="font-semibold text-text-primary mb-1">
                        Registration Fee
                      </div>
                      <div className="text-sm text-text-secondary">Non-refundable</div>
                      <div className="text-xl font-bold text-primary mt-2">
                        Rs. 3,000
                      </div>
                    </div>

                    <div className="border-t border-border pt-4 mt-4">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-bold text-text-primary">Total First Month:</span>
                        <span className="text-2xl font-bold text-primary">
                          Rs. {(selectedRoom.rent + 2000 + 3000).toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-text-secondary mt-4">
                      * Security deposit of Rs. 2,000 is refundable at the time of checkout
                    </p>
                  </div>
                ) : (
                  <div className="text-center py-8 text-text-secondary">
                    <p>Please select a room type to see the fee breakdown</p>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default EnrollPage