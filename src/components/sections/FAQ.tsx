'use client'

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: 'Is the hostel secure?',
      answer: 'Yes, we provide 24/7 security with CCTV surveillance, secure entry systems, and trained security personnel. The safety of our residents is our top priority.',
    },
    {
      question: 'Are visitors allowed?',
      answer: 'Yes, visitors are allowed during designated hours (10:00 AM to 8:00 PM). All visitors must register at the reception and show valid ID proof.',
    },
    {
      question: 'Do rooms include WiFi?',
      answer: 'Yes, all rooms have high-speed WiFi connectivity. We provide 24/7 internet access for studying and personal use.',
    },
    {
      question: 'Is laundry available?',
      answer: 'Yes, we have both self-service laundry facilities and paid laundry services. The laundry room is available 24/7 with modern washing machines and dryers.',
    },
    {
      question: 'How can I enroll?',
      answer: 'You can enroll by filling out our online enrollment form, visiting our office, or contacting us via WhatsApp or phone. Our team will guide you through the entire process.',
    },
    {
      question: 'Are meals included?',
      answer: 'Yes, we provide nutritious home-cooked meals three times a day. Our menu is carefully planned to ensure balanced nutrition with vegetarian options available.',
    },
    {
      question: 'What is the refund policy?',
      answer: 'We have a flexible refund policy. Refunds are processed as per the terms mentioned in the agreement. Please contact the administration for detailed information.',
    },
    {
      question: 'Is there a curfew time?',
      answer: 'Yes, the hostel gate closes at 10:00 PM. All residents are expected to be inside the hostel premises by this time for safety reasons.',
    },
    {
      question: 'Do you provide power backup?',
      answer: 'Yes, we have 24/7 power backup with generators and inverters to ensure uninterrupted electricity supply for lights, fans, and WiFi.',
    },
    {
      question: 'Can I stay for short durations?',
      answer: 'Yes, we offer both long-term and short-term stay options. Short-term stays are available for students on internships, exams, or temporary assignments.',
    },
  ]

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="section-padding bg-white" id="faq">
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
            Find answers to common questions about our hostel facilities and policies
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
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-secondary-bg/50 transition-colors"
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

export default FAQ