import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { ArrowLeft, Trash2, Package, Loader2 } from "lucide-react";

const DeleteProductPage = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [deletingId, setDeletingId] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get("/api/admin/get-all-products");
        const productsData = Array.isArray(response.data)
          ? response.data
          : response.data?.productsList || [];
        setProducts(productsData);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, []);

  const handleDeleteProduct = async (productId) => {
    setDeletingId(productId);
    try {
      const response = await api.delete(`/api/admin/delete-product/${productId}`);
      if (response.status === 200) {
        setProducts((prev) => prev.filter((product) => (product._id || product.id) !== productId));
        setFeedback({ type: "success", text: "Successfully deleted the product" });
      } else {
        setFeedback({ type: "error", text: "Something went wrong while deleting the product" });
      }
    } catch (error) {
      console.error("Error deleting product:", error);
      setFeedback({ type: "error", text: "Something went wrong while deleting the product" });
    } finally {
      setDeletingId(null);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => {
        setFeedback(null);
      }, 5000);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f7fb] text-slate-800 p-3 sm:p-5 md:p-8">
      <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 bg-white p-3.5 sm:p-5 rounded-2xl border border-[#083267]/15 shadow-sm">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              onClick={() => navigate("/admin")}
              className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border border-[#083267]/30 bg-white text-[#083267] hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-2xl font-bold text-[#083267] truncate">
                Delete Products
              </h1>
              <p className="text-[11px] sm:text-xs md:text-sm text-slate-500 truncate">
                Manage and remove products from the catalog
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-[#f4f7fb] px-3 py-1.5 sm:px-3.5 sm:py-1.5 rounded-xl border border-[#083267]/10 w-fit self-start sm:self-auto">
            <Package className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#083267]" />
            <span className="text-xs sm:text-sm font-semibold text-[#083267]">
              Total Products: {products.length}
            </span>
          </div>
        </div>

        {feedback && (
          <div
            className={`p-3.5 sm:p-4 rounded-xl text-white text-center text-xs sm:text-sm md:text-base font-semibold transition-all duration-300 shadow-md ${
              feedback.type === "success" ? "bg-green-600" : "bg-red-600"
            }`}
          >
            {feedback.text}
          </div>
        )}

        {products.length === 0 ? (
          <div className="text-center py-12 sm:py-16 bg-white rounded-2xl border border-[#083267]/15 p-6 sm:p-8 shadow-sm">
            <Package className="w-10 h-10 sm:w-12 sm:h-12 text-slate-400 mx-auto mb-3" />
            <h2 className="text-base sm:text-lg font-bold text-[#083267]">No Products Found</h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              There are currently no products available to delete.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {products.map((product) => {
              const id = product._id || product.id;
              const isDeletingThis = deletingId === id;

              return (
                <div
                  key={id}
                  className={`bg-white rounded-2xl border border-[#083267]/15 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between ${
                    isDeletingThis ? "opacity-70" : ""
                  }`}
                >
                  <div>
                    <div className="w-full h-44 sm:h-48 md:h-52 bg-slate-100 relative overflow-hidden border-b border-slate-100">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-400">
                          <Package className="w-10 h-10 sm:w-12 sm:h-12" />
                        </div>
                      )}
                    </div>

                    <div className="p-3.5 sm:p-5 space-y-1.5 sm:space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-bold text-sm sm:text-base md:text-lg text-[#083267] line-clamp-1">
                          {product.name}
                        </h3>
                        <span className="text-sm sm:text-base font-extrabold text-[#083267] shrink-0">
                          ₹{product.price}
                        </span>
                      </div>

                      {product.description && (
                        <p className="text-xs sm:text-sm text-slate-500 line-clamp-2 leading-relaxed">
                          {product.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="p-3.5 sm:p-5 pt-0">
                    <button
                      onClick={() => handleDeleteProduct(id)}
                      disabled={isDeletingThis}
                      className="w-full py-2 sm:py-2.5 px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-semibold border border-red-200 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 sm:gap-2 active:scale-[0.98] disabled:opacity-75 disabled:cursor-not-allowed"
                    >
                      {isDeletingThis ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin" />
                          Deleting...
                        </>
                      ) : (
                        <>
                          <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          Delete this product
                        </>
                      )}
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

export default DeleteProductPage;
