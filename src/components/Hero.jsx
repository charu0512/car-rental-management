import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-2 gap-10 items-center">

          {/* Left Side */}
          <div>

            <span className="bg-red-100 text-red-600 px-4 py-2 rounded-full text-sm font-semibold">
              Premium Car Rental
            </span>

            <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 mt-6 leading-tight">
              Find Your
              <span className="text-red-600"> Perfect Ride</span>
            </h1>

            <p className="mt-6 text-lg text-gray-600 leading-8">
              Choose from our premium collection of luxury,
              SUVs, sedans, and family cars at affordable daily prices.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">

              <Link
                to="/cars"
                className="bg-red-600 text-white px-8 py-4 rounded-lg hover:bg-red-700 transition"
              >
                Browse Cars
              </Link>

              <Link
                to="/booking"
                className="border border-gray-300 px-8 py-4 rounded-lg hover:bg-gray-200 transition"
              >
                Book Now
              </Link>

            </div>

          </div>

          {/* Right Side */}

          <div className="flex justify-center">

            <img
              src="/cars/hero-car.png"
              alt="Luxury Car"
              className="w-full max-w-2xl drop-shadow-2xl"
            />

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;