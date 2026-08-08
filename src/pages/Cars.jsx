import { useState } from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import CarCard from "../components/CarCard";

import cars from "../data/cars";

function Cars() {

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("All");

  const [price, setPrice] = useState("All");

  const filteredCars = cars.filter((car) => {

    const matchesSearch =
      car.name.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || car.category === category;

    const matchesPrice =
      price === "All" || car.price <= Number(price);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesPrice
    );

  });

  return (
    <>

      <Navbar />

      <section className="max-w-7xl mx-auto px-6 py-16">

        <h1 className="text-4xl font-bold text-center">
          Our Cars
        </h1>

        <p className="text-center text-gray-500 mt-3 mb-10">
          Browse our premium rental collection
        </p>

        {/* Search */}

        <div className="mb-6">

          <SearchBar
            search={search}
            setSearch={setSearch}
          />

        </div>

        {/* Filters */}

        <div className="mb-10">

          <FilterBar
            category={category}
            setCategory={setCategory}
            price={price}
            setPrice={setPrice}
          />

        </div>

        {/* Results */}

        {filteredCars.length > 0 ? (

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

            {filteredCars.map((car) => (

              <CarCard
                key={car.id}
                car={car}
              />

            ))}

          </div>

        ) : (

          <div className="text-center py-20">

            <h2 className="text-2xl font-semibold text-gray-500">
              No Cars Found
            </h2>

            <p className="text-gray-400 mt-2">
              Try changing your search or filters.
            </p>

          </div>

        )}

      </section>

      <Footer />

    </>
  );
}

export default Cars;