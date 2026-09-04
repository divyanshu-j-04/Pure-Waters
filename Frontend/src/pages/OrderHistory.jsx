import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Package, Clock, Truck, CheckCircle2, XCircle } from 'lucide-react'
import api from '../services/api'

const OrderHistory = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchOrderHistory = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await api.get('/api/user/get-user-orders')

      if (response.data?.ordersList) {
        setOrders(response.data.ordersList)
      } else if (Array.isArray(response.data)) {
        setOrders(response.data)
      } else {
        setOrders([])
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch order history.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchOrderHistory()
  }, [])

  const sortedOrders = React.useMemo(() => {
    const getStatusPriority = (status) => {
      const s = status?.toLowerCase()
      if (s === 'pending') return 1
      if (s === 'delivered') return 2
      return 3
    }

    return [...orders].sort((a, b) => {
      return getStatusPriority(a.status) - getStatusPriority(b.status)
    })
  }, [orders])

  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Completed
          </span>
        )
      case 'delivered':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
            <Truck className="w-3.5 h-3.5" />
            Delivered
          </span>
        )
      case 'shipped':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
            <Truck className="w-3.5 h-3.5" />
            Shipped
          </span>
        )
      case 'cancelled':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700">
            <XCircle className="w-3.5 h-3.5" />
            Cancelled
          </span>
        )
      case 'pending':
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">
            <Clock className="w-3.5 h-3.5" />
            Pending
          </span>
        )
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      <header className="sticky top-0 z-10 bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/order-now"
              className="flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#08396e] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </Link>
            <h1 className="text-xl font-bold text-[#08396e]">Order History</h1>
          </div>
          <Link
            to="/order-now"
            className="text-xs sm:text-sm font-semibold bg-[#08396e] hover:bg-[#062c57] text-white px-3.5 py-2 rounded-xl transition-all"
          >
            Order Now
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {loading ? (
          <div className="text-center py-16 text-slate-500">
            <p className="text-sm">Loading your orders...</p>
          </div>
        ) : error ? (
          <div className="p-4 rounded-xl bg-red-50 text-red-700 border border-red-200 text-sm text-center">
            {error}
          </div>
        ) : sortedOrders.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8">
            <Package className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h2 className="text-lg font-bold text-slate-800">No Orders Found</h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 mb-5">
              You haven't placed any water orders yet.
            </p>
            <Link
              to="/order-now"
              className="inline-block bg-[#08396e] text-white px-5 py-2 rounded-xl text-sm font-medium hover:bg-[#062c57]"
            >
              Place an Order
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {sortedOrders.map((order) => {
              const orderId = order._id || order.id || ''
              const customer = order.customerDetails || {}
              const date = order.createdAt
                ? new Date(order.createdAt).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric'
                  })
                : 'Recent'

              return (
                <div
                  key={orderId}
                  className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden"
                >
                  <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 bg-slate-50/50">
                    <div>
                      <p className="text-xs text-slate-500 font-mono">
                        Order #{orderId.toString().slice(-8).toUpperCase()}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">{date}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      {getStatusBadge(order.status)}
                      <span className="text-base sm:text-lg font-bold text-[#08396e]">
                        ₹{order.totalPrice}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 sm:p-5">
                    <div className="space-y-3 mb-4">
                      {order.products?.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between gap-4 py-2 border-b border-slate-100 last:border-0"
                        >
                          <div className="flex items-center gap-3">
                            <img
                              src={item.productImg}
                              alt="Product"
                              className="w-12 h-12 object-cover rounded-xl border border-slate-200 bg-slate-50"
                            />
                            <div>
                              <p className="text-sm font-semibold text-slate-800">
                                Water Package
                              </p>
                              <p className="text-xs text-slate-500">
                                Quantity: {item.quantity}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-slate-100 text-xs text-slate-600 space-y-1">
                      <p className="font-semibold text-slate-800">
                        Deliver to: {customer.fullName} ({customer.phone})
                      </p>
                      <p>
                        {customer.address}, {customer.pincode}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}

export default OrderHistory