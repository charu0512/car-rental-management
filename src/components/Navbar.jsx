import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-bold text-red-600"
        >
          CarRental
        </Link>

        {/* Navigation */}

        <div className="flex gap-8">

          <Link to="/">Home</Link>

          <Link to="/cars">Cars</Link>

          <Link to="/booking">Booking</Link>

          <Link to="/booking-history">
            History
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;