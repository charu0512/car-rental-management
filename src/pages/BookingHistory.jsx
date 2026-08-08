import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function BookingHistory() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const savedBookings =
      JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(savedBookings);
  }, []);

  const deleteBooking = (index) => {
    const updatedBookings = bookings.filter((_, i) => i !== index);

    setBookings(updatedBookings);

    localStorage.setItem(
      "bookings",
      JSON.stringify(updatedBookings)
    );
  };

  const clearBookings = () => {
    if (window.confirm("Are you sure you want to delete all bookings?")) {
      localStorage.removeItem("bookings");
      setBookings([]);
    }
  };

  return (
    <>
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="flex justify-between items-center mb-10">

          <h1 className="text-4xl font-bold">
            Booking History
          </h1>

          {bookings.length > 0 && (
            <button
              onClick={clearBookings}
              className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg transition"
            >
              Clear All
            </button>
          )}

        </div>

        {bookings.length === 0 ? (

          <div className="bg-gray-100 rounded-xl p-16 text-center">

            <h2 className="text-2xl font-semibold mb-3">
              No Bookings Found
            </h2>

            <p className="text-gray-600">
              Book a car to see your booking history.
            </p>

          </div>

        ) : (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {bookings.map((booking, index) => (

              <div
                key={index}
                className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition"
              >

                <div className="flex justify-between items-center mb-4">

                  <h2 className="text-xl font-bold text-red-600">
                    {booking.car}
                  </h2>

                  <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full">
                    Confirmed
                  </span>

                </div>

                <div className="space-y-2 text-gray-700">

                  <p>
                    <strong>Name:</strong> {booking.name}
                  </p>

                  <p>
                    <strong>Email:</strong> {booking.email}
                  </p>

                  <p>
                    <strong>Phone:</strong> {booking.phone}
                  </p>

                  <p>
                    <strong>Pickup:</strong> {booking.pickup}
                  </p>

                  <p>
                    <strong>Return:</strong> {booking.returnDate}
                  </p>

                </div>

                <button
                  onClick={() => deleteBooking(index)}
                  className="mt-6 w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition"
                >
                  Delete Booking
                </button>

              </div>

            ))}

          </div>

        )}

      </section>

      <Footer />
    </>
  );
}

export default BookingHistory;