"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Leaf, LogOut, Trash2, Eye, Users, ShoppingCart, BarChart3 } from "lucide-react"

interface User {
  id: string
  name: string
  role: string
  phone: string
  location: string
  joined: string
}

interface Listing {
  id: string
  name: string
  farmer: string
  price: number
  quantity: number
  status: "approved" | "flagged" | "pending"
  flagReason?: string
}

export default function AdminDashboard() {
  const router = useRouter()
  const [users, setUsers] = useState<User[]>([])
  const [listings, setListings] = useState<Listing[]>([])
  const [activeTab, setActiveTab] = useState<"overview" | "listings" | "users">("overview")
  const [filterStatus, setFilterStatus] = useState("all")

  useEffect(() => {
    // Check if admin is logged in (demo)
    const adminCode = prompt("Enter admin code to access dashboard:")
    if (adminCode !== "admin123") {
      router.push("/")
      return
    }

    // Demo data
    const demoUsers: User[] = [
      {
        id: "1",
        name: "Abebe Worku",
        role: "Farmer",
        phone: "+251911223344",
        location: "Sidamo",
        joined: "2025-01-15",
      },
      {
        id: "2",
        name: "Marta Assefa",
        role: "Farmer",
        phone: "+251922334455",
        location: "Addis Ababa",
        joined: "2025-01-16",
      },
      {
        id: "3",
        name: "Tekle Muleta",
        role: "Farmer",
        phone: "+251933445566",
        location: "Oromia",
        joined: "2025-01-17",
      },
      {
        id: "4",
        name: "Getenet Yalew",
        role: "Buyer",
        phone: "+251944556677",
        location: "Addis Ababa",
        joined: "2025-01-18",
      },
      {
        id: "5",
        name: "Global Exports Inc",
        role: "Buyer",
        phone: "+251955667788",
        location: "Addis Ababa",
        joined: "2025-01-19",
      },
    ]

    const demoListings: Listing[] = [
      { id: "1", name: "Teff - Premium Grade", farmer: "Abebe Worku", price: 45, quantity: 500, status: "approved" },
      {
        id: "2",
        name: "Coffee Beans - Sidamo",
        farmer: "Getenet Yalew",
        price: 380,
        quantity: 100,
        status: "approved",
      },
      { id: "3", name: "Maize - Bulk Order", farmer: "Marta Assefa", price: 28, quantity: 1000, status: "pending" },
      { id: "4", name: "Sesame Seeds", farmer: "Tekle Muleta", price: 120, quantity: 80, status: "approved" },
      {
        id: "5",
        name: "Vegetables Mix (Suspicious Pricing)",
        farmer: "Unknown",
        price: 5,
        quantity: 200,
        status: "flagged",
        flagReason: "Unrealistically low price",
      },
      { id: "6", name: "Pulses - Lentils", farmer: "Tekle Muleta", price: 85, quantity: 300, status: "approved" },
    ]

    setUsers(demoUsers)
    setListings(demoListings)
  }, [router])

  const handleLogout = () => {
    router.push("/")
  }

  const handleRemoveListing = (id: string) => {
    if (confirm("Remove this listing?")) {
      setListings(listings.filter((l) => l.id !== id))
    }
  }

  const handleApproveListing = (id: string) => {
    setListings(listings.map((l) => (l.id === id ? { ...l, status: "approved" } : l)))
  }

  const filteredListings = filterStatus === "all" ? listings : listings.filter((l) => l.status === filterStatus)

  const totalFarmers = users.filter((u) => u.role === "Farmer").length
  const totalBuyers = users.filter((u) => u.role === "Buyer").length
  const totalListings = listings.filter((l) => l.status === "approved").length

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <nav className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Leaf className="w-8 h-8 text-green-600" />
            <span className="font-bold text-xl text-neutral-900">FarmLink Admin</span>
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-neutral-200">
          {["overview", "listings", "users"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-4 py-2 font-medium capitalize border-b-2 transition-colors ${
                activeTab === tab
                  ? "text-green-600 border-green-600"
                  : "text-neutral-600 border-transparent hover:text-neutral-900"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            <h2 className="heading-md text-neutral-900">Dashboard Overview</h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl p-6 border border-neutral-200">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm font-semibold text-neutral-600 uppercase">Total Users</h4>
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <p className="text-3xl font-bold text-neutral-900">{users.length}</p>
                <p className="text-xs text-neutral-600 mt-2">
                  {totalFarmers} farmers, {totalBuyers} buyers
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 border border-neutral-200">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm font-semibold text-neutral-600 uppercase">Active Listings</h4>
                  <ShoppingCart className="w-5 h-5 text-green-600" />
                </div>
                <p className="text-3xl font-bold text-neutral-900">{totalListings}</p>
                <p className="text-xs text-neutral-600 mt-2">Approved & visible</p>
              </div>

              <div className="bg-white rounded-xl p-6 border border-neutral-200">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm font-semibold text-neutral-600 uppercase">Pending Review</h4>
                  <Eye className="w-5 h-5 text-amber-600" />
                </div>
                <p className="text-3xl font-bold text-neutral-900">
                  {listings.filter((l) => l.status === "pending").length}
                </p>
                <p className="text-xs text-neutral-600 mt-2">Awaiting approval</p>
              </div>

              <div className="bg-white rounded-xl p-6 border border-neutral-200">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm font-semibold text-neutral-600 uppercase">Flagged Items</h4>
                  <BarChart3 className="w-5 h-5 text-red-600" />
                </div>
                <p className="text-3xl font-bold text-neutral-900">
                  {listings.filter((l) => l.status === "flagged").length}
                </p>
                <p className="text-xs text-neutral-600 mt-2">Needs attention</p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-neutral-200">
              <h3 className="heading-sm text-neutral-900 mb-4">Recent Activity</h3>
              <div className="space-y-3 text-sm">
                <p className="text-neutral-600">
                  <span className="font-semibold text-neutral-900">Tekle Muleta</span> added Sesame Seeds listing
                </p>
                <p className="text-neutral-600">
                  <span className="font-semibold text-neutral-900">Global Exports Inc</span> joined as buyer
                </p>
                <p className="text-neutral-600">
                  <span className="font-semibold text-neutral-900">Marta Assefa</span> added Vegetables Mix listing
                  (flagged for low pricing)
                </p>
                <p className="text-neutral-600">
                  <span className="font-semibold text-neutral-900">Abebe Worku</span> updated Coffee Beans listing
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Listings Tab */}
        {activeTab === "listings" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="heading-md text-neutral-900">Manage Listings</h2>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              >
                <option value="all">All Listings</option>
                <option value="approved">Approved</option>
                <option value="pending">Pending</option>
                <option value="flagged">Flagged</option>
              </select>
            </div>

            <div className="space-y-4">
              {filteredListings.map((listing) => (
                <div key={listing.id} className="bg-white rounded-xl border border-neutral-200 p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <h4 className="heading-sm text-neutral-900">{listing.name}</h4>
                      <p className="text-sm text-neutral-600 mt-2">
                        Farmer: <span className="font-semibold">{listing.farmer}</span>
                      </p>
                      <p className="text-sm text-neutral-600">
                        Price: {listing.price} birr | Quantity: {listing.quantity}
                      </p>
                      {listing.flagReason && (
                        <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                          <p className="text-xs font-semibold text-red-900">Flag Reason:</p>
                          <p className="text-xs text-red-800">{listing.flagReason}</p>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          listing.status === "approved"
                            ? "bg-green-100 text-green-800"
                            : listing.status === "pending"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-red-100 text-red-800"
                        }`}
                      >
                        {listing.status === "approved"
                          ? "✓ Approved"
                          : listing.status === "pending"
                            ? "⏱ Pending"
                            : "⚠ Flagged"}
                      </span>
                      {listing.status === "pending" && (
                        <button
                          onClick={() => handleApproveListing(listing.id)}
                          className="px-3 py-1 bg-green-600 text-white rounded-lg text-xs font-semibold hover:bg-green-700"
                        >
                          Approve
                        </button>
                      )}
                      <button
                        onClick={() => handleRemoveListing(listing.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === "users" && (
          <div className="space-y-6">
            <h2 className="heading-md text-neutral-900">Manage Users</h2>
            <div className="grid gap-4">
              {users.map((user) => (
                <div key={user.id} className="bg-white rounded-xl border border-neutral-200 p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <h4 className="heading-sm text-neutral-900">{user.name}</h4>
                      <p className="text-sm text-neutral-600 mt-2">
                        <span className="font-semibold">{user.role}</span> • {user.location}
                      </p>
                      <p className="text-sm text-neutral-600">{user.phone}</p>
                      <p className="text-xs text-neutral-500 mt-2">Joined {user.joined}</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 border border-neutral-300 rounded-lg hover:bg-neutral-50 text-sm font-medium">
                        View Profile
                      </button>
                      <button className="px-4 py-2 text-red-600 border border-red-300 rounded-lg hover:bg-red-50 text-sm font-medium">
                        Suspend
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
