import React from "react";
import {
  ShoppingBag,
  ShoppingCart,
  X,
  Plus,
  Minus,
  Trash2,
  ChevronRight,
  Clock,
  CheckCircle2,
  Droplets,
} from "lucide-react";

const Cart = ({
  isCartOpen,
  setIsCartOpen,
  cartItemsList,
  totalItemsCount,
  subtotal,
  deliveryFee,
  grandTotal,
  promoCode,
  setPromoCode,
  appliedPromoCode,
  promoError,
  promoDiscount,
  handleApplyPromoCode,
  isMinOrderMet,
  amountNeededForMinOrder,
  addToCart,
  removeFromCart,
  deleteItem,
  clearCart,
  setIsCheckoutOpen,
}) => {
  return (
    <>
      {totalItemsCount > 0 && !isCartOpen && (
        <div className="fixed bottom-3 sm:bottom-4 left-3 right-3 sm:left-4 sm:right-4 z-40 max-w-2xl mx-auto">
          <div className="bg-[#0b1c2e]/95 backdrop-blur-xl border border-cyan-400/40 rounded-2xl p-2.5 sm:p-4 flex items-center justify-between shadow-2xl shadow-cyan-500/20 animate-slide-up gap-2">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-cyan-500 text-slate-950 flex items-center justify-center font-black text-xs sm:text-base shrink-0">
                {totalItemsCount}
              </div>
              <div className="min-w-0">
                <p className="text-[11px] sm:text-xs text-slate-300 font-medium truncate">
                  {totalItemsCount} item{totalItemsCount > 1 ? "s" : ""} in cart
                </p>
                <p className="text-sm sm:text-lg font-extrabold text-white truncate">
                  ₹{subtotal}{" "}
                  {!isMinOrderMet && (
                    <span className="text-[10px] sm:text-xs font-normal text-amber-400 block sm:inline">
                      (Min ₹300)
                    </span>
                  )}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-bold px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-xl text-xs sm:text-sm shadow-md transition-all active:scale-95 cursor-pointer shrink-0"
            >
              <span>View Cart</span>
              <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>
          </div>
        </div>
      )}

      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
            <div className="w-screen max-w-full sm:max-w-md bg-[#081524] border-l border-cyan-900/50 shadow-2xl flex flex-col justify-between h-full">
              <div className="p-4 sm:p-5 border-b border-cyan-900/40 flex items-center justify-between bg-[#0b1b2d] shrink-0">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
                    <ShoppingBag className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-white">
                      Your Hydration Cart
                    </h2>
                    <p className="text-xs text-slate-400">
                      {totalItemsCount} item{totalItemsCount > 1 ? "s" : ""}{" "}
                      selected
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 sm:p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-3.5 sm:p-5 space-y-3 sm:space-y-4">
                {cartItemsList.length === 0 ? (
                  <div className="text-center py-16 sm:py-20">
                    <ShoppingCart className="h-12 w-12 sm:h-14 sm:w-14 text-slate-600 mx-auto mb-3" />
                    <h3 className="text-base font-bold text-slate-300">
                      Your cart is empty
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
                      Add products to get started.
                    </p>
                  </div>
                ) : (
                  <>
                    {!isMinOrderMet ? (
                      <div className="p-2.5 sm:p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-center gap-2.5">
                        <Clock className="h-4 w-4 shrink-0 text-amber-400" />
                        <span>
                          Add{" "}
                          <strong className="text-white font-bold">
                            ₹{amountNeededForMinOrder}
                          </strong>{" "}
                          more to reach minimum order value of ₹300
                        </span>
                      </div>
                    ) : (
                      <div className="p-2.5 sm:p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2.5">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                        <span>Minimum order requirement of ₹300 met!</span>
                      </div>
                    )}

                    {cartItemsList.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-2.5 sm:gap-3 p-2.5 sm:p-3 rounded-2xl bg-[#0d1e33] border border-cyan-900/30"
                      >
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl object-cover bg-slate-900 shrink-0"
                          />
                        ) : (
                          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-slate-900 flex items-center justify-center shrink-0">
                            <Droplets className="h-5 w-5 sm:h-6 sm:w-6 text-cyan-400/40" />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs sm:text-sm font-semibold text-white truncate">
                            {item.name}
                          </h4>
                          <p className="text-[11px] sm:text-xs text-cyan-400 font-bold">
                            ₹{item.price} each
                          </p>
                        </div>

                        <div className="flex items-center gap-1 sm:gap-1.5 bg-[#071322] p-1 rounded-xl border border-cyan-900/40 shrink-0">
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="w-6 h-6 rounded-lg bg-white/5 hover:bg-red-500/20 hover:text-red-400 text-slate-300 flex items-center justify-center transition-all cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-5 text-center text-xs font-bold text-cyan-300">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => addToCart(item.id)}
                            className="w-6 h-6 rounded-lg bg-cyan-500 text-slate-950 flex items-center justify-center transition-all font-bold cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => deleteItem(item.id)}
                          className="text-slate-500 hover:text-red-400 p-1 transition-all cursor-pointer shrink-0"
                          title="Remove item"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}

                    <div className="p-3.5 sm:p-4 rounded-2xl bg-[#0b1b2d] border border-cyan-900/30 space-y-2.5 sm:space-y-3 text-xs">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          placeholder="Enter promo code"
                          className="flex-1 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl bg-[#071322] border border-cyan-900/40 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-400"
                        />
                        <button
                          type="button"
                          onClick={handleApplyPromoCode}
                          className="px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400 transition-all cursor-pointer shrink-0"
                        >
                          Apply
                        </button>
                      </div>

                      {promoError && (
                        <div className="text-red-300 text-[11px]">
                          {promoError}
                        </div>
                      )}

                      {appliedPromoCode && (
                        <div className="text-emerald-300 text-[11px] font-medium">
                          Promo applied: {appliedPromoCode}
                        </div>
                      )}

                      <div className="flex justify-between text-slate-400">
                        <span>Items Subtotal</span>
                        <span className="text-slate-200 font-medium">
                          ₹{subtotal}
                        </span>
                      </div>
                      <div className="flex justify-between text-slate-400">
                        <span>Promo Discount</span>
                        <span className="text-emerald-400 font-medium">
                          -₹{promoDiscount}
                        </span>
                      </div>
                      <div className="flex justify-between text-slate-400">
                        <span>Delivery Charges</span>
                        <span>
                          {deliveryFee === 0 ? (
                            <span className="text-cyan-400 font-bold">
                              FREE
                            </span>
                          ) : (
                            `₹${deliveryFee}`
                          )}
                        </span>
                      </div>
                      <div className="pt-2 border-t border-cyan-900/40 flex justify-between text-xs sm:text-sm font-extrabold text-white">
                        <span>Grand Total</span>
                        <span className="text-cyan-300 text-sm sm:text-base">
                          ₹{grandTotal}
                        </span>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {cartItemsList.length > 0 && (
                <div className="p-4 sm:p-5 border-t border-cyan-900/40 bg-[#0b1b2d] space-y-2.5 sm:space-y-3 shrink-0">
                  <button
                    disabled={!isMinOrderMet}
                    onClick={() => {
                      if (!isMinOrderMet) return;
                      setIsCartOpen(false);
                      setIsCheckoutOpen(true);
                    }}
                    className={`w-full flex items-center justify-center gap-2 font-black py-3 sm:py-3.5 rounded-2xl shadow-xl text-xs sm:text-sm transition-all active:scale-95 ${
                      isMinOrderMet
                        ? "bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 shadow-cyan-500/20 cursor-pointer"
                        : "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"
                    }`}
                  >
                    <span className="truncate">
                      {isMinOrderMet
                        ? "Proceed to Checkout"
                        : `Add ₹${amountNeededForMinOrder} More (Min. ₹300)`}
                    </span>
                    {isMinOrderMet && <ChevronRight className="h-4 w-4 shrink-0" />}
                  </button>
                  <button
                    onClick={clearCart}
                    className="w-full text-center text-xs text-slate-400 hover:text-red-400 transition-colors cursor-pointer"
                  >
                    Clear Cart
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Cart;
