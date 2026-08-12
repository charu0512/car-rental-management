import { useParams, Link } from "react-router-dom";
import cars from "../data/cars";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function CarDetails({ darkMode, setDarkMode }) {
  const { id } = useParams();

  const car = cars.find((c) => c.id === parseInt(id));

  if (!car) {
    return (
      <>
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold">
              Car Not Found
            </h1>

            <Link
              to="/cars"
              className="inline-block mt-5 bg-red-600 text-white px-6 py-3 rounded-lg"
            >
              Back to Cars
            </Link>
          </div>
        </div>

        <Footer />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors duration-300">

      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-2 gap-10">

          {/* Car Image */}
          <div className="bg-gray-100 dark:bg-gray-900 rounded-xl overflow-hidden">
            <img
              src={car.image}
              alt={car.name}
              className="w-full h-full object-cover rounded-xl shadow-lg"
            />
          </div>

          {/* Car Information */}
          <div>

            <p className="text-red-600 font-semibold mb-2">
              {car.category}
            </p>

            <h1 className="text-4xl font-bold">
              {car.name}
            </h1>

            <p className="text-red-600 text-2xl font-bold mt-4">
              ₹{car.price} / day
            </p>

            {/* Specifications */}
            <div className="grid grid-cols-2 gap-4 mt-8">

              <div className="p-4 border rounded-lg dark:border-gray-700">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Fuel
                </p>
                <p className="font-semibold">
                  {car.fuel}
                </p>
              </div>

              <div className="p-4 border rounded-lg dark:border-gray-700">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Seats
                </p>
                <p className="font-semibold">
                  {car.seats}
                </p>
              </div>

              <div className="p-4 border rounded-lg dark:border-gray-700">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Transmission
                </p>
                <p className="font-semibold">
                  {car.transmission}
                </p>
              </div>

              <div className="p-4 border rounded-lg dark:border-gray-700">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Category
                </p>
                <p className="font-semibold">
                  {car.category}
                </p>
              </div>

            </div>

            {/* Description */}
            <p className="mt-8 text-gray-600 dark:text-gray-300 leading-relaxed">
              {car.description}
            </p>

            {/* Actions */}
            <div className="flex gap-4 mt-8">

              <Link
                to={`/booking?car=${car.id}`}
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition"
              >
                Book This Car
              </Link>

              <Link
                to="/cars"
                className="border border-gray-300 dark:border-gray-700 px-6 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              >
                Back to Cars
              </Link>

            </div>

          </div>

        </div>

      </section>

      <Footer />

    </div>
  );
}

export default CarDetails;