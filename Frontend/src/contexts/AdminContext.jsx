import api from "../services/api";
import React, { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CrossPNG from "../assets_pure/Cross.png";

const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const authorize = async () => {
      try {
        const res = await api.get("/api/auth/me");
        if (res.status == 200) {
          setUser(res.data.user);
          setIsError(false);
        } else {
          setIsError(true);
        }
      } catch (error) {
        console.error("Token verification failed: ", error);
        setIsError(true);
      } finally {
        setLoading(false);
      }
    };

    authorize();
  }, []);

  useEffect(() => {
    if (isError) {
      const timer = setTimeout(() => {
        navigate("/", { replace: true });
      }, 2000);
      return () => clearTimeout(timer); // Cleanup timer on unmount
    }
  }, [isError, navigate]);

  if (loading) {
    return (
      <div className="flex justify-center items-center">
        <h2 className="text-white text-2xl">Loading...</h2>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="fixed z-50 top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md px-4 py-3 sm:px-6 sm:py-4 rounded-2xl bg-white/95 backdrop-blur-md shadow-2xl border border-red-100 flex items-center justify-center gap-3 sm:gap-4 transition-all duration-300">
        <img
          src={CrossPNG}
          alt="Error"
          className="h-6 w-6 sm:h-7 sm:w-7 object-contain shrink-0"
        />
        <h3 className="text-sm sm:text-base font-semibold text-gray-800 text-center">
          Unauthorized or Something went wrong
        </h3>
      </div>
    );
  }

  return (
    <AdminContext.Provider value={{ user, setUser }}>
      {user.role==="admin" ? children : null}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  return useContext(AdminContext);
};
