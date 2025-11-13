"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Leaf, LogOut, Plus, Trash2, Edit, ImageIcon } from "lucide-react"

interface Product {
  id: string
  name: string
  price: number
  quantity: number
  unit: string
  image: string
}

export default function FarmerDashboard() {
  const router = useRouter()
  const [userData, setUserData] = useState<any>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    quantity: "",
    unit: "kg",
  })

  useEffect(() => {
    const user = sessionStorage.getItem("userData")
    const role = sessionStorage.getItem("userRole")
    if (!user || role !== "farmer") {
      router.push("/login")
      return
    }
    setUserData(JSON.parse(user))
    // Load demo products
    const demoProducts: Product[] = [
      { id: "1", name: "Teff", price: 45, quantity: 500, unit: "kg", image: "/placeholder.svg?key=teff" },
      { id: "2", name: "Coffee Beans", price: 380, quantity: 100, unit: "kg", image: "/placeholder.svg?key=coffee" },
      { id: "3", name: "Maize", price: 28, quantity: 1000, unit: "kg", image: "/placeholder.svg?key=maize" },
    ]
    setProducts(demoProducts)
  }, [router])

  const handleLogout = () => {
    sessionStorage.clear()
    router.push("/")
  }

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.price || !formData.quantity) {
      alert("Please fill all fields")
      return
    }
    if (editingId) {
      setProducts(
        products.map((p) =>
          p.id === editingId
            ? {
                ...p,
                name: formData.name,
                price: Number.parseFloat(formData.price),
                quantity: Number.parseFloat(formData.quantity),
                unit: formData.unit,
              }
            : p,
        ),
      )
      setEditingId(null)
    } else {
      setProducts([
        ...products,
        {
          id: Date.now().toString(),
          name: formData.name,
          price: Number.parseFloat(formData.price),
          quantity: Number.parseFloat(formData.quantity),
          unit: formData.unit,
          image: "/placeholder.svg?key=" + formData.name.toLowerCase(),
        },
      ])
    }
    setFormData({ name: "", price: "", quantity: "", unit: "kg" })
    setShowForm(false)
  }

  const handleEdit = (product: Product) => {
    setEditingId(product.id)
    setFormData({
      name: product.name,
      price: product.price.toString(),
      quantity: product.quantity.toString(),
      unit: product.unit,
    })
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    if (confirm("Delete this product?")) {
      setProducts(products.filter((p) => p.id !== id))
    }
  }

  if (!userData) return <div className="flex items-center justify-center h-screen">Loading...</div>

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
        <div className="grid md:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-xl p-6 border border-neutral-200">
              <h3 className="heading-sm text-neutral-900 mb-4">My Profile</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-semibold text-neutral-500 uppercase">Name</p>
                  <p className="text-neutral-900">{userData.name}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-neutral-500 uppercase">Phone</p>
                  <p className="text-neutral-900">{userData.phone}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-neutral-500 uppercase">Location</p>
                  <p className="text-neutral-900">{userData.location}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-neutral-500 uppercase">Primary Crop</p>
                  <p className="text-neutral-900">{userData.cropType || "Not specified"}</p>
                </div>
              </div>
              <button className="w-full mt-6 px-4 py-2 border border-green-600 text-green-600 rounded-lg hover:bg-green-50 font-medium">
                Edit Profile
              </button>
            </div>

            <div className="bg-green-50 rounded-xl p-6 border border-green-200 mt-6">
              <h4 className="font-semibold text-green-900 mb-2">Active Listings</h4>
              <p className="text-2xl font-bold text-green-600">{products.length}</p>
              <p className="text-sm text-green-700 mt-2">Total products for sale</p>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="heading-md text-neutral-900">My Products</h2>
              {!showForm && (
                <button
                  onClick={() => setShowForm(true)}
                  className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-medium"
                >
                  <Plus className="w-4 h-4" />
                  Add Product
                </button>
              )}
            </div>

            {/* Add/Edit Form */}
            {showForm && (
              <div className="bg-white rounded-xl p-6 border border-neutral-200 mb-6">
                <h3 className="heading-sm text-neutral-900 mb-4">{editingId ? "Edit Product" : "Add New Product"}</h3>
                <form onSubmit={handleAddProduct} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">Product Name *</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                        placeholder="e.g., Teff, Coffee"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        Price per {formData.unit} *
                      </label>
                      <input
                        type="number"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                        placeholder="45"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">Quantity *</label>
                      <input
                        type="number"
                        value={formData.quantity}
                        onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                        className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                        placeholder="500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">Unit</label>
                      <select
                        value={formData.unit}
                        onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                        className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                      >
                        <option value="kg">Kilogram (kg)</option>
                        <option value="bag">Bag</option>
                        <option value="liter">Liter</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex gap-3 pt-4">
                    <button
                      type="submit"
                      className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 font-medium"
                    >
                      {editingId ? "Update" : "Add"} Product
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowForm(false)
                        setEditingId(null)
                        setFormData({ name: "", price: "", quantity: "", unit: "kg" })
                      }}
                      className="flex-1 bg-neutral-200 text-neutral-700 py-2 rounded-lg hover:bg-neutral-300 font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Products List */}
            <div className="space-y-4">
              {products.length === 0 ? (
                <div className="bg-white rounded-xl p-12 text-center border border-neutral-200">
                  <ImageIcon className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
                  <p className="text-neutral-600">No products yet. Add your first listing!</p>
                </div>
              ) : (
                products.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-xl border border-neutral-200 overflow-hidden hover:shadow-lg transition-shadow"
                  >
                    <div className="flex flex-col md:flex-row gap-4 p-6">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="w-full md:w-24 h-24 rounded-lg object-cover bg-neutral-200"
                      />
                      <div className="flex-1">
                        <h4 className="heading-sm text-neutral-900">{product.name}</h4>
                        <p className="text-neutral-600 mt-1">
                          {product.quantity} {product.unit} @ {product.price} birr/{product.unit}
                        </p>
                        <p className="text-green-600 font-semibold mt-2">
                          Total Value: {(product.price * product.quantity).toLocaleString()} birr
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(product)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          <Edit className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
