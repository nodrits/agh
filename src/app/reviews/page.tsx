'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const ReviewsPage = () => {
  const reviews = [
    {
      id: 1,
      name: 'Ayesha Khan',
      rating: 5,
      comment: 'Excellent hostel with great security and amenities. The staff is very supportive and the environment is perfect for studies.',
      university: 'NUST',
      course: 'Computer Science',
    },
    {
      id: 2,
      name: 'Fatima Ali',
      rating: 5,
      comment: 'Best decision I made! The hostel feels like home. Clean, safe, and the community is amazing.',
      university: 'FAST-NUCES',
      course: 'Software Engineering',
    },
    {
      id: 3,
      name: 'Zainab Hassan',
      rating: 5,
      comment: 'Outstanding facilities and 24/7 security. The management really cares about students wellbeing.',
      university: 'COMSATS',
      course: 'Electrical Engineering',
    },
    {
      id: 4,
      name: 'Maryam Ahmed',
      rating: 5,
      comment: 'The WiFi is super fast, rooms are clean, and the food is delicious. Highly recommended!',
      university: 'ARID Agriculture University',
      course: 'Agriculture Sciences',
    },
    {
      id: 5,
      name: 'Hira Usman',
      rating: 5,
      comment: 'Safe, comfortable, and affordable. The perfect place for female students in Rawalpindi.',
      university: 'NUML',
      course: 'Business Administration',
    },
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
              Student Reviews
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8">
              See what our residents say about their experience at Ammara Girls Hostel
            </p>
          </motion.div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="section-padding bg-secondary-bg">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card p-6 relative"
              >
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 text-accent/20">
                  <Quote size={48} />
                </div>

                {/* Stars */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={18} className="fill-accent text-accent" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-text-secondary leading-relaxed mb-6 relative z-10">
                  "{review.comment}"
                </p>

                {/* User Info */}
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-bold text-lg">
                      {review.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-text-primary">{review.name}</div>
                    <div className="text-sm text-text-secondary">{review.course}</div>
                    <div className="text-sm text-accent">{review.university}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-text-secondary mb-6">
              Ready to experience the Ammara difference?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/enroll" className="btn-primary inline-block">
                Enroll Now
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

export default ReviewsPage