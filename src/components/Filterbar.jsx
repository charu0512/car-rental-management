function FilterBar({
  category,
  setCategory,
  price,
  setPrice,
  fuel,
  setFuel,
  availability,
  setAvailability,
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

      {/* Category */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg px-4 py-3"
      >
        <option value="All">All Categories</option>
        <option value="Sedan">Sedan</option>
        <option value="SUV">SUV</option>
        <option value="Sports">Sports</option>
        <option value="Hatchback">Hatchback</option>
      </select>

      {/* Price */}
      <select
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg px-4 py-3"
      >
        <option value="All">All Prices</option>
        <option value="150">Under ₹150/day</option>
        <option value="200">Under ₹200/day</option>
        <option value="250">Under ₹250/day</option>
        <option value="300">Under ₹300/day</option>
        <option value="500">Under ₹500/day</option>
      </select>

      {/* Fuel */}
      <select
        value={fuel}
        onChange={(e) => setFuel(e.target.value)}
        className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg px-4 py-3"
      >
        <option value="All">All Fuel Types</option>
        <option value="Petrol">Petrol</option>
        <option value="Diesel">Diesel</option>
        <option value="Electric">Electric</option>
        <option value="Hybrid">Hybrid</option>
      </select>

      {/* Availability */}
      <select
        value={availability}
        onChange={(e) => setAvailability(e.target.value)}
        className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg px-4 py-3"
      >
        <option value="All">All Cars</option>
        <option value="Available">Available</option>
        <option value="Unavailable">Unavailable</option>
      </select>

    </div>
  );
}

export default FilterBar;