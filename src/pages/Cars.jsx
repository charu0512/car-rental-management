import { useState } from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import CarCard from "../components/CarCard";

import cars from "../data/cars";

function Cars({ darkMode, setDarkMode }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [price, setPrice] = useState("All");

  // Fuel filter
  const [fuel, setFuel] = useState("All");

  // Availability filter
  const [availability, setAvailability] = useState("All");

  // Selected rental dates
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  /*
    Check whether a particular car is available
    for the selected dates.
  */
  const isCarAvailable = (carId) => {
    // If dates are not selected yet,
    // use the default availability from cars.js
    if (!pickupDate || !returnDate) {
      const car = cars.find((item) => item.id === carId);
      return car?.available !== false;
    }

    // Invalid date range
    if (returnDate < pickupDate) {
      return false;
    }

    // Get all bookings
    const bookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

    // Check if this car has an overlapping booking
    const hasOverlappingBooking = bookings.some((booking) => {
      // Booking must have the same car
      if (booking.car !== cars.find((item) => item.id === carId)?.name) {
        return false;
      }

      // If old booking doesn't have dates, ignore it
      if (!booking.pickup || !booking.returnDate) {
        return false;
      }

      /*
        Overlap condition:

        Existing pickup <= requested return
        AND
        Existing return >= requested pickup
      */
      return (
        booking.pickup <= returnDate &&
        booking.returnDate >= pickupDate
      );
    });

    return !hasOverlappingBooking;
  };

  const filteredCars = cars.filter((car) => {
    const searchText = search.toLowerCase();

    // Search
    const matchesSearch =
      car.name.toLowerCase().includes(searchText) ||
      (car.brand &&
        car.brand.toLowerCase().includes(searchText));

    // Category
    const matchesCategory =
      category === "All" ||
      car.category === category;

    // Price
    const matchesPrice =
      price === "All" ||
      car.price <= Number(price);

    // Fuel
    const matchesFuel =
      fuel === "All" ||
      car.fuel === fuel;

    // Date-based availability
    const carIsAvailable = isCarAvailable(car.id);

    // Availability filter
    const matchesAvailability =
      availability === "All" ||
      (availability === "Available" && carIsAvailable) ||
      (availability === "Unavailable" && !carIsAvailable);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesPrice &&
      matchesFuel &&
      matchesAvailability
    );
  });

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors duration-300">

      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <main className="flex-1">

        {/* PAGE HEADER */}

        <section className="max-w-7xl mx-auto px-6 pt-12 pb-6">

          <h1 className="text-4xl font-bold text-center">
            Our Cars
          </h1>

          <p className="text-center text-gray-500 dark:text-gray-400 mt-3">
            Browse our premium rental collection
          </p>

        </section>


        {/* DATE AVAILABILITY */}

        <section className="max-w-7xl mx-auto px-6 mb-8">

          <div className="bg-gray-100 dark:bg-gray-900 rounded-xl p-6">

            <h2 className="text-xl font-semibold mb-4">
              Check Car Availability
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              {/* Pickup */}

              <div>

                <label className="block text-sm font-medium mb-2">
                  Pickup Date
                </label>

                <input
                  type="date"
                  value={pickupDate}
                  onChange={(e) =>
                    setPickupDate(e.target.value)
                  }
                  className="w-full border border-gray-300 dark:border-gray-700 rounded-lg p-3 bg-white dark:bg-gray-800"
                />

              </div>


              {/* Return */}

              <div>

                <label className="block text-sm font-medium mb-2">
                  Return Date
                </label>

                <input
                  type="date"
                  value={returnDate}
                  min={pickupDate}
                  onChange={(e) =>
                    setReturnDate(e.target.value)
                  }
                  className="w-full border border-gray-300 dark:border-gray-700 rounded-lg p-3 bg-white dark:bg-gray-800"
                />

              </div>


              {/* Clear */}

              <div className="flex items-end">

                <button
                  type="button"
                  onClick={() => {
                    setPickupDate("");
                    setReturnDate("");
                    setAvailability("All");
                  }}
                  className="w-full bg-gray-800 dark:bg-gray-700 text-white py-3 rounded-lg hover:bg-gray-700 transition"
                >
                  Clear Dates
                </button>

              </div>

            </div>


            {/* Invalid date message */}

            {pickupDate &&
              returnDate &&
              returnDate < pickupDate && (

                <p className="text-red-600 mt-3 text-sm">
                  Return date cannot be before pickup date.
                </p>

              )}

          </div>

        </section>


        {/* SEARCH */}

        <section className="max-w-7xl mx-auto px-6">

          <div className="mb-6">

            <SearchBar
              search={search}
              setSearch={setSearch}
            />

          </div>


          {/* FILTERS */}

          <div className="mb-8">

            <FilterBar
              category={category}
              setCategory={setCategory}

              price={price}
              setPrice={setPrice}

              fuel={fuel}
              setFuel={setFuel}

              availability={availability}
              setAvailability={setAvailability}
            />

          </div>


          {/* RESULT COUNT */}

          <div className="flex justify-between items-center mb-6">

            <h2 className="text-xl font-semibold">
              Available Cars
            </h2>

            <span className="text-gray-500 dark:text-gray-400">
              {filteredCars.length} cars found
            </span>

          </div>


          {/* CARS */}

          {filteredCars.length > 0 ? (

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 pb-16">

              {filteredCars.map((car) => {

                const available = isCarAvailable(car.id);

                return (
                  <div
                    key={car.id}
                    className="relative"
                  >

                    {/* Availability Badge */}

                    <div
                      className={`absolute top-3 right-3 z-10 px-3 py-1 rounded-full text-xs font-semibold ${
                        available
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {available
                        ? "Available"
                        : "Unavailable"}
                    </div>

                    <CarCard car={car} />

                  </div>
                );

              })}

            </div>

          ) : (

            <div className="text-center py-20">

              <div className="text-5xl mb-4">
                🚗
              </div>

              <h2 className="text-2xl font-semibold text-gray-500 dark:text-gray-400">
                No Cars Found
              </h2>

              <p className="text-gray-400 mt-2">
                Try changing your search, dates, or filters.
              </p>

            </div>

          )}

        </section>

      </main>

      <Footer />

    </div>
  );
}

export default Cars;