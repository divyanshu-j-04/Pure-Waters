import React from 'react'
import { Link } from 'react-router-dom'
import {
  X,
  User,
  Phone,
  MapPin,
  CheckCircle2,
  Check
} from 'lucide-react'

const OrderForm = ({
  isCheckoutOpen,
  setIsCheckoutOpen,
  orderSuccess,
  orderId,
  orderError,
  isSubmitting,
  isMinOrderMet,
  grandTotal,
  formData,
  handleInputChange,
  handlePlaceOrder,
  handleResetAfterOrder
}) => {
  if (!isCheckoutOpen) return null

  const handlePhoneKeyDown = (e) => {
    const allowedKeys = ['Backspace', 'ArrowLeft', 'ArrowRight', 'Delete', 'Tab']
    if (allowedKeys.includes(e.key) || e.ctrlKey || e.metaKey) {
      return
    }

    if (!/^[0-9]$/.test(e.key)) {
      e.preventDefault()
      return
    }

    const selectionLength = (e.target.selectionEnd || 0) - (e.target.selectionStart || 0)
    if ((formData.phone?.length || 0) >= 10 && selectionLength === 0) {
      e.preventDefault()
    }
  }

  const handlePhoneChange = (e) => {
    const numericValue = e.target.value.replace(/\D/g, '').slice(0, 10)
    handleInputChange({
      target: {
        name: 'phone',
        value: numericValue
      }
    })
  }

  const handlePincodeKeyDown = (e) => {
    const allowedKeys = ['Backspace', 'ArrowLeft', 'ArrowRight', 'Delete', 'Tab']
    if (allowedKeys.includes(e.key) || e.ctrlKey || e.metaKey) {
      return
    }

    if (!/^[0-9]$/.test(e.key)) {
      e.preventDefault()
      return
    }

    const selectionLength = (e.target.selectionEnd || 0) - (e.target.selectionStart || 0)
    if ((formData.pincode?.length || 0) >= 6 && selectionLength === 0) {
      e.preventDefault()
    }
  }

  const handlePincodeChange = (e) => {
    const numericValue = e.target.value.replace(/\D/g, '').slice(0, 6)
    handleInputChange({
      target: {
        name: 'pincode',
        value: numericValue
      }
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div
        onClick={() => !isSubmitting && setIsCheckoutOpen(false)}
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
      />

      <div className="relative w-full max-w-lg rounded-3xl bg-[#091726] border border-cyan-500/30 p-6 sm:p-8 shadow-2xl z-10 my-8">
        {!orderSuccess ? (
          <>
            <div className="flex items-center justify-between mb-6 border-b border-cyan-900/40 pb-4">
              <div>
                <h3 className="text-xl font-extrabold text-white">Delivery Details</h3>
                <p className="text-xs text-slate-400">Total payable: <span className="text-cyan-300 font-bold">₹{grandTotal}</span></p>
              </div>
              <button
                onClick={() => setIsCheckoutOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handlePlaceOrder} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-1/2 h-4 w-4 text-slate-400" />
                    <input
                      required
                      type="text"
                      name="fullName"
                      placeholder="e.g. Rahul Sharma"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#0d1e33] border border-cyan-900/40 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-1/2 h-4 w-4 text-slate-400" />
                    <input
                      required
                      type="tel"
                      name="phone"
                      minLength={10}
                      maxLength={10}
                      pattern="[0-9]{10}"
                      title="Please enter a valid 10-digit phone number"
                      placeholder="10-digit mobile"
                      value={formData.phone}
                      onKeyDown={handlePhoneKeyDown}
                      onChange={handlePhoneChange}
                      className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#0d1e33] border border-cyan-900/40 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Delivery Address</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <textarea
                    required
                    rows="3"
                    name="address"
                    placeholder="House / Flat No., Building, Street, Area"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#0d1e33] border border-cyan-900/40 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 resize-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Area Pincode</label>
                  <input
                    required
                    type="text"
                    name="pincode"
                    minLength={6}
                    maxLength={6}
                    pattern="[0-9]{6}"
                    title="Please enter a valid 6-digit pincode"
                    placeholder="e.g. 110001"
                    value={formData.pincode}
                    onKeyDown={handlePincodeKeyDown}
                    onChange={handlePincodeChange}
                    className="w-full px-3 py-2 rounded-xl bg-[#0d1e33] border border-cyan-900/40 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              {orderError && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs leading-relaxed">
                  {orderError}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting || !isMinOrderMet}
                className="w-full mt-4 flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-black py-3.5 rounded-2xl shadow-xl shadow-cyan-500/20 text-sm transition-all active:scale-95 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <CheckCircle2 className="h-5 w-5" />
                    <span>Confirm & Place Order (₹{grandTotal})</span>
                  </>
                )}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-cyan-500/20 border-2 border-cyan-400 text-cyan-300 flex items-center justify-center mx-auto animate-bounce">
              <Check className="h-8 w-8 stroke-[3]" />
            </div>
            <h3 className="text-2xl font-black text-white">Order Confirmed!</h3>
            <p className="text-xs text-slate-300 mx-auto leading-relaxed">
              Thank you, <span className="text-cyan-300 font-bold">{formData.fullName || 'Valued Customer'}</span>! Your Pure Water order has been placed successfully.
            </p>

            <div className="p-4 rounded-2xl bg-[#0d1e33] border border-cyan-900/40 text-xs text-left space-y-1.5 max-w-sm mx-auto">
              <div className="flex justify-between">
                <span className="text-slate-400">Order ID:</span>
                <span className="text-cyan-300 font-mono font-bold">{orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Total Amount:</span>
                <span className="text-white font-bold">₹{grandTotal}</span>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={handleResetAfterOrder}
                className="px-6 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-xs transition-all cursor-pointer"
              >
                Order More Items
              </button>
              <Link
                to="/"
                className="px-6 py-2.5 bg-white/5 hover:bg-white/10 text-slate-300 font-semibold rounded-xl text-xs border border-white/10 transition-all flex items-center justify-center gap-1.5"
              >
                Back to Home
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default OrderForm
