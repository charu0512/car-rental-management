import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Demo admin credentials
    const ADMIN_EMAIL = "admin@carrental.com";
    const ADMIN_PASSWORD = "admin123";

    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    if (
      email !== ADMIN_EMAIL ||
      password !== ADMIN_PASSWORD
    ) {
      alert("Invalid admin credentials.");
      return;
    }

    const adminUser = {
      id: 1,
      name: "Administrator",
      email: ADMIN_EMAIL,
      role: "admin",
    };

    localStorage.setItem(
      "adminUser",
      JSON.stringify(adminUser)
    );

    navigate("/admin");
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 flex items-center justify-center px-4">

      <div className="w-full max-w-md">

        {/* Logo / Heading */}
        <div className="text-center mb-8">

          <h1 className="text-3xl font-bold text-red-600">
            CarRental
          </h1>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-4">
            Admin Login
          </h2>

          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Login to manage the car rental system
          </p>

        </div>

        {/* Login Card */}
        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8 space-y-6 border border-gray-200 dark:border-gray-800"
        >

          {/* Email */}
          <div>

            <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
              Admin Email
            </label>

            <input
              type="email"
              placeholder="admin@carrental.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 dark:border-gray-700 rounded-lg p-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-red-500"
            />

          </div>

          {/* Password */}
          <div>

            <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 dark:border-gray-700 rounded-lg p-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-red-500"
            />

          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition"
          >
            Login as Admin
          </button>

          {/* Back to Website */}
          <button
            type="button"
            onClick={() => navigate("/")}
            className="w-full border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            Back to Website
          </button>

        </form>

        {/* Demo credentials */}
        <div className="mt-5 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">

          <p className="text-sm font-semibold text-yellow-800 dark:text-yellow-400">
            Demo Admin Credentials
          </p>

          <p className="text-sm text-yellow-700 dark:text-yellow-500 mt-2">
            Email: admin@carrental.com
          </p>

          <p className="text-sm text-yellow-700 dark:text-yellow-500">
            Password: admin123
          </p>

        </div>

      </div>

    </div>
  );
}

export default AdminLogin;