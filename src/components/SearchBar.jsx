function SearchBar({ search, setSearch }) {
  return (
    <div className="w-full">
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search for a car..."
        className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 rounded-lg px-4 py-3 outline-none focus:border-red-500"
      />
    </div>
  );
}

export default SearchBar;