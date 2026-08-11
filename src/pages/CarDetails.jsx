import { useParams, Link } from "react-router-dom";
import cars from "../data/cars";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function CarDetails( { darkMode, setDarkMode }) {

  const { id } = useParams();

  const car = cars.find(
    (c) => c.id === parseInt(id)
  );

  if (!car) {
    return (
      <h1 className="text-center text-3xl py-20">
        Car Not Found
      </h1>
    );
  }

  return (
    <>
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-2 gap-10">

          {/* Image */}
          <div>
            <img
              src={car.image}
              alt={car.name}
              className="w-full rounded-xl shadow-lg"
            />
          </div>

          {/* Details */}
          <div>

            <h1 className="text-4xl font-bold">
              {car.name}
            </h1>

            <p className="text-red-600 text-2xl font-bold mt-4">
              ₹{car.price}/day
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">

              <div className="p-4 border rounded">
                Fuel: {car.fuel}
              </div>

              <div className="p-4 border rounded">
                Seats: {car.seats}
              </div>

              <div className="p-4 border rounded">
                Transmission: {car.transmission}
              </div>

              <div className="p-4 border rounded">
                Category: {car.category}
              </div>

            </div>

            <p className="mt-8 text-gray-600">
              {car.description}
            </p>

            <Link
              to="/booking"
              className="inline-block mt-8 bg-red-600 text-white px-6 py-3 rounded"
            >
              Book Now
            </Link>

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default CarDetails;