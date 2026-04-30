"use client"

import Link from 'next/link'
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

const navigation = {
  services: [
    { name: 'Agriculture & Agro-Allied', href: '#services' },
    { name: 'General Supplies', href: '#services' },
    { name: 'Real Estate', href: '#services' },
    { name: 'Oil & Gas', href: '#services' },
    { name: 'Logistics', href: '#services' },
    { name: 'Business Consulting', href: '#services' },
  ],
  company: [
    { name: 'About Us', href: '#about' },
    { name: 'Our Services', href: '#services' },
    { name: 'Why Choose Us', href: '#why-us' },
    { name: 'Contact', href: '#contact' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Cookie Policy', href: '#' },
  ],
}

const social = [
  { name: 'Facebook', icon: Facebook, href: 'https://facebook.com/olaaborninternational', color: 'hover:bg-blue-600' },
  { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/olaablessing_intl', color: 'hover:bg-gradient-to-br hover:from-purple-600 hover:via-pink-500 hover:to-orange-400' },
  { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/olaablessing_ng', color: 'hover:bg-sky-500' },
  { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/company/olaablessing-intl', color: 'hover:bg-blue-700' },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900/50 to-gray-900" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(120,_50,_180,_0.15),_transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(59,_130,_246,_0.1),_transparent_50%)]" />
      
      {/* Newsletter Section */}
      <div className="relative border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <motion.div 
            className="grid md:grid-cols-2 gap-8 items-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <h3 className="font-serif text-2xl font-bold text-white mb-2">Stay Updated</h3>
              <p className="text-white/60">
                Subscribe to our newsletter for business insights and updates.
              </p>
            </div>
            <form className="flex gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500 focus:bg-white/15 transition-all"
              />
              <motion.button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold rounded-xl shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all flex items-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Subscribe
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <motion.div 
                className="w-14 h-14 bg-gradient-to-r from-purple-600 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/25"
                whileHover={{ scale: 1.05, rotate: 5 }}
              >
                <span className="text-white font-bold text-xl">OB</span>
              </motion.div>
              <div>
                <p className="font-serif font-bold text-xl text-white">OLAABLESSING</p>
                <p className="text-xs text-white/50 tracking-wider">International Business Solutions</p>
              </div>
            </Link>
            <p className="text-white/60 leading-relaxed mb-6 max-w-sm">
              Your trusted partner for international trade, agriculture, real estate, 
              oil &amp; gas, logistics, and comprehensive business solutions.
            </p>
            <div className="space-y-3">
              <a href="tel:+2348123456789" className="flex items-center gap-3 text-white/60 hover:text-purple-400 transition-colors group">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-purple-500/20 transition-colors">
                  <Phone className="h-4 w-4" />
                </div>
                <span>+234 812 345 6789</span>
              </a>
              <a href="mailto:info@olaablessingintl.com" className="flex items-center gap-3 text-white/60 hover:text-pink-400 transition-colors group">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-pink-500/20 transition-colors">
                  <Mail className="h-4 w-4" />
                </div>
                <span>info@olaablessingintl.com</span>
              </a>
              <div className="flex items-center gap-3 text-white/60">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                  <MapPin className="h-4 w-4" />
                </div>
                <span>25 Marina Street, Lagos Island, Lagos</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-6">Services</h4>
            <ul className="space-y-3">
              {navigation.services.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-white/60 hover:text-purple-400 transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-1 h-1 bg-purple-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white mb-6">Company</h4>
            <ul className="space-y-3">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-white/60 hover:text-pink-400 transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-1 h-1 bg-pink-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-white mb-6">Legal</h4>
            <ul className="space-y-3">
              {navigation.legal.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-white/60 hover:text-orange-400 transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-1 h-1 bg-orange-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <p className="text-xs text-white/40 mb-3">Follow Us</p>
              <div className="flex gap-2">
                {social.map((item) => (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    className={`w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center ${item.color} transition-all group`}
                    aria-label={item.name}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <item.icon className="h-4 w-4 text-white/70 group-hover:text-white transition-colors" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-white/40">
              &copy; {currentYear} OLAABLESSING International Business Solutions Ltd. All rights reserved.
            </p>
            <p className="text-sm text-white/40 flex items-center gap-2">
              <span className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" />
              CAC Registered
              <span className="mx-2">•</span>
              <span className="font-mono">Cert: 2021-9627-23670</span>
            </p>
          </div>
        </div>
      </div>

      {/* Decorative Brand Mark */}
      <div className="relative max-w-7xl mx-auto px-6 pb-12">
        <div className="flex justify-center">
          <div className="text-[120px] font-serif font-bold text-white/[0.02] select-none">
            OBS
          </div>
        </div>
      </div>
    </footer>
  )
}
