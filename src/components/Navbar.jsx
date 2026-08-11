import { Link, useNavigate } from "react-router-dom";

function Navbar({ darkMode, setDarkMode }) {
  const navigate = useNavigate();

  // Get currently logged-in user
  const currentUser =
    JSON.parse(localStorage.getItem("currentUser"));

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("currentUser");
     setCurrentUser(null);

    alert("Logged out successfully!");

    navigate("/login");
  };

  return (
    <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-red-600"
        >
          CarRental
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-6">

          <Link
            to="/"
            className="text-gray-700 dark:text-gray-200 hover:text-red-600"
          >
            Home
          </Link>

          <Link
            to="/cars"
            className="text-gray-700 dark:text-gray-200 hover:text-red-600"
          >
            Cars
          </Link>

          <Link
            to="/booking"
            className="text-gray-700 dark:text-gray-200 hover:text-red-600"
          >
            Booking
          </Link>

          <Link
            to="/history"
            className="text-gray-700 dark:text-gray-200 hover:text-red-600"
          >
            History
          </Link>

          {/* Login / User */}
          {currentUser ? (

            <div className="flex items-center gap-3">

              <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                Hi, {currentUser.name}
              </span>

              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
              >
                Logout
              </button>

            </div>

          ) : (

            <Link
              to="/login"
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
            >
              Login
            </Link>

          )}

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className="w-10 h-10 rounded-full border border-gray-300 dark:border-gray-600 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            title={
              darkMode
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;