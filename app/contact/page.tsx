"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Leaf, Mail, Phone, MapPin, ChevronRight } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all fields")
      return
    }
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: "", email: "", subject: "", message: "" })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Leaf className="w-8 h-8 text-green-600" />
            <span className="font-bold text-xl text-neutral-900">FarmLink Ethiopia</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a href="/" className="text-neutral-700 hover:text-green-600">
              Home
            </a>
            <Link href="/login" className="text-neutral-700 hover:text-green-600">
              Login
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-r from-green-50 to-green-100 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="heading-lg text-neutral-900 mb-2">Get in Touch</h1>
          <p className="text-lg text-neutral-700">Have questions? We're here to help!</p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="flex-1 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Contact Methods */}
            <div className="md:col-span-1 space-y-6">
              <div className="bg-white rounded-xl p-6 border border-neutral-200">
                <div className="flex gap-4">
                  <Phone className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-neutral-900 mb-2">Phone</h3>
                    <p className="text-neutral-600">+251 115 552 2344</p>
                    <p className="text-sm text-neutral-500 mt-1">Mon-Fri, 8am-5pm EAT</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-neutral-200">
                <div className="flex gap-4">
                  <Mail className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-neutral-900 mb-2">Email</h3>
                    <p className="text-neutral-600">support@farmlink.et</p>
                    <p className="text-sm text-neutral-500 mt-1">We'll respond within 24 hours</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-neutral-200">
                <div className="flex gap-4">
                  <MapPin className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-neutral-900 mb-2">Address</h3>
                    <p className="text-neutral-600">Addis Ababa, Ethiopia</p>
                    <p className="text-sm text-neutral-500 mt-1">East Africa</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="md:col-span-2">
              <div className="bg-white rounded-xl p-8 border border-neutral-200">
                <h2 className="heading-md text-neutral-900 mb-6">Send us a Message</h2>
                {submitted ? (
                  <div className="text-center py-8">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <ChevronRight className="w-6 h-6 text-green-600" />
                    </div>
                    <h3 className="heading-sm text-neutral-900 mb-2">Message Sent!</h3>
                    <p className="text-neutral-600">Thank you for contacting us. We'll get back to you soon.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-2">Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-2">Email *</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">Subject</label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                        placeholder="What is this about?"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">Message *</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={6}
                        className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                        placeholder="Tell us what you think..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Map Embed */}
          <div className="bg-white rounded-xl overflow-hidden border border-neutral-200 h-96">
            <iframe
              width="100%"
              height="100%"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.658248181261!2d38.74677!3d9.02997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1sAddis%20Ababa%2C%20Ethiopia!2sEthiopia!5e0!3m2!1sen!2sus!4v1234567890"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-green-50 border-t border-green-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="heading-md text-neutral-900 mb-4">Ready to Join FarmLink?</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup?role=farmer"
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 font-semibold"
            >
              Join as Farmer
            </Link>
            <Link
              href="/signup?role=buyer"
              className="bg-white text-green-600 border-2 border-green-600 px-6 py-3 rounded-lg hover:bg-green-50 font-semibold"
            >
              Join as Buyer
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 text-neutral-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Leaf className="w-6 h-6 text-green-500" />
                <span className="font-bold text-white">FarmLink Ethiopia</span>
              </div>
              <p className="text-sm">Connecting farmers to markets, one transaction at a time.</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-green-400">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-400">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-400">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">For Farmers</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/signup?role=farmer" className="hover:text-green-400">
                    Get Started
                  </Link>
                </li>
                <li>
                  <a href="#" className="hover:text-green-400">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-400">
                    Resources
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">For Buyers</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/signup?role=buyer" className="hover:text-green-400">
                    Browse Products
                  </Link>
                </li>
                <li>
                  <a href="#" className="hover:text-green-400">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-400">
                    Support
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy; 2025 FarmLink Ethiopia. All rights reserved. Connecting Ethiopian farmers with fair prices.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-green-400 text-sm">
                Twitter
              </a>
              <a href="#" className="hover:text-green-400 text-sm">
                Facebook
              </a>
              <a href="#" className="hover:text-green-400 text-sm">
                Instagram
              </a>
              <a href="#" className="hover:text-green-400 text-sm">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
