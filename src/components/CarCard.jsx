import { Link } from "react-router-dom";

function CarCard({ car }) {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden shadow-md dark:shadow-gray-950 transition-colors duration-300">

      <img
        src={car.image}
        alt={car.name}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">

        <h2 className="text-lg font-bold text-gray-900 dark:text-white">
          {car.name}
        </h2>

        <p className="text-red-600 font-semibold mt-1">
          ₹{car.price} / day
        </p>

        <p className="text-gray-600 dark:text-gray-400 mt-2">
          {car.fuel}
        </p>

        <p className="text-gray-600 dark:text-gray-400">
          {car.seats} Seats
        </p>

        <Link
          to={`/cars/${car.id}`}
          className="inline-block mt-4 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition"
        >
          View Details
        </Link>

      </div>

    </div>
  );
}

export default CarCard;