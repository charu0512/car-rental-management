import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BookingForm from "../components/BookingForm";

function Booking({ darkMode, setDarkMode }) {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors duration-300">

      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <main className="flex-1">

        <section className="max-w-4xl mx-auto px-6 py-16">

          {/* Heading */}
          <div className="text-center mb-10">

            <h1 className="text-4xl font-bold">
              Book Your Car
            </h1>

            <p className="text-gray-600 dark:text-gray-400 mt-3">
              Fill in your details to reserve your favorite car.
            </p>

          </div>

          {/* Booking Form */}
          <BookingForm />

        </section>

      </main>

      <Footer />

    </div>
  );
}

export default Booking;