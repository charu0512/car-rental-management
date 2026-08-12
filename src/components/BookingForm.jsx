import { useState } from "react";
import cars from "../data/cars";
import { useNavigate, useSearchParams } from "react-router-dom";
import { isCarAvailable } from "../utils/bookingUtils";

function BookingForm() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Get car ID from URL
  const selectedCarId = searchParams.get("car");

  const selectedCar = cars.find(
    (car) => car.id === Number(selectedCarId)
  );

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    car: selectedCar ? selectedCar.name : "",
    pickup: "",
    returnDate: "",
  });

  // -----------------------------------
  // HANDLE INPUT CHANGE
  // -----------------------------------

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // -----------------------------------
  // FIND SELECTED CAR
  // -----------------------------------

  const currentCar = cars.find(
    (car) => car.name === formData.car
  );

  // -----------------------------------
  // CALCULATE RENTAL DAYS
  // -----------------------------------

  const calculateRentalDays = () => {
    if (!formData.pickup || !formData.returnDate) {
      return 0;
    }

    const pickupDate = new Date(formData.pickup);
    const returnDate = new Date(formData.returnDate);

    const difference =
      returnDate.getTime() - pickupDate.getTime();

    const days =
      difference / (1000 * 60 * 60 * 24);

    return days + 1;
  };

  const rentalDays = calculateRentalDays();

  // -----------------------------------
  // PRICE CALCULATION
  // -----------------------------------

  const pricePerDay = currentCar
    ? Number(currentCar.price)
    : 0;

  const totalPrice =
    rentalDays > 0
      ? rentalDays * pricePerDay
      : 0;

  // -----------------------------------
  // HANDLE SUBMIT
  // -----------------------------------

  const handleSubmit = (e) => {
    e.preventDefault();

    // -----------------------------------
    // CHECK LOGIN
    // -----------------------------------

    const currentUser =
      JSON.parse(
        localStorage.getItem("currentUser")
      ) || null;

    if (!currentUser) {
      alert("Please login before booking a car.");
      navigate("/login");
      return;
    }

    // -----------------------------------
    // REQUIRED FIELDS
    // -----------------------------------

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

    // -----------------------------------
    // EMAIL VALIDATION
    // -----------------------------------

    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      alert("Enter a valid email.");
      return;
    }

    // -----------------------------------
    // PHONE VALIDATION
    // -----------------------------------

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      alert("Phone number must contain 10 digits.");
      return;
    }

    // -----------------------------------
    // DATE VALIDATION
    // -----------------------------------

    if (formData.returnDate < formData.pickup) {
      alert("Return date cannot be before pickup date.");
      return;
    }

    // -----------------------------------
    // CHECK RENTAL DAYS
    // -----------------------------------

    if (rentalDays <= 0) {
      alert("Please select valid pickup and return dates.");
      return;
    }

    // -----------------------------------
    // CHECK CAR AVAILABILITY
    // -----------------------------------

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

    // -----------------------------------
    // GET EXISTING BOOKINGS
    // -----------------------------------

    const existingBookings =
      JSON.parse(
        localStorage.getItem("bookings")
      ) || [];

    // -----------------------------------
    // CREATE NEW BOOKING
    // -----------------------------------

    const newBooking = {
      id: Date.now(),

      userId: currentUser.id,

      name: formData.name,
      email: formData.email,
      phone: formData.phone,

      car: formData.car,

      pickup: formData.pickup,
      returnDate: formData.returnDate,

      // PRICE INFORMATION
      pricePerDay: pricePerDay,
      rentalDays: rentalDays,
      totalPrice: totalPrice,

      status: "Confirmed",
    };

    // -----------------------------------
    // SAVE BOOKING
    // -----------------------------------

    existingBookings.push(newBooking);

    localStorage.setItem(
      "bookings",
      JSON.stringify(existingBookings)
    );

    alert("Booking Successful!");

    // Go to booking history
    navigate("/history");
  };

  // -----------------------------------
  // TODAY'S DATE
  // -----------------------------------

  const today =
    new Date().toISOString().split("T")[0];

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-gray-900 shadow-xl rounded-xl p-8 space-y-6"
    >
      {/* -------------------------------- */}
      {/* FULL NAME */}
      {/* -------------------------------- */}

      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={formData.name}
        onChange={handleChange}
        className="w-full border border-gray-300 dark:border-gray-700 rounded-lg p-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
      />

      {/* -------------------------------- */}
      {/* EMAIL */}
      {/* -------------------------------- */}

      <input
        type="email"
        name="email"
        placeholder="Email Address"
        value={formData.email}
        onChange={handleChange}
        className="w-full border border-gray-300 dark:border-gray-700 rounded-lg p-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
      />

      {/* -------------------------------- */}
      {/* PHONE */}
      {/* -------------------------------- */}

      <input
        type="text"
        name="phone"
        placeholder="Phone Number"
        value={formData.phone}
        onChange={handleChange}
        maxLength="10"
        className="w-full border border-gray-300 dark:border-gray-700 rounded-lg p-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
      />

      {/* -------------------------------- */}
      {/* CAR */}
      {/* -------------------------------- */}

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
          const available =
            !formData.pickup ||
            !formData.returnDate ||
            isCarAvailable(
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

              {formData.pickup &&
              formData.returnDate
                ? available
                  ? " - Available"
                  : " - Not Available"
                : ""}
            </option>
          );
        })}
      </select>

      {/* -------------------------------- */}
      {/* DATES */}
      {/* -------------------------------- */}

      <div className="grid md:grid-cols-2 gap-4">

        {/* PICKUP */}

        <div>
          <label className="block text-sm mb-2 text-gray-700 dark:text-gray-300">
            Pickup Date
          </label>

          <input
            type="date"
            name="pickup"
            value={formData.pickup}
            onChange={handleChange}
            min={today}
            className="w-full border border-gray-300 dark:border-gray-700 rounded-lg p-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          />
        </div>

        {/* RETURN */}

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
              formData.pickup || today
            }
            className="w-full border border-gray-300 dark:border-gray-700 rounded-lg p-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          />
        </div>

      </div>

      {/* -------------------------------- */}
      {/* AVAILABILITY MESSAGE */}
      {/* -------------------------------- */}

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

      {/* -------------------------------- */}
      {/* PRICE SUMMARY */}
      {/* -------------------------------- */}

      {formData.car &&
        formData.pickup &&
        formData.returnDate &&
        rentalDays > 0 && (

          <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 space-y-4">

            <h3 className="text-lg font-semibold">
              Booking Summary
            </h3>

            {/* CAR */}

            <div className="flex justify-between items-center">
              <span className="text-gray-500 dark:text-gray-400">
                Car
              </span>

              <span className="font-medium">
                {formData.car}
              </span>
            </div>

            {/* PRICE PER DAY */}

            <div className="flex justify-between items-center">
              <span className="text-gray-500 dark:text-gray-400">
                Price per day
              </span>

              <span className="font-medium">
                ₹{pricePerDay.toLocaleString("en-IN")}
              </span>
            </div>

            {/* RENTAL DAYS */}

            <div className="flex justify-between items-center">
              <span className="text-gray-500 dark:text-gray-400">
                Rental days
              </span>

              <span className="font-medium">
                {rentalDays}{" "}
                {rentalDays === 1
                  ? "Day"
                  : "Days"}
              </span>
            </div>

            {/* TOTAL */}

            <div className="border-t border-gray-200 dark:border-gray-700 pt-4 flex justify-between items-center">

              <span className="text-lg font-bold">
                Total Price
              </span>

              <span className="text-2xl font-bold text-red-600">
                ₹{totalPrice.toLocaleString("en-IN")}
              </span>

            </div>

          </div>
        )}

      {/* -------------------------------- */}
      {/* CONFIRM BUTTON */}
      {/* -------------------------------- */}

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