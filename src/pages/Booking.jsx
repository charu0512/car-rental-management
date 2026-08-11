import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BookingForm from "../components/BookingForm";

function Booking( { darkMode, setDarkMode } ) {
  return (
    <>
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold">
            Book Your Car
          </h1>

          <p className="text-gray-600 mt-3">
            Fill in your details to reserve your favorite car.
          </p>
        </div>

        <BookingForm />
      </section>

      <Footer />
    </>
  );
}

export default Booking;