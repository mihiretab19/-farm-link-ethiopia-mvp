"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Leaf, LogOut, MessageSquare, Filter } from "lucide-react"

interface Product {
  id: string
  name: string
  price: number
  quantity: number
  unit: string
  farmerName: string
  location: string
  image: string
}

interface ContactMessage {
  productId: string
  farmerName: string
  message: string
}

export default function BuyerDashboard() {
  const router = useRouter()
  const [userData, setUserData] = useState<any>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [filter, setFilter] = useState({ crop: "all", location: "all" })
  const [showMessage, setShowMessage] = useState<string | null>(null)
  const [messageText, setMessageText] = useState("")
  const [sentMessages, setSentMessages] = useState<ContactMessage[]>([])

  useEffect(() => {
    const user = sessionStorage.getItem("userData")
    const role = sessionStorage.getItem("userRole")
    if (!user || role !== "buyer") {
      router.push("/login")
      return
    }
    setUserData(JSON.parse(user))

    // Load demo products from multiple farmers
    const demoProducts: Product[] = [
      {
        id: "1",
        name: "Teff",
        price: 45,
        quantity: 500,
        unit: "kg",
        farmerName: "Abebe Worku",
        location: "Sidamo",
        image: "/placeholder.svg?key=teff1",
      },
      {
        id: "2",
        name: "Coffee Beans",
        price: 380,
        quantity: 100,
        unit: "kg",
        farmerName: "Getenet Yalew",
        location: "Sidamo",
        image: "/placeholder.svg?key=coffee1",
      },
      {
        id: "3",
        name: "Maize",
        price: 28,
        quantity: 1000,
        unit: "kg",
        farmerName: "Marta Assefa",
        location: "Addis Ababa",
        image: "/placeholder.svg?key=maize1",
      },
      {
        id: "4",
        name: "Vegetables Mix",
        price: 35,
        quantity: 200,
        unit: "kg",
        farmerName: "Marta Assefa",
        location: "Addis Ababa",
        image: "/placeholder.svg?key=veg1",
      },
      {
        id: "5",
        name: "Sesame Seeds",
        price: 120,
        quantity: 80,
        unit: "kg",
        farmerName: "Tekle Muleta",
        location: "Oromia",
        image: "/placeholder.svg?key=sesame1",
      },
      {
        id: "6",
        name: "Pulses (Lentils)",
        price: 85,
        quantity: 300,
        unit: "kg",
        farmerName: "Tekle Muleta",
        location: "Oromia",
        image: "/placeholder.svg?key=pulses1",
      },
    ]
    setProducts(demoProducts)
    setFilteredProducts(demoProducts)
  }, [router])

  const handleLogout = () => {
    sessionStorage.clear()
    router.push("/")
  }

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target
    const newFilter = { ...filter, [name]: value }
    setFilter(newFilter)

    let filtered = products
    if (newFilter.crop !== "all") {
      filtered = filtered.filter((p) => p.name.toLowerCase().includes(newFilter.crop.toLowerCase()))
    }
    if (newFilter.location !== "all") {
      filtered = filtered.filter((p) => p.location === newFilter.location)
    }
    setFilteredProducts(filtered)
  }

  const handleSendMessage = (productId: string, farmerName: string) => {
    if (!messageText.trim()) {
      alert("Please type a message")
      return
    }
    setSentMessages([...sentMessages, { productId, farmerName, message: messageText }])
    setShowMessage(null)
    setMessageText("")
    alert(`Message sent to ${farmerName}!`)
  }

  if (!userData) return <div className="flex items-center justify-center h-screen">Loading...</div>

  const uniqueLocations = [...new Set(products.map((p) => p.location))]

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <nav className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Leaf className="w-8 h-8 text-green-600" />
            <span className="font-bold text-xl text-neutral-900">FarmLink Ethiopia</span>
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-neutral-700 hover:text-green-600 font-medium"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile & Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="md:col-span-1 bg-white rounded-xl p-6 border border-neutral-200">
            <h3 className="heading-sm text-neutral-900 mb-4">My Profile</h3>
            <p className="text-sm text-neutral-600">
              <span className="font-semibold text-neutral-900">{userData.name}</span>
            </p>
            <p className="text-sm text-neutral-600 mt-2">{userData.businessType}</p>
            <p className="text-sm text-neutral-600 mt-2">{userData.location}</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-semibold text-blue-900 mb-2">Available Products</h4>
            <p className="text-3xl font-bold text-blue-600">{filteredProducts.length}</p>
          </div>
          <div className="bg-green-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-semibold text-green-900 mb-2">Total Farmers</h4>
            <p className="text-3xl font-bold text-green-600">{new Set(products.map((p) => p.farmerName)).size}</p>
          </div>
          <div className="bg-amber-50 rounded-xl p-6 border border-amber-200">
            <h4 className="font-semibold text-amber-900 mb-2">Messages Sent</h4>
            <p className="text-3xl font-bold text-amber-600">{sentMessages.length}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl p-6 border border-neutral-200 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-neutral-600" />
            <h3 className="heading-sm text-neutral-900">Filter Products</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Crop Type</label>
              <select
                name="crop"
                value={filter.crop}
                onChange={handleFilterChange}
                className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              >
                <option value="all">All Crops</option>
                <option value="teff">Teff</option>
                <option value="coffee">Coffee</option>
                <option value="maize">Maize</option>
                <option value="vegetables">Vegetables</option>
                <option value="sesame">Sesame</option>
                <option value="pulses">Pulses</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Location</label>
              <select
                name="location"
                value={filter.location}
                onChange={handleFilterChange}
                className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              >
                <option value="all">All Locations</option>
                {uniqueLocations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <h2 className="heading-md text-neutral-900 mb-6">Available Products</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl border border-neutral-200 overflow-hidden hover:shadow-lg transition-shadow"
            >
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-48 object-cover bg-neutral-200"
              />
              <div className="p-6">
                <h4 className="heading-sm text-neutral-900">{product.name}</h4>
                <p className="text-sm text-neutral-600 mt-2">
                  Farmer: <span className="font-semibold text-neutral-900">{product.farmerName}</span>
                </p>
                <p className="text-sm text-neutral-600">
                  Location: <span className="font-semibold text-neutral-900">{product.location}</span>
                </p>

                <div className="mt-4 pt-4 border-t border-neutral-200">
                  <p className="text-sm text-neutral-600">Price:</p>
                  <p className="text-2xl font-bold text-green-600">
                    {product.price} birr/{product.unit}
                  </p>
                  <p className="text-sm text-neutral-600 mt-2">
                    Available: {product.quantity} {product.unit}
                  </p>
                </div>

                <button
                  onClick={() => setShowMessage(product.id)}
                  className="w-full mt-4 flex items-center justify-center gap-2 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 font-medium transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  Contact Farmer
                </button>
              </div>

              {/* Message Modal */}
              {showMessage === product.id && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                  <div className="bg-white rounded-xl max-w-md w-full p-6">
                    <h4 className="heading-sm text-neutral-900 mb-4">Contact {product.farmerName}</h4>
                    <p className="text-sm text-neutral-600 mb-4">
                      Product: {product.name} ({product.quantity} {product.unit} available)
                    </p>
                    <textarea
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      placeholder="Write your message..."
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none mb-4"
                      rows={4}
                    />
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleSendMessage(product.id, product.farmerName)}
                        className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 font-medium"
                      >
                        Send Message
                      </button>
                      <button
                        onClick={() => {
                          setShowMessage(null)
                          setMessageText("")
                        }}
                        className="flex-1 bg-neutral-200 text-neutral-700 py-2 rounded-lg hover:bg-neutral-300 font-medium"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="bg-white rounded-xl p-12 text-center border border-neutral-200">
            <p className="text-neutral-600">No products found matching your filters</p>
          </div>
        )}
      </div>
    </div>
  )
}
