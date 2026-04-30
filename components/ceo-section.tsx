"use client"

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Quote, Linkedin, Twitter, Mail } from 'lucide-react'

export function CEOSection() {
  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900/90 to-gray-900" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(120,_50,_180,_0.2),_transparent_70%)]" />
      
      {/* Decorative elements */}
      <motion.div 
        className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div 
        className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* CEO Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              {/* Main Image Container */}
              <div className="relative aspect-[4/5] max-w-md mx-auto lg:mx-0">
                {/* Gradient border effect */}
                <div className="absolute -inset-1 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded-3xl blur-sm" />
                
                <div className="relative h-full bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl overflow-hidden">
                  {/* Placeholder for CEO image - replace with actual image */}
                  <Image
                    src="/images/ceo-placeholder.jpg"
                    alt="Chief Olaoluwa Blessing - Founder & CEO"
                    fill
                    className="object-cover"
                  />
                  
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
                </div>
              </div>
              
              {/* Floating Stats Card */}
              <motion.div 
                className="absolute -bottom-6 -right-6 lg:right-auto lg:-left-6 bg-white rounded-2xl p-6 shadow-2xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <div className="text-center">
                  <p className="text-4xl font-bold gradient-text mb-1">15+</p>
                  <p className="text-sm text-muted-foreground">Years of Excellence</p>
                </div>
              </motion.div>
              
              {/* Decorative pattern */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-purple-500/30 rounded-2xl" />
            </div>
          </motion.div>
          
          {/* CEO Info */}
          <motion.div
            className="text-white"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="inline-block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent font-semibold mb-4 tracking-wider uppercase text-sm">
              Meet Our Visionary
            </p>
            
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Chief Olaoluwa{' '}
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
                Blessing
              </span>
            </h2>
            
            <p className="text-lg text-purple-300 font-medium mb-6">
              Founder & Chief Executive Officer
            </p>
            
            {/* Quote */}
            <div className="relative mb-8">
              <Quote className="absolute -top-2 -left-2 h-8 w-8 text-purple-500/30" />
              <blockquote className="pl-8 text-white/80 text-lg leading-relaxed italic">
                Our vision is to build bridges of prosperity across Africa and beyond. 
                Every partnership we forge, every project we undertake, is a step toward 
                creating lasting value and transforming communities through sustainable business practices.
              </blockquote>
            </div>
            
            <p className="text-white/60 leading-relaxed mb-8">
              With over 15 years of experience in international trade, agriculture, and business consulting, 
              Chief Olaoluwa Blessing founded OLAABLESSING International Business Solutions with a mission 
              to create a diversified conglomerate that serves as a catalyst for economic growth in Nigeria 
              and across the African continent. Under his leadership, the company has grown from a small 
              trading firm to a multi-sector enterprise serving clients across multiple industries.
            </p>
            
            {/* Credentials */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { label: 'Industries', value: '8+' },
                { label: 'Clients Served', value: '500+' },
                { label: 'Team Members', value: '150+' },
                { label: 'Countries', value: '12+' },
              ].map((stat, index) => (
                <motion.div 
                  key={stat.label}
                  className="bg-white/5 border border-white/10 rounded-xl p-4"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                >
                  <p className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    {stat.value}
                  </p>
                  <p className="text-sm text-white/50">{stat.label}</p>
                </motion.div>
              ))}
            </div>
            
            {/* Social Links */}
            <div className="flex items-center gap-4">
              <p className="text-sm text-white/40">Connect with the CEO:</p>
              <div className="flex gap-3">
                {[
                  { icon: Linkedin, href: 'https://linkedin.com/in/olaoluwa-blessing', color: 'hover:bg-blue-600' },
                  { icon: Twitter, href: 'https://twitter.com/olaoluwa_ceo', color: 'hover:bg-sky-500' },
                  { icon: Mail, href: 'mailto:ceo@olaablessingintl.com', color: 'hover:bg-pink-500' },
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center ${social.color} transition-all`}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <social.icon className="h-4 w-4 text-white/70 hover:text-white" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
