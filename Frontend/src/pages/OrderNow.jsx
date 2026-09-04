import React, { useState, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Plus,
  Minus,
  ShoppingCart,
  ArrowLeft,
  Droplets,
  Sparkles,
  ShieldCheck,
  Truck,
  Package,
  History,
} from "lucide-react";
import api from "../services/api";
import Cart from "../components/Cart";
import OrderForm from "../components/OrderForm";

const MIN_ORDER_VALUE = 300;

const OrderNow = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

  const [cart, setCart] = useState({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromoCode, setAppliedPromoCode] = useState("");
  const [promoError, setPromoError] = useState("");

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [orderError, setOrderError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    pincode: "",
  });

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoadingProducts(true);
        const res = await api.get(
          "/api/user/get-all-products",
          { timeout: 5000 },
        );
        if (res.data?.productsList && res.data.productsList.length > 0) {
          const mapped = res.data.productsList.map((p) => ({
            id: p._id || p.id,
            name: p.name,
            price: Number(p.price) || 0,
            image: p.image || "",
            description: p.description || "",
          }));
          setProducts(mapped);
        } else {
          setProducts([]);
        }
      } catch (err) {
        console.error("Failed to fetch products:", err);
        setProducts([]);
      } finally {
        setLoadingProducts(false);
      }
    };

    fetchProducts();
  }, []);

  const addToCart = (productId) => {
    setCart((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1,
    }));
  };

  const removeFromCart = (productId) => {
    setCart((prev) => {
      const currentQty = prev[productId] || 0;
      if (currentQty <= 1) {
        const next = { ...prev };
        delete next[productId];
        return next;
      }
      return {
        ...prev,
        [productId]: currentQty - 1,
      };
    });
  };

  const deleteItem = (productId) => {
    setCart((prev) => {
      const next = { ...prev };
      delete next[productId];
      return next;
    });
  };

  const clearCart = () => {
    setCart({});
    setPromoCode("");
    setAppliedPromoCode("");
    setPromoError("");
  };

  const cartItemsList = useMemo(() => {
    return Object.entries(cart)
      .map(([id, qty]) => {
        const product = products.find((p) => String(p.id) === String(id));
        if (!product) return null;
        return {
          ...product,
          quantity: qty,
          itemTotal: product.price * qty,
        };
      })
      .filter(Boolean);
  }, [cart, products]);

  const totalItemsCount = useMemo(() => {
    return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  }, [cart]);

  const subtotal = useMemo(() => {
    return cartItemsList.reduce((sum, item) => sum + item.itemTotal, 0);
  }, [cartItemsList]);

  const deliveryFee = subtotal > 0 ? (subtotal >= 500 ? 0 : 30) : 0;
  const promoDiscount = useMemo(() => {
    if (appliedPromoCode.toUpperCase() === "PURE10") {
      return Math.round(subtotal * 0.1);
    }
    if (appliedPromoCode.toUpperCase() === "FREE15SPECIAL") {
      return Math.round(subtotal * 0.15);
    }
    if (appliedPromoCode.toUpperCase() === "FREE20SPECIAL") {
      return Math.round(subtotal * 0.2);
    }
    return 0;
  }, [appliedPromoCode, subtotal]);

  const grandTotal = subtotal - promoDiscount + deliveryFee;
  const isMinOrderMet = subtotal >= MIN_ORDER_VALUE;
  const amountNeededForMinOrder = Math.max(0, MIN_ORDER_VALUE - subtotal);

  const handleApplyPromoCode = () => {
    const normalizedCode = promoCode.trim().toUpperCase();

    if (!normalizedCode) {
      setPromoError("Enter a promo code");
      setAppliedPromoCode("");
      return;
    }

    if (normalizedCode === "PURE10") {
      setAppliedPromoCode(normalizedCode);
      setPromoError("");
      return;
    }

    if (normalizedCode === "FREE15SPECIAL") {
      setAppliedPromoCode(normalizedCode);
      setPromoError("");
      return;
    }

    if (normalizedCode === "FREE20SPECIAL") {
      setAppliedPromoCode(normalizedCode);
      setPromoError("");
      return;
    }

    setAppliedPromoCode("");
    setPromoError("Invalid promo code");
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!isMinOrderMet) return;

    setIsSubmitting(true);
    setOrderError("");

    try {
      const payload = {
        products: cartItemsList.map((item) => ({
          productId: item.id,
          productImg: item.image,
          quantity: item.quantity,
        })),
        totalPrice: grandTotal,
        customerDetails: formData,
      };

      const res = await api.post(
        "/api/user/create-order",
        payload,
        {
          timeout: 5000,
        },
      );

      if (res.data?.order?._id || res.data?.order?.id) {
        setOrderId(res.data.order._id || res.data.order.id);
        setOrderSuccess(true);
      } else {
        setOrderError(
          res.data?.message || "Failed to place order. Please try again.",
        );
      }
    } catch (err) {
      if (err.response?.data?.message) {
        setOrderError(err.response.data.message);
      } else {
        setOrderError(
          "Unable to connect to server. Please check your connection.",
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAfterOrder = () => {
    setOrderSuccess(false);
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
    setOrderError("");
    clearCart();
  };

  return (
    <div className="min-h-screen bg-[#070e17] text-slate-100 font-sans selection:bg-cyan-500 selection:text-black">
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] right-[10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl" />
      </div>

      <header className="sticky top-0 z-30 bg-[#070e17]/80 backdrop-blur-xl border-b border-cyan-900/30">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-4 min-w-0">
            <Link
              to="/"
              className="flex items-center gap-1.5 p-1.5 sm:p-2 rounded-xl bg-white/5 hover:bg-cyan-500/20 text-cyan-300 transition-all border border-white/10 hover:border-cyan-400/40 active:scale-95 text-xs sm:text-sm font-medium shrink-0"
              title="Return to Home"
            >
              <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Home</span>
            </Link>

            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-200 to-blue-400 truncate">
                  Pure
                </span>
                <span className="text-[10px] sm:text-xs font-bold text-cyan-400 border border-cyan-500/40 rounded px-1 py-0.5">
                  &copy;
                </span>
              </div>
              <span className="text-[9px] sm:text-xs tracking-wider sm:tracking-widest text-slate-400 uppercase font-semibold truncate">
                Packaged Drinking Water
              </span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-6 text-xs text-slate-300 font-medium shrink-0">
            <div className="flex items-center gap-2 bg-[#0d2238]/60 border border-cyan-500/20 px-3 py-1.5 rounded-full">
              <ShieldCheck className="h-4 w-4 text-cyan-400" />
              <span>100% RO Treated</span>
            </div>
            <div className="flex items-center gap-2 bg-[#0d2238]/60 border border-cyan-500/20 px-3 py-1.5 rounded-full">
              <Truck className="h-4 w-4 text-sky-400" />
              <span>Fast Delivery</span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              to="/order-history"
              className="relative flex items-center gap-1.5 sm:gap-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold px-2.5 py-1.5 sm:px-4 sm:py-2.5 rounded-xl sm:rounded-2xl shadow-lg shadow-cyan-500/20 transition-all hover:scale-105 active:scale-95 cursor-pointer text-xs sm:text-sm"
              title="Order History"
            >
              <History className="h-4 w-4 sm:h-5 sm:w-5 text-slate-950" />
              <span className="hidden sm:inline font-semibold">
                Order History
              </span>
            </Link>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-1.5 sm:gap-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold px-2.5 py-1.5 sm:px-4 sm:py-2.5 rounded-xl sm:rounded-2xl shadow-lg shadow-cyan-500/20 transition-all hover:scale-105 active:scale-95 cursor-pointer text-xs sm:text-sm"
            >
              <ShoppingCart className="h-4 w-4 sm:h-5 sm:w-5 text-slate-950" />
              <span className="hidden sm:inline font-semibold">Cart</span>
              {totalItemsCount > 0 ? (
                <span className="bg-slate-950 text-cyan-300 text-[10px] sm:text-xs px-1.5 py-0.5 sm:px-2 rounded-full font-extrabold animate-pulse">
                  {totalItemsCount}
                </span>
              ) : (
                <span className="bg-slate-950/20 text-slate-950 text-[10px] sm:text-xs px-1.5 py-0.5 sm:px-2 rounded-full font-bold">
                  0
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <section className="relative z-10 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-3 sm:pb-4">
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0c223c] via-[#091b2e] to-[#040c17] border border-cyan-500/30 p-5 sm:p-8 md:p-10 shadow-2xl">
          <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-cyan-400/10 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-400/30 px-3 py-1 rounded-full text-cyan-300 text-xs font-semibold w-fit">
              <Sparkles className="h-3.5 w-3.5 animate-spin text-cyan-400" />
              <span>Instant Fresh Water Delivery</span>
            </div>
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Order Pure Hydration, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-400">
                Delivered to your doorstep.
              </span>
            </h1>

            <div className="flex items-center gap-3 pt-1 sm:pt-2">
              <div className="flex items-center gap-2 bg-white/5 border border-dashed border-cyan-400/50 px-3 py-1.5 rounded-xl text-xs">
                <Package className="h-4 w-4 text-cyan-400 shrink-0" />
                <span className="text-slate-200">
                  Coupon code for 10% off :{" "}
                  <span className="text-cyan-300 font-bold">PURE10</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="relative z-10 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-6 pb-28">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Available Products
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Select the products avaliable here
            </p>
          </div>
          <div className="text-xs text-cyan-300 bg-cyan-500/10 border border-cyan-400/30 px-3 py-1.5 rounded-xl w-fit">
            Minimum Order: ₹300
          </div>
        </div>

        {loadingProducts ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <div className="w-12 h-12 border-4 border-cyan-400/20 border-t-cyan-400 rounded-full animate-spin" />
            <p className="text-slate-400 text-sm">
              Loading Pure Water catalog...
            </p>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-16 sm:py-20 bg-[#0d1f33]/40 rounded-2xl sm:rounded-3xl border border-cyan-900/30 p-6">
            <Droplets className="h-10 w-10 sm:h-12 sm:w-12 text-slate-500 mx-auto mb-3" />
            <h3 className="text-base sm:text-lg font-bold text-slate-200">
              No products available
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Please check back later or contact support.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {products.map((product) => {
              const quantityInCart = cart[product.id] || 0;

              return (
                <div
                  key={product.id}
                  className="group relative flex flex-col justify-between rounded-2xl sm:rounded-3xl bg-[#0a1726]/80 backdrop-blur-md border border-cyan-900/40 hover:border-cyan-400/50 p-4 sm:p-5 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/5 hover:-translate-y-1"
                >
                  <div>
                    <div className="relative w-full h-44 sm:h-52 rounded-xl sm:rounded-2xl overflow-hidden bg-slate-900 mb-3 sm:mb-4">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-500">
                          <Droplets className="h-12 w-12 text-cyan-400/40" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a1726] via-transparent to-transparent opacity-80" />
                    </div>

                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <h3 className="font-bold text-base sm:text-lg text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
                        {product.name}
                      </h3>
                    </div>

                    {product.description && (
                      <p className="text-slate-400 text-xs line-clamp-2 mb-3 leading-relaxed">
                        {product.description}
                      </p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-cyan-900/30 flex items-center justify-between gap-2 sm:gap-3">
                    <div>
                      <span className="text-xl sm:text-2xl font-black text-white">
                        ₹{product.price}
                      </span>
                      <span className="block text-[10px] text-cyan-400/80 font-medium">
                        Fast delivery
                      </span>
                    </div>

                    {quantityInCart === 0 ? (
                      <button
                        onClick={() => addToCart(product.id)}
                        className="flex items-center gap-1.5 bg-cyan-500 hover:bg-cyan-400 active:scale-95 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs sm:text-sm shadow-md shadow-cyan-500/20 transition-all cursor-pointer"
                      >
                        <Plus className="h-4 w-4" />
                        <span>Add</span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-2 bg-[#0d2744] border border-cyan-400/40 rounded-xl p-1 shadow-inner">
                        <button
                          onClick={() => removeFromCart(product.id)}
                          className="w-8 h-8 rounded-lg bg-[#071729] hover:bg-red-500/20 hover:text-red-400 text-white flex items-center justify-center transition-all active:scale-90 cursor-pointer"
                          title="Reduce quantity"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-6 text-center font-extrabold text-sm text-cyan-300">
                          {quantityInCart}
                        </span>
                        <button
                          onClick={() => addToCart(product.id)}
                          className="w-8 h-8 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 flex items-center justify-center transition-all active:scale-90 cursor-pointer font-bold"
                          title="Increase quantity"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <Cart
        isCartOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
        cartItemsList={cartItemsList}
        totalItemsCount={totalItemsCount}
        subtotal={subtotal}
        deliveryFee={deliveryFee}
        grandTotal={grandTotal}
        promoCode={promoCode}
        setPromoCode={setPromoCode}
        appliedPromoCode={appliedPromoCode}
        promoError={promoError}
        promoDiscount={promoDiscount}
        handleApplyPromoCode={handleApplyPromoCode}
        isMinOrderMet={isMinOrderMet}
        amountNeededForMinOrder={amountNeededForMinOrder}
        addToCart={addToCart}
        removeFromCart={removeFromCart}
        deleteItem={deleteItem}
        clearCart={clearCart}
        setIsCheckoutOpen={setIsCheckoutOpen}
      />

      <OrderForm
        isCheckoutOpen={isCheckoutOpen}
        setIsCheckoutOpen={setIsCheckoutOpen}
        orderSuccess={orderSuccess}
        orderId={orderId}
        orderError={orderError}
        isSubmitting={isSubmitting}
        isMinOrderMet={isMinOrderMet}
        grandTotal={grandTotal}
        formData={formData}
        handleInputChange={handleInputChange}
        handlePlaceOrder={handlePlaceOrder}
        handleResetAfterOrder={handleResetAfterOrder}
      />
    </div>
  );
};

export default OrderNow;
