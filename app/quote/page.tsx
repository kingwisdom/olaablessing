import type { Metadata } from 'next'
import Link from 'next/link'
import { QuoteForm } from './quote-form'
import { CheckCircle, ArrowLeft, Shield, Clock, Award, Globe } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Get a Free Quote | OLAABLESSING International Business Solutions',
  description: 'Request a free quote for our business services including agriculture, oil & gas, real estate, logistics, and more. Quick response within 24 hours.',
}

const benefits = [
  'Free consultation with no obligations',
  'Response within 24 business hours',
  'Customized solutions for your needs',
  'Competitive pricing across all services',
  'CAC registered and certified company',
]

const trustPoints = [
  { icon: Shield, text: 'CAC Certified' },
  { icon: Clock, text: '24hr Response' },
  { icon: Award, text: '5+ Years Experience' },
  { icon: Globe, text: 'Global Network' },
]

export default function QuotePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold">OB</span>
              </div>
              <div className="hidden sm:block">
                <p className="font-serif font-bold text-foreground">OLAABLESSING</p>
                <p className="text-xs text-muted-foreground">International Business Solutions</p>
              </div>
            </Link>
            <Link 
              href="/"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Column - Info */}
          <div>
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              Free Quote Request
            </div>
            
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
              Get Your Free Business Quote Today
            </h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Tell us about your business needs and our team will provide a customized 
              solution with competitive pricing. No obligations, just expert advice.
            </p>

            {/* Benefits List */}
            <div className="space-y-4 mb-10">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Trust Points */}
            <div className="grid grid-cols-2 gap-4">
              {trustPoints.map((point) => (
                <div 
                  key={point.text}
                  className="flex items-center gap-3 bg-muted p-4 rounded-lg"
                >
                  <point.icon className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium text-foreground">{point.text}</span>
                </div>
              ))}
            </div>

            {/* Contact Info */}
            <div className="mt-10 p-6 bg-primary/5 border border-primary/20 rounded-xl">
              <p className="font-semibold text-foreground mb-2">Prefer to speak directly?</p>
              <p className="text-muted-foreground text-sm mb-4">
                Our business development team is available Monday - Friday, 8AM - 6PM.
              </p>
              <a 
                href="tel:+2348000000000"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
              >
                Call: +234 800 000 0000
              </a>
            </div>
          </div>

          {/* Right Column - Form */}
          <div>
            <QuoteForm />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-12">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} OLAABLESSING International Business Solutions Ltd
            </p>
            <p className="text-sm text-muted-foreground">
              CAC Registered • Stamp Duty Cert: 2021-9627-23670-16422
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
