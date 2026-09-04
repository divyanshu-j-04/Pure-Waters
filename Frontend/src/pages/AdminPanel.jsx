import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sun, Moon, ArrowLeft } from "lucide-react";

const AdminPanel = () => {
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(true);

  const buttons = [
    { label: "Pending Orders", path: "/pending-orders" },
    { label: "All Orders", path: "/all-orders" },
    { label: "Add a new product", path: "/add-product" },
    { label: "Delete an existing product", path: "/delete-product" },
  ];

  return (
    <div
      className={`min-h-screen w-full flex flex-col items-center justify-center p-3 sm:p-6 transition-colors duration-200 ${
        isDark ? "bg-[#040e1b] text-white" : "bg-[#f4f7fb] text-[#083267]"
      }`}
    >
      <div className="w-full max-w-md flex items-center justify-between mb-4 sm:mb-6">
        <button
          onClick={() => navigate("/")}
          className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
            isDark
              ? "border-[#083267] bg-[#083267]/30 text-white hover:bg-[#083267]/60"
              : "border-[#083267]/30 bg-white text-[#083267] hover:bg-slate-100"
          }`}
        >
          <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          Back
        </button>

        <button
          onClick={() => setIsDark((prev) => !prev)}
          className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
            isDark
              ? "border-[#083267] bg-[#083267]/30 text-white hover:bg-[#083267]/60"
              : "border-[#083267]/30 bg-white text-[#083267] hover:bg-slate-100"
          }`}
        >
          {isDark ? <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
          {isDark ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      <div
        className={`w-full max-w-md p-4 sm:p-8 rounded-2xl border transition-all ${
          isDark
            ? "bg-[#083267]/20 border-[#083267] shadow-xl"
            : "bg-white border-[#083267]/20 shadow-lg"
        }`}
      >
        <h1
          className={`text-xl sm:text-2xl md:text-3xl font-bold text-center mb-5 sm:mb-6 ${
            isDark ? "text-white" : "text-[#083267]"
          }`}
        >
          Admin Panel
        </h1>

        <div className="flex flex-col gap-3 sm:gap-4">
          {buttons.map((btn) => (
            <button
              key={btn.label}
              onClick={() => navigate(btn.path)}
              className={`w-full py-3 sm:py-3.5 px-4 sm:px-5 rounded-xl font-semibold text-sm sm:text-base transition-all duration-200 cursor-pointer text-center ${
                isDark
                  ? "bg-[#083267] text-white hover:bg-[#0c4285] hover:shadow-lg active:scale-[0.98]"
                  : "bg-[#083267] text-white hover:bg-[#06244a] hover:shadow-md active:scale-[0.98]"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
