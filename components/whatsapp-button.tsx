"use client"

import { useState } from 'react'
import { MessageCircle, X, Send } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false)
  
  const phoneNumber = '+2348123456789'
  const message = encodeURIComponent(
    "Hello OLAABLESSING International Business Solutions! I'm interested in learning more about your services."
  )
  const whatsappUrl = `https://wa.me/${phoneNumber.replace('+', '')}?text=${message}`

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {showTooltip && (
          <motion.div 
            className="absolute bottom-full right-0 mb-4 w-72"
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
          >
            <div className="relative bg-white rounded-2xl shadow-2xl border border-gray-100 p-5 overflow-hidden">
              {/* Gradient accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-400 to-emerald-500" />
              
              <button
                onClick={() => setShowTooltip(false)}
                className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
              
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <MessageCircle className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Need Quick Help?</p>
                  <p className="text-xs text-muted-foreground">We reply instantly</p>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground mb-4">
                Chat with us on WhatsApp for instant support and quick responses to your inquiries.
              </p>
              
              <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-3 rounded-xl font-medium shadow-lg shadow-green-500/25 hover:shadow-green-500/40 transition-all"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Send className="h-4 w-4" />
                Start Chat
              </motion.a>
            </div>
            
            {/* Arrow */}
            <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white border-r border-b border-gray-100 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Main Button */}
      <motion.button
        onClick={() => setShowTooltip(!showTooltip)}
        className="relative w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl shadow-xl shadow-green-500/30 flex items-center justify-center"
        aria-label="Contact on WhatsApp"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{ y: [0, -5, 0] }}
        transition={{ y: { duration: 2, repeat: Infinity, ease: "easeInOut" } }}
      >
        <MessageCircle className="h-8 w-8 text-white" />
        
        {/* Pulse Animation */}
        <motion.span 
          className="absolute inset-0 rounded-2xl bg-green-500"
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        
        {/* Notification dot */}
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white flex items-center justify-center">
          <span className="text-[8px] text-white font-bold">1</span>
        </span>
      </motion.button>
    </div>
  )
}
