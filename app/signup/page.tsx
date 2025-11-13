"use client"

import type React from "react"

import { useState, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"
import { Leaf, ChevronRight } from "lucide-react"

function SignupForm() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const role = searchParams.get("role") || "farmer"
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    cropType: "",
    businessType: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.phone) {
      alert("Please fill in all required fields")
      return
    }
    setSubmitted(true)
    // Store in sessionStorage for dashboard
    sessionStorage.setItem("userRole", role)
    sessionStorage.setItem("userData", JSON.stringify(formData))
    setTimeout(() => {
      router.push(role === "farmer" ? "/farmer/dashboard" : "/buyer/dashboard")
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white py-12 px-4">
      <div className="max-w-md mx-auto">
        <Link href="/" className="flex items-center justify-center gap-2 mb-8">
          <Leaf className="w-8 h-8 text-green-600" />
          <span className="font-bold text-xl text-neutral-900">FarmLink Ethiopia</span>
        </Link>

        <div className="bg-white rounded-xl shadow-lg p-8 border border-neutral-200">
          {submitted ? (
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <ChevronRight className="w-6 h-6 text-green-600" />
              </div>
              <h2 className="heading-sm text-neutral-900 mb-2">Welcome to FarmLink!</h2>
              <p className="text-neutral-600 mb-4">
                Setting up your {role === "farmer" ? "farmer" : "buyer"} account...
              </p>
              <div className="flex justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
              </div>
            </div>
          ) : (
            <>
              <h1 className="heading-md text-neutral-900 mb-2">Join as {role === "farmer" ? "Farmer" : "Buyer"}</h1>
              <p className="text-neutral-600 mb-6">Create your FarmLink account in minutes</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                    placeholder="+251..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">Location / Region *</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                    placeholder="e.g., Addis Ababa, Oromia"
                  />
                </div>

                {role === "farmer" && (
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Primary Crop Type</label>
                    <select
                      name="cropType"
                      value={formData.cropType}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                    >
                      <option value="">Select crop</option>
                      <option value="teff">Teff</option>
                      <option value="coffee">Coffee</option>
                      <option value="maize">Maize</option>
                      <option value="vegetables">Vegetables</option>
                      <option value="pulses">Pulses</option>
                      <option value="sesame">Sesame</option>
                    </select>
                  </div>
                )}

                {role === "buyer" && (
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Business Type</label>
                    <select
                      name="businessType"
                      value={formData.businessType}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                    >
                      <option value="">Select type</option>
                      <option value="exporter">Exporter</option>
                      <option value="wholesale">Wholesale Buyer</option>
                      <option value="retail">Retail</option>
                      <option value="cooperative">Cooperative</option>
                    </select>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                >
                  Create Account
                </button>
              </form>

              <p className="text-center text-sm text-neutral-600 mt-6">
                Already have an account?{" "}
                <Link href="/login" className="text-green-600 font-semibold hover:text-green-700">
                  Login
                </Link>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SignupForm />
    </Suspense>
  )
}
