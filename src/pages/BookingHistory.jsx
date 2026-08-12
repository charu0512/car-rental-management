import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function BookingHistory({ darkMode, setDarkMode }) {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);

  // -----------------------------------
  // LOAD USER BOOKINGS
  // -----------------------------------

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = () => {
    const currentUser =
      JSON.parse(localStorage.getItem("currentUser")) || null;

    if (!currentUser) {
      alert("Please login to view your booking history.");
      navigate("/login");
      return;
    }

    const allBookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

    const userBookings = allBookings.filter(
      (booking) =>
        String(booking.userId) === String(currentUser.id)
    );

    setBookings(userBookings);
  };

  // -----------------------------------
  // CANCEL BOOKING
  // -----------------------------------

  const handleCancel = (bookingId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) {
      return;
    }

    const allBookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

    const updatedBookings = allBookings.map((booking) => {
      if (String(booking.id) === String(bookingId)) {
        return {
          ...booking,
          status: "Cancelled",
        };
      }

      return booking;
    });

    localStorage.setItem(
      "bookings",
      JSON.stringify(updatedBookings)
    );

    // Refresh booking history
    const currentUser =
      JSON.parse(localStorage.getItem("currentUser"));

    const userBookings = updatedBookings.filter(
      (booking) =>
        String(booking.userId) === String(currentUser.id)
    );

    setBookings(userBookings);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors duration-300">

      {/* -------------------------------- */}
      {/* NAVBAR */}
      {/* -------------------------------- */}

      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* -------------------------------- */}
      {/* MAIN */}
      {/* -------------------------------- */}

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* -------------------------------- */}
        {/* HEADING */}
        {/* -------------------------------- */}

        <div className="text-center mb-10">

          <h1 className="text-3xl sm:text-4xl font-bold">
            Booking History
          </h1>

          <p className="mt-2 text-gray-500 dark:text-gray-400">
            View and manage your car bookings
          </p>

        </div>

        {/* -------------------------------- */}
        {/* NO BOOKINGS */}
        {/* -------------------------------- */}

        {bookings.length === 0 ? (

          <div className="text-center py-20">

            <div className="text-5xl mb-5">
              🚗
            </div>

            <h2 className="text-2xl font-semibold">
              No Bookings Yet
            </h2>

            <p className="mt-2 text-gray-500 dark:text-gray-400">
              Your booking history will appear here after you book a car.
            </p>

            <button
              onClick={() => navigate("/cars")}
              className="mt-6 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition"
            >
              Browse Cars
            </button>

          </div>

        ) : (

          /* -------------------------------- */
          /* BOOKINGS */
          /* -------------------------------- */

          <div className="space-y-6">

            {bookings.map((booking, index) => (

              <div
                key={booking.id || index}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm p-5 sm:p-6 transition-colors duration-300"
              >

                {/* -------------------------------- */}
                {/* BOOKING HEADER */}
                {/* -------------------------------- */}

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">

                  <div>

                    <h2 className="text-xl font-bold">
                      {booking.car}
                    </h2>

                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Booking #{index + 1}
                    </p>

                  </div>

                  {/* STATUS */}

                  <span
                    className={`inline-block w-fit px-3 py-1 rounded-full text-sm font-medium ${
                      booking.status === "Cancelled"
                        ? "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400"
                        : "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400"
                    }`}
                  >
                    {booking.status || "Confirmed"}
                  </span>

                </div>

                {/* -------------------------------- */}
                {/* CUSTOMER DETAILS */}
                {/* -------------------------------- */}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

                  {/* CUSTOMER NAME */}

                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Customer Name
                    </p>

                    <p className="font-medium mt-1">
                      {booking.name}
                    </p>
                  </div>

                  {/* EMAIL */}

                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Email
                    </p>

                    <p className="font-medium mt-1 break-all">
                      {booking.email}
                    </p>
                  </div>

                  {/* PHONE */}

                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Phone
                    </p>

                    <p className="font-medium mt-1">
                      {booking.phone}
                    </p>
                  </div>

                  {/* PICKUP */}

                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Pickup Date
                    </p>

                    <p className="font-medium mt-1">
                      {booking.pickup}
                    </p>
                  </div>

                  {/* RETURN */}

                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Return Date
                    </p>

                    <p className="font-medium mt-1">
                      {booking.returnDate}
                    </p>
                  </div>

                  {/* RENTAL DAYS */}

                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Rental Duration
                    </p>

                    <p className="font-medium mt-1">
                      {booking.rentalDays
                        ? `${booking.rentalDays} ${
                            booking.rentalDays === 1
                              ? "Day"
                              : "Days"
                          }`
                        : "—"}
                    </p>
                  </div>

                </div>

                {/* -------------------------------- */}
                {/* PRICE SUMMARY */}
                {/* -------------------------------- */}

                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">

                  <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-5">

                    <h3 className="font-semibold text-lg mb-4">
                      Price Summary
                    </h3>

                    <div className="space-y-3">

                      {/* PRICE PER DAY */}

                      <div className="flex justify-between items-center">

                        <span className="text-gray-500 dark:text-gray-400">
                          Price per day
                        </span>

                        <span className="font-medium">
                          {booking.pricePerDay
                            ? `₹${Number(
                                booking.pricePerDay
                              ).toLocaleString("en-IN")}`
                            : "—"}
                        </span>

                      </div>

                      {/* RENTAL DAYS */}

                      <div className="flex justify-between items-center">

                        <span className="text-gray-500 dark:text-gray-400">
                          Rental days
                        </span>

                        <span className="font-medium">
                          {booking.rentalDays || "—"}
                        </span>

                      </div>

                      {/* TOTAL */}

                      <div className="border-t border-gray-200 dark:border-gray-700 pt-3 flex justify-between items-center">

                        <span className="text-lg font-bold">
                          Total Amount
                        </span>

                        <span className="text-2xl font-bold text-red-600">
                          {booking.totalPrice
                            ? `₹${Number(
                                booking.totalPrice
                              ).toLocaleString("en-IN")}`
                            : "—"}
                        </span>

                      </div>

                    </div>

                  </div>

                </div>

                {/* -------------------------------- */}
                {/* CANCEL BUTTON */}
                {/* -------------------------------- */}

                {booking.status !== "Cancelled" && (

                  <div className="mt-6 pt-5 border-t border-gray-200 dark:border-gray-700">

                    <button
                      onClick={() =>
                        handleCancel(booking.id)
                      }
                      className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg transition"
                    >
                      Cancel Booking
                    </button>

                  </div>

                )}

                {/* -------------------------------- */}
                {/* CANCELLED MESSAGE */}
                {/* -------------------------------- */}

                {booking.status === "Cancelled" && (

                  <div className="mt-5 pt-5 border-t border-gray-200 dark:border-gray-700">

                    <p className="text-sm text-red-600 dark:text-red-400 font-medium">
                      This booking has been cancelled.
                    </p>

                  </div>

                )}

              </div>

            ))}

          </div>

        )}

      </main>

      {/* -------------------------------- */}
      {/* FOOTER */}
      {/* -------------------------------- */}

      <Footer />

    </div>
  );
}

export default BookingHistory;