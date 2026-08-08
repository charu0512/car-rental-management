import { Link } from "react-router-dom";

function CarCard({ car }) {
  return (
    <div className="border rounded-lg p-4">

      <img
        src={car.image}
        alt={car.name}
        className="w-full h-52 object-cover rounded"
      />

      <h2 className="text-xl font-bold mt-3">
        {car.name}
      </h2>

      <p>₹{car.price} / day</p>

      <p>{car.fuel}</p>

      <p>{car.seats} Seats</p>

      <Link
        to={`/car/${car.id}`}
        className="inline-block mt-4 bg-red-600 text-white px-4 py-2 rounded"
      >
        View Details
      </Link>

    </div>
  );
}

export default CarCard;