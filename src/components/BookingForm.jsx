import { useState } from "react";
import cars from "../data/cars";
import { useNavigate } from "react-router-dom";
import { isCarAvailable } from "../utils/bookingUtils";

function BookingForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    car: "",
    pickup: "",
    returnDate: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Check login
    const currentUser =
      JSON.parse(localStorage.getItem("currentUser")) || null;

    if (!currentUser) {
      alert("Please login before booking a car.");
      navigate("/login");
      return;
    }

    // Required fields
    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.car ||
      !formData.pickup ||
      !formData.returnDate
    ) {
      alert("Please fill all fields.");
      return;
    }

    // Email validation
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      alert("Enter a valid email.");
      return;
    }

    // Phone validation
    if (!/^[0-9]{10}$/.test(formData.phone)) {
      alert("Phone number must contain 10 digits.");
      return;
    }

    // Date validation
    if (formData.returnDate < formData.pickup) {
      alert("Return date cannot be before pickup date.");
      return;
    }

    // Check car availability
    const available = isCarAvailable(
      formData.car,
      formData.pickup,
      formData.returnDate
    );

    if (!available) {
      alert(
        `${formData.car} is already booked for these dates. Please select another car or different dates.`
      );
      return;
    }

    // Get existing bookings
    const existingBookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

    // Create booking
    const newBooking = {
      id: Date.now(),
      userId: currentUser.id,

      name: formData.name,
      email: formData.email,
      phone: formData.phone,

      car: formData.car,

      pickup: formData.pickup,
      returnDate: formData.returnDate,

      status: "Confirmed",
    };

    // Save booking
    existingBookings.push(newBooking);

    localStorage.setItem(
      "bookings",
      JSON.stringify(existingBookings)
    );

    alert("Booking Successful!");

    navigate("/history");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-gray-900 shadow-xl rounded-xl p-8 space-y-6"
    >

      {/* Full Name */}
      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={formData.name}
        onChange={handleChange}
        className="w-full border border-gray-300 dark:border-gray-700 rounded-lg p-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
      />

      {/* Email */}
      <input
        type="email"
        name="email"
        placeholder="Email Address"
        value={formData.email}
        onChange={handleChange}
        className="w-full border border-gray-300 dark:border-gray-700 rounded-lg p-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
      />

      {/* Phone */}
      <input
        type="text"
        name="phone"
        placeholder="Phone Number"
        value={formData.phone}
        onChange={handleChange}
        maxLength="10"
        className="w-full border border-gray-300 dark:border-gray-700 rounded-lg p-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
      />

      {/* Car */}
      <select
        name="car"
        value={formData.car}
        onChange={handleChange}
        className="w-full border border-gray-300 dark:border-gray-700 rounded-lg p-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
      >
        <option value="">
          Select Car
        </option>

        {cars.map((car) => {
          const available = isCarAvailable(
            car.name,
            formData.pickup,
            formData.returnDate
          );

          return (
            <option
              key={car.id}
              value={car.name}
              disabled={!available}
            >
              {car.name}
              {!available ? " - Not Available" : " - Available"}
            </option>
          );
        })}
      </select>

      {/* Dates */}
      <div className="grid md:grid-cols-2 gap-4">

        <div>
          <label className="block text-sm mb-2 text-gray-700 dark:text-gray-300">
            Pickup Date
          </label>

          <input
            type="date"
            name="pickup"
            value={formData.pickup}
            onChange={handleChange}
            min={new Date().toISOString().split("T")[0]}
            className="w-full border border-gray-300 dark:border-gray-700 rounded-lg p-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-sm mb-2 text-gray-700 dark:text-gray-300">
            Return Date
          </label>

          <input
            type="date"
            name="returnDate"
            value={formData.returnDate}
            onChange={handleChange}
            min={
              formData.pickup ||
              new Date().toISOString().split("T")[0]
            }
            className="w-full border border-gray-300 dark:border-gray-700 rounded-lg p-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          />
        </div>

      </div>

      {/* Availability message */}
      {formData.car &&
        formData.pickup &&
        formData.returnDate && (
          <div
            className={`p-3 rounded-lg text-sm font-medium ${
              isCarAvailable(
                formData.car,
                formData.pickup,
                formData.returnDate
              )
                ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
            }`}
          >
            {isCarAvailable(
              formData.car,
              formData.pickup,
              formData.returnDate
            )
              ? "✓ This car is available for your selected dates."
              : "✕ This car is already booked for your selected dates."}
          </div>
        )}

      {/* Submit */}
      <button
        type="submit"
        className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition"
      >
        Confirm Booking
      </button>

    </form>
  );
}

export default BookingForm;