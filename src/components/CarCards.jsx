import { Link } from "react-router-dom";

function CarCard({ car }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300">

      <img
        src={car.image}
        alt={car.name}
        className="w-full h-56 object-cover"
      />

      <div className="p-5">

        <h3 className="text-2xl font-bold">
          {car.name}
        </h3>

        <p className="text-red-600 font-semibold mt-2">
          ${car.price} / Day
        </p>

        <div className="mt-4 space-y-2 text-gray-600">

          <p>
            <strong>Fuel:</strong> {car.fuel}
          </p>

          <p>
            <strong>Seats:</strong> {car.seats}
          </p>

          <p>
            <strong>Category:</strong> {car.category}
          </p>

          <p>
            <strong>Status:</strong>{" "}
            {car.available ? (
              <span className="text-green-600">
                Available
              </span>
            ) : (
              <span className="text-red-600">
                Not Available
              </span>
            )}
          </p>

        </div>

        <Link
          to={`/cars/${car.id}`}
          className="block mt-6 bg-red-600 text-white text-center py-3 rounded-lg hover:bg-red-700"
        >
          View Details
        </Link>

      </div>
    </div>
  );
}

export default CarCard;