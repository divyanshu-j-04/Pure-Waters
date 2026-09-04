import { Routes, Route } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import SignInPage from "./pages/SignInPage";
import { AuthProvider } from "./contexts/AuthContext";
import OrderNow from "./pages/OrderNow";
import OrderHistory from "./pages/OrderHistory";
import AdminPanel from "./pages/AdminPanel";
import PendingOrdersPage from "./pages/PendingOrdersPage";
import AllOrdersPage from "./pages/AllOrdersPage";
import AddProductPage from "./pages/AddProductPage";
import DeleteProductPage from "./pages/DeleteProductPage";
import { AdminProvider } from "./contexts/AdminContext";

const App = () => {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  return (
    <GoogleOAuthProvider clientId={clientId}>
      <Routes>
        <Route path='/signin' element={<SignInPage />} />
          <Route path='/' element={<AuthProvider><Home /></AuthProvider>} />
          <Route path='/about-us' element={<AuthProvider><AboutUs /></AuthProvider>} />
          <Route path='/order-now' element={<AuthProvider><OrderNow /></AuthProvider>} />
          <Route path='/order-history' element={<AuthProvider><OrderHistory /></AuthProvider>} />
          <Route path='/admin' element={<AdminProvider><AdminPanel /></AdminProvider>} />
          <Route path='/pending-orders' element={<AdminProvider><PendingOrdersPage /></AdminProvider>} />
          <Route path='/all-orders' element={<AdminProvider><AllOrdersPage /></AdminProvider>} />
          <Route path='/add-product' element={<AdminProvider><AddProductPage /></AdminProvider>} />
          <Route path='/delete-product' element={<AdminProvider><DeleteProductPage /></AdminProvider>} />
      </Routes>
    </GoogleOAuthProvider>
  );
};

export default App;
