import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Clock, ChevronDown, CheckCircle2, XCircle, Loader2 } from "lucide-react";
import api from "../services/api";

const PendingOrdersPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [loadingId, setLoadingId] = useState(null);
  const [openDropdownId, setOpenDropdownId] = useState(null);

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    setLoading(true);
    const fetchPendingOrders = async () => {
      try {
        const response = await api.get("/api/admin/get-all-orders");
        const pending = response.data.ordersList.filter((order) => order.status === "pending" || order.status === "delivered");
        setOrders(pending);
      } catch (err) {
        console.error("Failed to fetch pending orders:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPendingOrders();
  }, []);

  const handleUpdateStatus = async (orderId, newStatus) => {
    setLoadingId(orderId);
    try {
      await api.put(`/api/admin/update-status/${orderId}`, { status: newStatus });
      setTimeout(() => {
        if (newStatus.toLowerCase() === "delivered") {
          setOrders((prev) =>
            prev.map((order) =>
              order._id === orderId ? { ...order, status: "delivered" } : order
            )
          );
        } else {
          setOrders((prev) => prev.filter((order) => order._id !== orderId));
        }
        setLoadingId(null);
        setOpenDropdownId(null);
      }, 500);
    } catch (err) {
      console.error("Failed to update status:", err);
      setLoadingId(null);
    }
  };

  const handleCancelOrder = async (orderId) => {
    setLoadingId(orderId);
    try {
      await api.put(`/api/admin/update-status/${orderId}`, { status: "cancelled" });
      setTimeout(() => {
        setOrders((prev) => prev.filter((order) => order._id !== orderId));
        setLoadingId(null);
      }, 500);
    } catch (err) {
      console.error("Failed to cancel order:", err);
      setLoadingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f7fb] text-slate-800 p-3 sm:p-6">
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
        <div className="flex items-center justify-between gap-3 bg-white p-3.5 sm:p-4 rounded-2xl border border-[#083267]/15 shadow-sm">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              onClick={() => navigate("/admin")}
              className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border border-[#083267]/30 bg-white text-[#083267] hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Back
            </button>
            <h1 className="text-lg sm:text-2xl font-bold text-[#083267] truncate">
              Pending Orders
            </h1>
          </div>
          <div className="text-xs sm:text-sm font-semibold text-[#083267] bg-[#f4f7fb] px-3 py-1.5 rounded-xl border border-[#083267]/10 shrink-0">
            Total: {orders.length}
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12 sm:py-16 bg-white rounded-2xl border border-[#083267]/20 p-6 sm:p-8 shadow-sm">
            <Loader2 className="w-8 h-8 text-[#083267] animate-spin mx-auto mb-3" />
            <p className="text-xs sm:text-sm font-medium text-slate-600">Loading pending orders...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-12 sm:py-16 bg-white rounded-2xl border border-[#083267]/20 p-6 sm:p-8 shadow-sm">
            <Clock className="w-10 h-10 sm:w-12 sm:h-12 text-slate-400 mx-auto mb-3" />
            <h2 className="text-base sm:text-lg font-bold text-[#083267]">No Pending Orders</h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              All pending orders have been processed.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3.5 sm:gap-4">
            {orders.map((order) => {
              const isUpdatingThisOrder = loadingId === order._id;

              return (
                <div
                  key={order._id}
                  className="bg-white rounded-2xl border border-[#083267]/20 p-4 sm:p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1 text-xs sm:text-sm min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-xs sm:text-base text-[#083267] break-all sm:break-normal">
                        Order #{order._id}
                      </span>
                      <span
                        className={`px-2 py-0.5 text-[11px] sm:text-xs font-semibold rounded-full capitalize shrink-0 ${
                          order.status === "delivered"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <p className="text-slate-700 font-medium break-words">
                      {order.customerDetails?.fullName} • {order.customerDetails?.phone}
                    </p>
                    <p className="text-slate-500 text-[11px] sm:text-xs break-words">
                      {order.customerDetails?.address}, {order.customerDetails?.pincode}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 pt-1">
                      {order.products?.map((item, idx) => (
                        <span key={idx}>
                          Quantity: {item.quantity}
                        </span>
                      ))}
                      <span className="font-semibold text-[#083267]">
                        Total: ₹{order.totalPrice}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full md:w-auto shrink-0">
                    <div className="relative flex-1 sm:flex-none">
                      <button
                        onClick={() =>
                          setOpenDropdownId(
                            openDropdownId === order._id ? null : order._id
                          )
                        }
                        disabled={isUpdatingThisOrder}
                        className="w-full flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#083267] text-white hover:bg-[#0c4285] active:scale-[0.98] disabled:opacity-60 transition-all cursor-pointer"
                      >
                        {isUpdatingThisOrder ? (
                          <Loader2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin" />
                        ) : (
                          <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        )}
                        <span>Update Status</span>
                        <ChevronDown className="w-3.5 h-3.5" />
                      </button>

                      {openDropdownId === order._id && (
                        <div className="absolute left-0 sm:left-auto sm:right-0 mt-1 w-full sm:w-36 bg-white border border-[#083267]/20 rounded-xl shadow-lg z-20 py-1 overflow-hidden">
                          <button
                            onClick={() => handleUpdateStatus(order._id, "delivered")}
                            className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 hover:text-[#083267] flex items-center gap-2 cursor-pointer"
                          >
                            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                            Delivered
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(order._id, "completed")}
                            className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 hover:text-emerald-700 flex items-center gap-2 cursor-pointer"
                          >
                            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                            Completed
                          </button>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => handleCancelOrder(order._id)}
                      disabled={isUpdatingThisOrder}
                      className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-red-300 text-red-600 hover:bg-red-50 active:scale-[0.98] disabled:opacity-60 transition-all cursor-pointer"
                    >
                      {isUpdatingThisOrder ? (
                        <Loader2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      )}
                      Cancel Order
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default PendingOrdersPage;
