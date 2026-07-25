'use client'

import { motion } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'

const Reviews = () => {
  const reviews = [
    {
      id: 1,
      name: 'Ayesha Khan',
      rating: 5,
      comment: 'Excellent hostel with great security and amenities. The staff is very supportive and the environment is perfect for studies.',
      university: 'NUST',
      image: '/images/review-1.jpg',
    },
    {
      id: 2,
      name: 'Fatima Ali',
      rating: 5,
      comment: 'Best decision I made! The hostel feels like home. Clean, safe, and the community is amazing.',
      university: 'FAST-NUCES',
      image: '/images/review-2.jpg',
    },
    {
      id: 3,
      name: 'Zainab Hassan',
      rating: 5,
      comment: 'Outstanding facilities and 24/7 security. The management really cares about students wellbeing.',
      university: 'COMSATS',
      image: '/images/review-3.jpg',
    },
    {
      id: 4,
      name: 'Maryam Ahmed',
      rating: 5,
      comment: 'The WiFi is super fast, rooms are clean, and the food is delicious. Highly recommended!',
      university: 'ARID Agriculture University',
      image: '/images/review-4.jpg',
    },
    {
      id: 5,
      name: 'Hira Usman',
      rating: 5,
      comment: 'Safe, comfortable, and affordable. The perfect place for female students in Rawalpindi.',
      university: 'NUML',
      image: '/images/review-5.jpg',
    },
  ]

  return (
    <section className="section-padding bg-white" id="reviews">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Google Reviews</h2>
          <p className="section-subtitle">
            See what our residents say about their experience at Ammara Girls Hostel
          </p>
        </motion.div>

        {/* Reviews Carousel */}
        <div className="relative max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.slice(0, 3).map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card p-6"
              >
                {/* Stars */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={18} className="fill-accent text-accent" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-text-secondary mb-6 leading-relaxed">
                  "{review.comment}"
                </p>

                {/* User Info */}
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-bold text-lg">
                      {review.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-text-primary">{review.name}</div>
                    <div className="text-sm text-text-secondary">{review.university}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors hidden lg:flex"
            aria-label="Previous reviews"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors hidden lg:flex"
            aria-label="Next reviews"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="text-center mt-12">
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center space-x-2"
          >
            <span>View All Reviews</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Reviews