import { useState } from "react";
import cars from "../data/cars";

function BookingForm() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    car: "",
    pickup: "",
    returnDate: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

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

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      alert("Enter a valid email.");
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      alert("Phone number must contain 10 digits.");
      return;
    }

    if (formData.returnDate < formData.pickup) {
      alert("Return date cannot be before pickup date.");
      return;
    }

    const existingBookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

    existingBookings.push(formData);

    localStorage.setItem(
      "bookings",
      JSON.stringify(existingBookings)
    );

    alert("Booking Successful!");

    setFormData({
      name: "",
      email: "",
      phone: "",
      car: "",
      pickup: "",
      returnDate: "",
    });
  };

  return (

    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-xl rounded-xl p-8 space-y-6"
    >

      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={formData.name}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
      />

      <input
        type="email"
        name="email"
        placeholder="Email Address"
        value={formData.email}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
      />

      <input
        type="text"
        name="phone"
        placeholder="Phone Number"
        value={formData.phone}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
      />

      <select
        name="car"
        value={formData.car}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
      >
        <option value="">Select Car</option>

        {cars.map((car) => (
          <option key={car.id} value={car.name}>
            {car.name}
          </option>
        ))}

      </select>

      <div className="grid md:grid-cols-2 gap-4">

        <input
          type="date"
          name="pickup"
          value={formData.pickup}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <input
          type="date"
          name="returnDate"
          value={formData.returnDate}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

      </div>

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