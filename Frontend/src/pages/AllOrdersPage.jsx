import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Package, Clock, Truck, CheckCircle2, XCircle, MapPin, Phone, Mail, User } from "lucide-react";
import api from "../services/api";

const AllOrdersPage = () => {
  const navigate = useNavigate();
  const [selectedFilter, setSelectedFilter] = useState("all");

  const [orders, setOrders] = useState([
    {
      _id: "65e8a91f421b8c1a90d4e001",
      customerDetails: {
        userId: "usr_101",
        userEmail: "aarav.sharma@example.com",
        fullName: "Aarav Sharma",
        phone: "+91 98765 43210",
        address: "Flat 4B, Blue Ridge Heights, Hinjewadi",
        pincode: "411057"
      },
      products: [
        {
          productId: "prod_1",
          productImg: "https://images.unsplash.com/photo-1548839140-29a749e1bc4e?w=150",
          quantity: 2
        },
        {
          productId: "prod_2",
          productImg: "https://images.unsplash.com/photo-1559839914-17aae19cec71?w=150",
          quantity: 1
        }
      ],
      totalPrice: 280,
      status: "pending",
      createdAt: "2026-03-01T10:30:00.000Z"
    },
    {
      _id: "65e8a91f421b8c1a90d4e002",
      customerDetails: {
        userId: "usr_102",
        userEmail: "sneha.patel@example.com",
        fullName: "Sneha Patel",
        phone: "+91 91234 56789",
        address: "Row House #12, Palm Meadows, Whitefield",
        pincode: "560066"
      },
      products: [
        {
          productId: "prod_3",
          productImg: "https://images.unsplash.com/photo-1548839140-29a749e1bc4e?w=150",
          quantity: 4
        }
      ],
      totalPrice: 360,
      status: "delivered",
      createdAt: "2026-02-28T14:15:00.000Z"
    },
    {
      _id: "65e8a91f421b8c1a90d4e003",
      customerDetails: {
        userId: "usr_103",
        userEmail: "vikram.singh@example.com",
        fullName: "Vikram Singh",
        phone: "+91 98111 22233",
        address: "House 204, Sector 15, Vashi",
        pincode: "400703"
      },
      products: [
        {
          productId: "prod_1",
          productImg: "https://images.unsplash.com/photo-1548839140-29a749e1bc4e?w=150",
          quantity: 3
        }
      ],
      totalPrice: 270,
      status: "completed",
      createdAt: "2026-02-27T09:00:00.000Z"
    },
    {
      _id: "65e8a91f421b8c1a90d4e004",
      customerDetails: {
        userId: "usr_104",
        userEmail: "ananya.roy@example.com",
        fullName: "Ananya Roy",
        phone: "+91 97480 11223",
        address: "B-20, Salt Lake Sector 2",
        pincode: "700091"
      },
      products: [
        {
          productId: "prod_2",
          productImg: "https://images.unsplash.com/photo-1559839914-17aae19cec71?w=150",
          quantity: 1
        }
      ],
      totalPrice: 120,
      status: "cancelled",
      createdAt: "2026-02-26T17:45:00.000Z"
    }
  ]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await api.get("/api/admin/get-all-orders");
        if (response.data?.ordersList) {
          setOrders(response.data.ordersList);
        }
      } catch (error) {
        console.error("Failed to fetch order history:", error);
      }
    };
    fetchOrders();
  }, []);

  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case "completed":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Completed
          </span>
        );
      case "delivered":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 border border-blue-200">
            <Truck className="w-3.5 h-3.5" />
            Delivered
          </span>
        );
      case "cancelled":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 border border-rose-200">
            <XCircle className="w-3.5 h-3.5" />
            Cancelled
          </span>
        );
      case "pending":
      default:
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-200">
            <Clock className="w-3.5 h-3.5" />
            Pending
          </span>
        );
    }
  };

  const filteredOrders = orders.filter((order) => {
    if (selectedFilter === "all") return true;
    return order.status?.toLowerCase() === selectedFilter;
  });

  const filterTabs = [
    { label: "All", value: "all", count: orders.length },
    { label: "Pending", value: "pending", count: orders.filter((o) => o.status === "pending").length },
    { label: "Delivered", value: "delivered", count: orders.filter((o) => o.status === "delivered").length },
    { label: "Completed", value: "completed", count: orders.filter((o) => o.status === "completed").length },
    { label: "Cancelled", value: "cancelled", count: orders.filter((o) => o.status === "cancelled").length }
  ];

  return (
    <div className="min-h-screen bg-[#f4f7fb] text-slate-800 p-3 sm:p-6 md:p-8">
      <div className="max-w-6xl mx-auto space-y-4 sm:space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 bg-white p-3.5 sm:p-5 rounded-2xl border border-[#083267]/15 shadow-sm">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              onClick={() => navigate("/admin")}
              className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border border-[#083267]/30 bg-white text-[#083267] hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Back
            </button>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-2xl font-bold text-[#083267] truncate">
                All Orders
              </h1>
              <p className="text-[11px] sm:text-xs md:text-sm text-slate-500 truncate">
                Complete order history and customer details
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-[#f4f7fb] px-3 py-1.5 sm:px-3.5 sm:py-1.5 rounded-xl border border-[#083267]/10 w-fit self-start sm:self-auto">
            <Package className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#083267]" />
            <span className="text-xs sm:text-sm font-semibold text-[#083267]">
              Total Orders: {orders.length}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 bg-white p-2 rounded-2xl border border-[#083267]/15 shadow-sm overflow-x-auto">
          {filterTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setSelectedFilter(tab.value)}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                selectedFilter === tab.value
                  ? "bg-[#083267] text-white shadow-sm"
                  : "bg-transparent text-slate-600 hover:bg-slate-100"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[10px] sm:text-[11px] px-1.5 sm:px-2 py-0.5 rounded-full ${
                  selectedFilter === tab.value
                    ? "bg-white/20 text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {filteredOrders.length === 0 ? (
          <div className="text-center py-12 sm:py-16 bg-white rounded-2xl border border-[#083267]/15 p-6 sm:p-8 shadow-sm">
            <Package className="w-10 h-10 sm:w-12 sm:h-12 text-slate-400 mx-auto mb-3" />
            <h2 className="text-base sm:text-lg font-bold text-[#083267]">No Orders Found</h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              There are no orders with the selected status.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:gap-5">
            {filteredOrders.map((order) => {
              const customer = order.customerDetails || {};
              const formattedDate = order.createdAt
                ? new Date(order.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit"
                  })
                : "N/A";

              return (
                <div
                  key={order._id}
                  className="bg-white rounded-2xl border border-[#083267]/15 p-4 sm:p-6 shadow-sm hover:shadow-md transition-all space-y-3.5 sm:space-y-4"
                >
                  <div className="flex flex-wrap items-start sm:items-center justify-between gap-2.5 sm:gap-3 pb-3 border-b border-slate-100">
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-xs sm:text-base text-[#083267] break-all sm:break-normal">
                          Order #{order._id}
                        </span>
                        {getStatusBadge(order.status)}
                      </div>
                      <p className="text-[11px] sm:text-xs text-slate-400">Placed on: {formattedDate}</p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-[11px] sm:text-xs text-slate-400 block">Total Amount</span>
                      <span className="text-base sm:text-xl font-bold text-[#083267]">
                        ₹{order.totalPrice}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 pt-1">
                    <div className="bg-[#f8fafc] rounded-xl p-3 sm:p-3.5 border border-slate-200/80 space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#083267] uppercase tracking-wider">
                        <User className="w-3.5 h-3.5 shrink-0" />
                        Customer Information
                      </div>
                      <div className="space-y-1 text-xs sm:text-sm text-slate-700">
                        <p className="font-semibold text-slate-900 break-words">{customer.fullName || "N/A"}</p>
                        <p className="flex items-center gap-2 text-slate-600 text-xs break-all">
                          <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{customer.userEmail || "N/A"}</span>
                        </p>
                        <p className="flex items-center gap-2 text-slate-600 text-xs">
                          <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{customer.phone || "N/A"}</span>
                        </p>
                        <p className="flex items-start gap-2 text-slate-600 text-xs pt-1 break-words">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                          <span>
                            {customer.address || "N/A"}
                            {customer.pincode ? ` - ${customer.pincode}` : ""}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="bg-[#f8fafc] rounded-xl p-3 sm:p-3.5 border border-slate-200/80 space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#083267] uppercase tracking-wider">
                        <Package className="w-3.5 h-3.5 shrink-0" />
                        Purchased Products ({order.products?.length || 0})
                      </div>
                      <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                        {order.products?.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between gap-2.5 bg-white p-2 rounded-lg border border-slate-200/60 min-w-0"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <img
                                src={item.productImg}
                                alt="Product"
                                className="w-9 h-9 sm:w-10 sm:h-10 object-cover rounded-lg border border-slate-200 shrink-0"
                              />
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-slate-800 truncate">
                                  Product #{String(item.productId).slice(-6)}
                                </p>
                                <p className="text-[11px] text-slate-500">
                                  Qty: {item.quantity}
                                </p>
                              </div>
                            </div>
                            <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded shrink-0">
                              x{item.quantity}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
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

export default AllOrdersPage;
