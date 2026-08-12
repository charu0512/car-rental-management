import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import cars from "../data/cars";

function AdminDashboard() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);

  const adminUser =
    JSON.parse(localStorage.getItem("adminUser")) || null;

  // ---------------------------------------
  // LOAD BOOKINGS
  // ---------------------------------------

  const loadBookings = () => {
    const storedBookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

    setBookings(storedBookings);
  };

  useEffect(() => {
    // Check admin
    if (!adminUser || adminUser.role !== "admin") {
      navigate("/admin/login");
      return;
    }

    loadBookings();

    // Update dashboard if localStorage changes
    const handleStorageChange = () => {
      loadBookings();
    };

    window.addEventListener(
      "storage",
      handleStorageChange
    );

    return () => {
      window.removeEventListener(
        "storage",
        handleStorageChange
      );
    };
  }, [navigate]);

  // ---------------------------------------
  // CALCULATE STATISTICS
  // ---------------------------------------

  const totalCars = cars.length;

  const totalBookings = bookings.length;

  const activeBookings = bookings.filter(
    (booking) => booking.status !== "Cancelled"
  ).length;

  const cancelledBookings = bookings.filter(
    (booking) => booking.status === "Cancelled"
  ).length;

  // ---------------------------------------
  // CALCULATE RENTAL DAYS
  // ---------------------------------------

  const getRentalDays = (pickup, returnDate) => {
    if (!pickup || !returnDate) {
      return 0;
    }

    const start = new Date(pickup);
    const end = new Date(returnDate);

    const difference =
      end.getTime() - start.getTime();

    const days =
      Math.ceil(
        difference / (1000 * 60 * 60 * 24)
      ) + 1;

    return days > 0 ? days : 0;
  };

  // ---------------------------------------
  // FIND CAR PRICE
  // ---------------------------------------

  const getCarPrice = (carName) => {
    const car = cars.find(
      (item) => item.name === carName
    );

    return car ? Number(car.price) : 0;
  };

  // ---------------------------------------
  // CALCULATE TOTAL REVENUE
  // ---------------------------------------

  const totalRevenue = bookings.reduce(
    (total, booking) => {
      // Don't include cancelled bookings
      if (booking.status === "Cancelled") {
        return total;
      }

      const pricePerDay =
        getCarPrice(booking.car);

      const rentalDays =
        getRentalDays(
          booking.pickup,
          booking.returnDate
        );

      return (
        total +
        pricePerDay * rentalDays
      );
    },
    0
  );

  // ---------------------------------------
  // LOGOUT
  // ---------------------------------------

  const handleLogout = () => {
    localStorage.removeItem("adminUser");

    navigate("/admin/login");
  };

  // ---------------------------------------
  // FORMAT DATE
  // ---------------------------------------

  const formatDate = (date) => {
    if (!date) {
      return "—";
    }

    const formatted =
      new Date(date).toLocaleDateString(
        "en-IN",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }
      );

    return formatted;
  };

  // ---------------------------------------
  // GET BOOKING REVENUE
  // ---------------------------------------

  const getBookingAmount = (booking) => {
    if (booking.status === "Cancelled") {
      return 0;
    }

    const price =
      getCarPrice(booking.car);

    const days =
      getRentalDays(
        booking.pickup,
        booking.returnDate
      );

    return price * days;
  };

  // ---------------------------------------
  // RENDER
  // ---------------------------------------

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 text-gray-900 dark:text-white">

      {/* ======================================
          HEADER
      ====================================== */}

      <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">

        <div className="max-w-7xl mx-auto px-6 py-4">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

            {/* Logo */}
            <div>

              <h1 className="text-2xl font-bold text-red-600">
                CarRental Admin
              </h1>

              <p className="text-sm text-gray-500 dark:text-gray-400">
                Management Dashboard
              </p>

            </div>

            {/* Admin Info */}
            <div className="flex items-center gap-4">

              <div className="text-right">

                <p className="font-medium">
                  {adminUser?.name || "Administrator"}
                </p>

                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Administrator
                </p>

              </div>

              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
              >
                Logout
              </button>

            </div>

          </div>

        </div>

      </header>


      {/* ======================================
          MAIN
      ====================================== */}

      <main className="max-w-7xl mx-auto px-6 py-10">

        {/* Heading */}

        <div className="mb-8">

          <h2 className="text-3xl font-bold">
            Dashboard
          </h2>

          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Overview of your car rental business
          </p>
           <button
                className="manage-cars-btn"
                onClick={() => navigate("/admin/cars")}
            >
                🚗 Manage Cars
            </button>

        </div>


        {/* ======================================
            STATISTICS
        ====================================== */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* Total Cars */}

          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Total Cars
                </p>

                <h3 className="text-3xl font-bold mt-2">
                  {totalCars}
                </h3>

              </div>

              <div className="text-4xl">
                🚗
              </div>

            </div>

          </div>


          {/* Total Bookings */}

          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Total Bookings
                </p>

                <h3 className="text-3xl font-bold mt-2">
                  {totalBookings}
                </h3>

              </div>

              <div className="text-4xl">
                📋
              </div>

            </div>

          </div>


          {/* Active Bookings */}

          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Active Bookings
                </p>

                <h3 className="text-3xl font-bold mt-2 text-green-600">
                  {activeBookings}
                </h3>

              </div>

              <div className="text-4xl">
                ✅
              </div>

            </div>

          </div>


          {/* Cancelled */}

          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Cancelled
                </p>

                <h3 className="text-3xl font-bold mt-2 text-red-600">
                  {cancelledBookings}
                </h3>

              </div>

              <div className="text-4xl">
                ❌
              </div>

            </div>

          </div>

        </div>


        {/* ======================================
            REVENUE
        ====================================== */}

        <div className="mt-6">

          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-6">

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

              <div>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Total Revenue
                </p>

                <h3 className="text-4xl font-bold mt-2 text-red-600">
                  ₹{totalRevenue.toLocaleString("en-IN")}
                </h3>

                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                  Calculated from confirmed bookings
                </p>

              </div>

              <div className="text-5xl">
                💰
              </div>

            </div>

          </div>

        </div>


        {/* ======================================
            RECENT BOOKINGS
        ====================================== */}

        <div className="mt-10">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">

            <div>

              <h2 className="text-2xl font-bold">
                Recent Bookings
              </h2>

              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Latest customer reservations
              </p>

            </div>

            <button
              onClick={loadBookings}
              className="w-fit border border-gray-300 dark:border-gray-700 px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              ↻ Refresh
            </button>

          </div>


          {/* No bookings */}

          {bookings.length === 0 ? (

            <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-12 text-center">

              <div className="text-5xl mb-4">
                📋
              </div>

              <h3 className="text-xl font-semibold">
                No Bookings Yet
              </h3>

              <p className="text-gray-500 dark:text-gray-400 mt-2">
                Customer bookings will appear here.
              </p>

            </div>

          ) : (

            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden">

              <div className="overflow-x-auto">

                <table className="w-full text-left">

                  <thead className="bg-gray-50 dark:bg-gray-800">

                    <tr>

                      <th className="px-6 py-4 text-sm font-semibold">
                        Customer
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold">
                        Car
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold">
                        Pickup
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold">
                        Return
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold">
                        Amount
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold">
                        Status
                      </th>

                    </tr>

                  </thead>


                  <tbody className="divide-y divide-gray-200 dark:divide-gray-800">

                    {bookings
                      .slice()
                      .reverse()
                      .slice(0, 10)
                      .map((booking) => (

                        <tr
                          key={booking.id}
                          className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition"
                        >

                          {/* Customer */}

                          <td className="px-6 py-4">

                            <div>

                              <p className="font-medium">
                                {booking.name}
                              </p>

                              <p className="text-xs text-gray-500 dark:text-gray-400">
                                {booking.email}
                              </p>

                            </div>

                          </td>


                          {/* Car */}

                          <td className="px-6 py-4 font-medium">
                            {booking.car}
                          </td>


                          {/* Pickup */}

                          <td className="px-6 py-4 text-sm">
                            {formatDate(booking.pickup)}
                          </td>


                          {/* Return */}

                          <td className="px-6 py-4 text-sm">
                            {formatDate(booking.returnDate)}
                          </td>


                          {/* Amount */}

                          <td className="px-6 py-4 font-semibold">

                            {booking.status === "Cancelled"
                              ? "₹0"
                              : `₹${getBookingAmount(
                                  booking
                                ).toLocaleString(
                                  "en-IN"
                                )}`}

                          </td>


                          {/* Status */}

                          <td className="px-6 py-4">

                            <span
                              className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                                booking.status ===
                                "Cancelled"
                                  ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                                  : "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                              }`}
                            >
                              {booking.status ||
                                "Confirmed"}
                            </span>

                          </td>

                        </tr>

                      ))}

                  </tbody>

                </table>

              </div>

            </div>

          )}

        </div>

      </main>

    </div>
  );
}

export default AdminDashboard;