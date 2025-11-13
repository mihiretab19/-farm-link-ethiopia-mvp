"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Leaf } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    phone: "",
    password: "",
  })
  const [error, setError] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.phone || !formData.password) {
      setError("Please fill in all fields")
      return
    }
    // Demo login
    if (formData.phone === "+251911223344" && formData.password === "demo") {
      sessionStorage.setItem("userRole", "farmer")
      sessionStorage.setItem("userData", JSON.stringify({ name: "Demo Farmer", phone: formData.phone }))
      router.push("/farmer/dashboard")
    } else if (formData.phone === "+251922334455" && formData.password === "demo") {
      sessionStorage.setItem("userRole", "buyer")
      sessionStorage.setItem("userData", JSON.stringify({ name: "Demo Buyer", phone: formData.phone }))
      router.push("/buyer/dashboard")
    } else {
      setError("Invalid credentials. Demo: Phone +251911223344, Password: demo")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white py-12 px-4 flex flex-col">
      <div className="max-w-md mx-auto w-full">
        <Link href="/" className="flex items-center justify-center gap-2 mb-8">
          <Leaf className="w-8 h-8 text-green-600" />
          <span className="font-bold text-xl text-neutral-900">FarmLink Ethiopia</span>
        </Link>

        <div className="bg-white rounded-xl shadow-lg p-8 border border-neutral-200">
          <h1 className="heading-md text-neutral-900 mb-6">Login to Your Account</h1>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                placeholder="+251..."
              />
              <p className="text-xs text-neutral-500 mt-1">Demo: +251911223344</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                placeholder="••••••••"
              />
              <p className="text-xs text-neutral-500 mt-1">Demo: demo</p>
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Login
            </button>
          </form>

          <p className="text-center text-sm text-neutral-600 mt-6">
            Don't have an account?{" "}
            <Link href="/signup" className="text-green-600 font-semibold hover:text-green-700">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
