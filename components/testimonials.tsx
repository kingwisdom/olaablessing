"use client"

import { Quote, Star } from 'lucide-react'
import { motion } from 'framer-motion'

const testimonials = [
  {
    content: "OLAABLESSING has been instrumental in streamlining our agricultural export operations. Their professionalism and attention to detail are unmatched.",
    author: "Adebayo Johnson",
    role: "CEO, AgroFresh Exports",
    initials: "AJ",
    gradient: "from-purple-500 to-pink-500",
    rating: 5,
  },
  {
    content: "We partnered with them for our logistics needs and were impressed by their efficiency and reliability. Highly recommended for any business.",
    author: "Chioma Okonkwo",
    role: "Operations Director, Swift Cargo Ltd",
    initials: "CO",
    gradient: "from-blue-500 to-cyan-500",
    rating: 5,
  },
  {
    content: "Their real estate advisory services helped us make informed investment decisions. Truly a trusted partner in business growth.",
    author: "Ibrahim Musa",
    role: "Managing Partner, Northern Investments",
    initials: "IM",
    gradient: "from-orange-500 to-red-500",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-white to-pink-50" />
      <div className="absolute top-20 right-0 w-72 h-72 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full blur-3xl opacity-40" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-gradient-to-br from-blue-200 to-cyan-200 rounded-full blur-3xl opacity-40" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="inline-block bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent font-semibold mb-4 tracking-wider uppercase text-sm">
            Testimonials
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            What Our{' '}
            <span className="gradient-text">Clients</span>{' '}
            Say
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Trusted by businesses across Nigeria and beyond for reliable, professional services.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="group"
            >
              <motion.div 
                className="relative bg-white rounded-3xl p-8 border border-gray-100 shadow-xl shadow-purple-500/5 hover:shadow-2xl hover:shadow-purple-500/10 transition-all h-full"
                whileHover={{ y: -8 }}
              >
                {/* Gradient accent */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${testimonial.gradient} rounded-t-3xl`} />
                
                {/* Quote icon */}
                <div className={`w-12 h-12 bg-gradient-to-br ${testimonial.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                  <Quote className="h-6 w-6 text-white" />
                </div>
                
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                <p className="text-foreground leading-relaxed mb-8 text-lg">
                  &quot;{testimonial.content}&quot;
                </p>
                
                <div className="flex items-center gap-4 mt-auto">
                  <div className={`w-14 h-14 bg-gradient-to-br ${testimonial.gradient} rounded-2xl flex items-center justify-center shadow-lg`}>
                    <span className="text-white font-bold text-lg">{testimonial.initials}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
