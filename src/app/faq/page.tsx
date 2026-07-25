'use client'

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: 'What makes Ammara Girls Hostel different from other hostels?',
      answer: 'Ammara Girls Hostel stands out with its 24/7 security, female-only environment, modern amenities, and a supportive community. We focus on creating a home-like atmosphere where residents feel safe, comfortable, and empowered.',
    },
    {
      question: 'How do you ensure the safety of residents?',
      answer: 'We have comprehensive security measures including 24/7 security personnel, CCTV surveillance, secure entry systems, visitor verification, and strict protocols. The safety of our residents is our top priority.',
    },
    {
      question: 'What amenities are included?',
      answer: 'We provide high-speed WiFi, laundry services, nutritious meals, study areas, parking, kitchen facilities, recreation rooms, and more. All amenities are designed to ensure a comfortable living experience.',
    },
    {
      question: 'Can parents visit their daughters?',
      answer: 'Yes, parents are welcome to visit during designated hours (10:00 AM to 8:00 PM). All visitors must register at reception and show valid ID. We also encourage parents to tour the facility before enrollment.',
    },
    {
      question: 'What is the enrollment process?',
      answer: 'The enrollment process is simple: fill out the online form, submit required documents, pay the security deposit, and sign the agreement. Our team will guide you through each step.',
    },
    {
      question: 'Are meals included in the rent?',
      answer: 'Meal plans are available as an add-on service. We have a fully functional mess facility that provides nutritious meals 3 times a day. You can choose to opt-in for meals when you enroll.',
    },
    {
      question: 'Is WiFi available?',
      answer: 'Yes, we provide high-speed WiFi connectivity throughout the hostel premises. All rooms have dedicated WiFi access for studying and personal use.',
    },
    {
      question: 'What is the refund policy for security deposit?',
      answer: 'The security deposit of Rs. 2,000 is fully refundable at the time of checkout, subject to deduction for any damages or outstanding dues. The refund is processed within 15-30 days.',
    },
    {
      question: 'Are there any nearby universities?',
      answer: 'Yes, we are conveniently located near NUST (3.5 km), FAST-NUCES (4.2 km), COMSATS (5.0 km), and other educational institutions in Rawalpindi.',
    },
    {
      question: 'What are the room types available?',
      answer: 'We offer 3 Seater Rooms (Rs. 17,500/month) and 4 Seater Rooms (Rs. 16,500/month). All rooms come with basic amenities including AC, attached bathroom, WiFi, study table, and wardrobe.',
    },
  ]

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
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
              Frequently Asked Questions
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8">
              Find answers to common questions about our hostel
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-secondary-bg">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="card overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/50 transition-colors"
                  aria-expanded={openIndex === index}
                >
                  <span className="font-semibold text-text-primary pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={24}
                    className={`text-primary flex-shrink-0 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <motion.div
                  initial={false}
                  animate={{
                    height: openIndex === index ? 'auto' : 0,
                    opacity: openIndex === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-5 text-text-secondary leading-relaxed">
                    {faq.answer}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-text-secondary mb-6">
              Still have questions? Contact us directly!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn-primary inline-block">
                Contact Us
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

export default FAQPage