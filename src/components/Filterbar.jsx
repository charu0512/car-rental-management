function FilterBar({
  category,
  setCategory,
  price,
  setPrice,
}) {
  return (
    <div className="grid md:grid-cols-2 gap-4">

      {/* Category */}

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
      >
        <option value="All">All Categories</option>
        <option value="SUV">SUV</option>
        <option value="Sedan">Sedan</option>
        <option value="Sports">Sports</option>
      </select>

      {/* Price */}

      <select
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
      >
        <option value="All">All Prices</option>
        <option value="150">Below ₹150/day</option>
        <option value="200">Below ₹200/day</option>
        <option value="250">Below ₹250/day</option>
      </select>

    </div>
  );
}

export default FilterBar;