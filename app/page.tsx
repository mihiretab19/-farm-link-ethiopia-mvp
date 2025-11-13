"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronRight, Leaf, Users, TrendingUp, Star } from "lucide-react"

export default function Home() {
  const [activeTab, setActiveTab] = useState("farmers")

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="bg-white border-b border-neutral-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Leaf className="w-8 h-8 text-green-600" />
            <span className="font-bold text-xl text-neutral-900">FarmLink Ethiopia</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-neutral-700 hover:text-green-600">
              How it Works
            </a>
            <a href="#testimonials" className="text-neutral-700 hover:text-green-600">
              Testimonials
            </a>
            <a href="/contact" className="text-neutral-700 hover:text-green-600">
              Contact
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-neutral-700 hover:text-green-600 font-medium">
              Login
            </Link>
            <Link
              href="/signup"
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-medium"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-50 to-green-100 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="heading-lg text-neutral-900 mb-6">Connecting Ethiopian Farmers to Markets</h1>
              <p className="text-lg text-neutral-700 mb-8 leading-relaxed">
                FarmLink brings farmers, buyers, and cooperatives together on one platform. Skip the middlemen, get fair
                prices, and grow your business.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/signup?role=farmer"
                  className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 font-semibold flex items-center justify-center gap-2"
                >
                  Join as Farmer
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/signup?role=buyer"
                  className="bg-white text-green-600 border-2 border-green-600 px-6 py-3 rounded-lg hover:bg-green-50 font-semibold flex items-center justify-center gap-2"
                >
                  Join as Buyer
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="bg-neutral-200 rounded-xl h-64 md:h-96 flex items-center justify-center">
              <img
                src="/ethiopian-farmers-harvesting-teff-crops-in-field.jpg"
                alt="Ethiopian farm"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="heading-md text-center text-neutral-900 mb-12">How FarmLink Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Users, title: "Create Account", desc: "Join as a farmer or buyer with just your basic info" },
              {
                icon: Leaf,
                title: "List or Browse",
                desc: "Farmers list crops, buyers browse and filter by type/location",
              },
              { icon: TrendingUp, title: "Connect & Trade", desc: "Message farmers directly and arrange fair prices" },
            ].map((step, i) => (
              <div key={i} className="bg-green-50 rounded-xl p-8 border border-green-200">
                <step.icon className="w-12 h-12 text-green-600 mb-4" />
                <h3 className="heading-sm text-neutral-900 mb-3">{step.title}</h3>
                <p className="text-neutral-700">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-16 md:py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="heading-md text-center text-neutral-900 mb-12">Success Stories from Our Community</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Abebe Worku",
                role: "Coffee Farmer, Sidamo",
                text: "FarmLink helped me sell my coffee directly to exporters. No more middlemen taking 40% of my profit!",
              },
              {
                name: "Marta Assefa",
                role: "Vegetable Farmer, Addis",
                text: "I can now reach 5 different buyers for my tomatoes and lettuce. Sales increased by 60% in 3 months.",
              },
              {
                name: "Tekle & Sons Cooperative",
                role: "Grain Cooperative, Oromia",
                text: "Managing orders and payments through FarmLink is transparent and efficient. Highly recommended!",
              },
            ].map((testimonial, i) => (
              <div key={i} className="bg-white rounded-xl p-8 border border-neutral-200">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-neutral-700 mb-4 italic">"{testimonial.text}"</p>
                <p className="font-semibold text-neutral-900">{testimonial.name}</p>
                <p className="text-sm text-neutral-600">{testimonial.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-green-600 text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="heading-md mb-4">Ready to Join FarmLink?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Start connecting today and transform how you trade agricultural products.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup?role=farmer"
              className="bg-white text-green-600 px-6 py-3 rounded-lg hover:bg-green-50 font-semibold"
            >
              Join as Farmer
            </Link>
            <Link
              href="/signup?role=buyer"
              className="bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800 font-semibold border border-white"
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
                  <Link href="/contact" className="hover:text-green-400">
                    Contact
                  </Link>
                </li>
                <li>
                  <a href="#" className="hover:text-green-400">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-400">
                    Terms
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">For Farmers</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/farmer/dashboard" className="hover:text-green-400">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <a href="#" className="hover:text-green-400">
                    Help Center
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">For Buyers</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/buyer/dashboard" className="hover:text-green-400">
                    Browse Products
                  </Link>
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
            <p>&copy; 2025 FarmLink Ethiopia. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-green-400">
                Twitter
              </a>
              <a href="#" className="hover:text-green-400">
                Facebook
              </a>
              <a href="#" className="hover:text-green-400">
                Instagram
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
