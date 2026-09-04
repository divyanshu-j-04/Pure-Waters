import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Upload, PlusCircle, X, Loader2 } from "lucide-react";
import api from "../services/api";

const AddProductPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    image: null,
  });
  const [previewUrl, setPreviewUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const fileInputRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        image: file,
      }));
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = () => {
    setFormData((prev) => ({
      ...prev,
      image: null,
    }));
    setPreviewUrl("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", formData.name);
    data.append("description", formData.description);
    data.append("price", formData.price);
    if (formData.image) {
      data.append("image", formData.image);
    }

    setFormData({
      name: "",
      description: "",
      price: "",
      image: null,
    });
    setPreviewUrl("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    setLoading(true);

    try {
      const response = await api.post("/api/admin/create-product", data);
      console.log("Product added successfully:", response.data);
      setFeedback({ type: "success", text: "Product Added Successfully" });
    } catch (error) {
      console.error("Error adding product:", error);
      setFeedback({ type: "error", text: "Something went wrong" });
    } finally {
      setLoading(false);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => {
        setFeedback(null);
      }, 6000);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#081325] text-slate-100 flex flex-col items-center justify-start sm:justify-center p-3 sm:p-6 py-6 sm:py-10 transition-colors duration-200">
      <div className="w-full max-w-lg mb-3 sm:mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate("/admin")}
          className="flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border border-[#0c4285] bg-[#0c4285]/20 text-white hover:bg-[#0c4285]/40 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
      </div>

      <div className="w-full max-w-lg p-4 sm:p-6 md:p-8 rounded-2xl bg-[#0d1e38] border border-[#0c4285]/60 shadow-2xl">
        <div className="mb-5 sm:mb-6 text-center">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight">
            Add New Product
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Fill in the details to list a new water product
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 sm:gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-xs sm:text-sm font-medium text-slate-200">
              Product Name <span className="text-rose-400">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              disabled={loading}
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. 20L Pure Mineral Water Can"
              className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-[#091528] border border-[#0c4285]/60 text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-[#0c4285] focus:ring-2 focus:ring-[#0c4285]/40 transition-all disabled:opacity-60"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="description" className="text-xs sm:text-sm font-medium text-slate-200">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={3}
              disabled={loading}
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter product description, specifications, or mineral content..."
              className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-[#091528] border border-[#0c4285]/60 text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-[#0c4285] focus:ring-2 focus:ring-[#0c4285]/40 transition-all resize-none disabled:opacity-60"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="price" className="text-xs sm:text-sm font-medium text-slate-200">
              Price (₹) <span className="text-rose-400">*</span>
            </label>
            <input
              id="price"
              name="price"
              type="number"
              min="0"
              step="any"
              required
              disabled={loading}
              value={formData.price}
              onChange={handleChange}
              placeholder="e.g. 80"
              className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-[#091528] border border-[#0c4285]/60 text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-[#0c4285] focus:ring-2 focus:ring-[#0c4285]/40 transition-all disabled:opacity-60"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs sm:text-sm font-medium text-slate-200">
              Product Image <span className="text-rose-400">*</span>
            </label>

            {!previewUrl ? (
              <label
                htmlFor="image-upload"
                className={`flex flex-col items-center justify-center gap-2 p-4 sm:p-6 rounded-xl border-2 border-dashed border-[#0c4285]/60 bg-[#091528] hover:bg-[#0c4285]/10 hover:border-[#0c4285] transition-all ${
                  loading ? "opacity-60 cursor-not-allowed" : "cursor-pointer"
                }`}
              >
                <div className="p-2.5 sm:p-3 rounded-full bg-[#0c4285]/20 text-[#60a5fa]">
                  <Upload className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="text-center">
                  <p className="text-xs sm:text-sm font-semibold text-slate-200">
                    Click to upload product image
                  </p>
                  <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5">
                    PNG, JPG, or WEBP
                  </p>
                </div>
                <input
                  id="image-upload"
                  ref={fileInputRef}
                  name="image"
                  type="file"
                  accept="image/*"
                  required
                  disabled={loading}
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            ) : (
              <div className="relative rounded-xl overflow-hidden border border-[#0c4285]/60 bg-[#091528] p-2.5 sm:p-3 flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                  <img
                    src={previewUrl}
                    alt="Preview"
                    className="w-12 h-12 sm:w-14 sm:h-14 object-cover rounded-lg border border-[#0c4285]/40 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs sm:text-sm font-medium text-white truncate">
                      {formData.image?.name}
                    </p>
                    <p className="text-[11px] sm:text-xs text-slate-400">
                      {(formData.image?.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  disabled={loading}
                  className="p-1.5 sm:p-2 rounded-lg bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 transition-colors cursor-pointer shrink-0 disabled:opacity-60"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 sm:py-3.5 px-4 sm:px-5 rounded-xl font-semibold text-sm sm:text-base bg-[#0c4285] text-white hover:bg-[#1052a2] hover:shadow-lg hover:shadow-[#0c4285]/30 active:scale-[0.98] transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
                Adding Product...
              </>
            ) : (
              <>
                <PlusCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                Add Product
              </>
            )}
          </button>
        </form>

        {feedback && (
          <div
            className={`mt-4 p-3.5 sm:p-4 rounded-xl text-white text-center text-sm sm:text-base font-semibold transition-all duration-300 shadow-md ${
              feedback.type === "success" ? "bg-green-600" : "bg-red-600"
            }`}
          >
            {feedback.text}
          </div>
        )}
      </div>
    </div>
  );
};

export default AddProductPage;
