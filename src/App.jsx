import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

// Admin
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminCars from "./pages/AdminCars";
import AdminProtectedRoute from "./components/AdminProtectedRoute";

// Customer Protection
import ProtectedRoute from "./components/ProtectedRoute";

// Customer Pages
import Home from "./pages/Home";
import Cars from "./pages/Cars";
import Booking from "./pages/Booking";
import BookingHistory from "./pages/BookingHistory";
import CarDetails from "./pages/CarDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-white transition-colors duration-300">

      <Routes>

        {/* =====================================================
            CUSTOMER ROUTES
        ===================================================== */}

        {/* Home */}
        <Route
          path="/"
          element={
            <Home
              darkMode={darkMode}
              setDarkMode={setDarkMode}
            />
          }
        />

        {/* Cars */}
        <Route
          path="/cars"
          element={
            <Cars
              darkMode={darkMode}
              setDarkMode={setDarkMode}
            />
          }
        />

        {/* Car Details */}
        <Route
          path="/cars/:id"
          element={
            <CarDetails
              darkMode={darkMode}
              setDarkMode={setDarkMode}
            />
          }
        />

        {/* Login */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* Register */}
        <Route
          path="/register"
          element={<Register />}
        />

        {/* Booking - Protected */}
        <Route
          path="/booking"
          element={
            <ProtectedRoute>
              <Booking
                darkMode={darkMode}
                setDarkMode={setDarkMode}
              />
            </ProtectedRoute>
          }
        />

        {/* Booking History - Protected */}
        <Route
          path="/history"
          element={
            <ProtectedRoute>
              <BookingHistory
                darkMode={darkMode}
                setDarkMode={setDarkMode}
              />
            </ProtectedRoute>
          }
        />


        {/* =====================================================
            ADMIN ROUTES
        ===================================================== */}

        {/* Admin Login */}
        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        {/* Admin Dashboard - Protected */}
        <Route
          path="/admin"
          element={
            <AdminProtectedRoute>
              <AdminDashboard />
            </AdminProtectedRoute>
          }
        />
        
        {/* Admin Cars - Protected */}
        <Route
          path="/admin/cars"
          element={
            <AdminProtectedRoute>
              <AdminCars />
            </AdminProtectedRoute>
          }
        />
      </Routes>

    </div>
  );
}

export default App;