'use client'

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

const AboutFAQ = () => {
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
  ]

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="section-padding bg-secondary-bg" id="faq">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Find answers to common questions about our hostel
          </p>
        </motion.div>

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
      </div>
    </section>
  )
}

export default AboutFAQ