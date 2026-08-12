import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import carsData from "../data/cars";

function AdminCars() {
  const [cars, setCars] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingCar, setEditingCar] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    price: "",
    fuel: "",
    seats: "",
    transmission: "",
    category: "",
    image: "",
    description: "",
    available: true,
  });

  // --------------------------------
  // LOAD CARS
  // --------------------------------

  useEffect(() => {
    const storedCars = JSON.parse(
      localStorage.getItem("cars")
    );

    if (storedCars && storedCars.length > 0) {
      setCars(storedCars);
    } else {
      localStorage.setItem(
        "cars",
        JSON.stringify(carsData)
      );

      setCars(carsData);
    }
  }, []);

  // --------------------------------
  // HANDLE INPUT
  // --------------------------------

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // --------------------------------
  // RESET FORM
  // --------------------------------

  const resetForm = () => {
    setFormData({
      name: "",
      brand: "",
      price: "",
      fuel: "",
      seats: "",
      transmission: "",
      category: "",
      image: "",
      description: "",
      available: true,
    });

    setEditingCar(null);
    setShowForm(false);
  };

  // --------------------------------
  // ADD / UPDATE CAR
  // --------------------------------

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.brand ||
      !formData.price ||
      !formData.fuel ||
      !formData.seats ||
      !formData.transmission ||
      !formData.category
    ) {
      alert("Please fill all required fields.");
      return;
    }

    let updatedCars;

    if (editingCar) {
      // UPDATE CAR

      updatedCars = cars.map((car) =>
        car.id === editingCar.id
          ? {
              ...car,
              ...formData,
              price: Number(formData.price),
              seats: Number(formData.seats),
            }
          : car
      );

      alert("Car updated successfully!");
    } else {
      // ADD CAR

      const newCar = {
        id: Date.now(),

        name: formData.name,
        brand: formData.brand,
        price: Number(formData.price),
        fuel: formData.fuel,
        seats: Number(formData.seats),
        transmission: formData.transmission,
        category: formData.category,
        image: formData.image,
        description: formData.description,
        available: formData.available,
      };

      updatedCars = [...cars, newCar];

      alert("Car added successfully!");
    }

    setCars(updatedCars);

    localStorage.setItem(
      "cars",
      JSON.stringify(updatedCars)
    );

    resetForm();
  };

  // --------------------------------
  // EDIT CAR
  // --------------------------------

  const handleEdit = (car) => {
    setEditingCar(car);

    setFormData({
      name: car.name || "",
      brand: car.brand || "",
      price: car.price || "",
      fuel: car.fuel || "",
      seats: car.seats || "",
      transmission: car.transmission || "",
      category: car.category || "",
      image: car.image || "",
      description: car.description || "",
      available:
        car.available !== undefined
          ? car.available
          : true,
    });

    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // --------------------------------
  // DELETE CAR
  // --------------------------------

  const handleDelete = (carId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this car?"
    );

    if (!confirmDelete) {
      return;
    }

    const updatedCars = cars.filter(
      (car) => car.id !== carId
    );

    setCars(updatedCars);

    localStorage.setItem(
      "cars",
      JSON.stringify(updatedCars)
    );

    alert("Car deleted successfully!");
  };

  // --------------------------------
  // TOGGLE AVAILABILITY
  // --------------------------------

  const toggleAvailability = (carId) => {
    const updatedCars = cars.map((car) =>
      car.id === carId
        ? {
            ...car,
            available: !car.available,
          }
        : car
    );

    setCars(updatedCars);

    localStorage.setItem(
      "cars",
      JSON.stringify(updatedCars)
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 text-gray-900 dark:text-white">

      {/* HEADER */}

      <header className="bg-white dark:bg-gray-900 border-b dark:border-gray-800">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <div>
            <h1 className="text-2xl font-bold text-red-600">
              CarRental Admin
            </h1>

            <p className="text-sm text-gray-500 dark:text-gray-400">
              Car Management
            </p>
          </div>

          <Link
            to="/admin"
            className="bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-lg"
          >
            ← Dashboard
          </Link>

        </div>

      </header>

      {/* MAIN */}

      <main className="max-w-7xl mx-auto px-6 py-8">

        {/* PAGE HEADER */}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

          <div>

            <h2 className="text-3xl font-bold">
              Manage Cars
            </h2>

            <p className="text-gray-500 dark:text-gray-400 mt-1">
              Add, edit and manage your rental cars.
            </p>

          </div>

          <button
            onClick={() => {
              setEditingCar(null);
              setShowForm(true);
            }}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-lg font-medium"
          >
            + Add New Car
          </button>

        </div>

        {/* ADD / EDIT FORM */}

        {showForm && (
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-6 mb-8">

            <div className="flex items-center justify-between mb-6">

              <h3 className="text-xl font-bold">
                {editingCar
                  ? "Edit Car"
                  : "Add New Car"}
              </h3>

              <button
                onClick={resetForm}
                className="text-gray-500 hover:text-red-600 text-xl"
              >
                ✕
              </button>

            </div>

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
            >

              {/* NAME */}

              <div>
                <label className="block text-sm font-medium mb-2">
                  Car Name *
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="BMW M4 Competition"
                  className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-3 bg-white dark:bg-gray-800"
                />
              </div>

              {/* BRAND */}

              <div>
                <label className="block text-sm font-medium mb-2">
                  Brand *
                </label>

                <input
                  type="text"
                  name="brand"
                  value={formData.brand}
                  onChange={handleChange}
                  placeholder="BMW"
                  className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-3 bg-white dark:bg-gray-800"
                />
              </div>

              {/* PRICE */}

              <div>
                <label className="block text-sm font-medium mb-2">
                  Price Per Day *
                </label>

                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="220"
                  min="0"
                  className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-3 bg-white dark:bg-gray-800"
                />
              </div>

              {/* CATEGORY */}

              <div>
                <label className="block text-sm font-medium mb-2">
                  Category *
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-3 bg-white dark:bg-gray-800"
                >
                  <option value="">
                    Select Category
                  </option>

                  <option value="Luxury">
                    Luxury
                  </option>

                  <option value="SUV">
                    SUV
                  </option>

                  <option value="Sedan">
                    Sedan
                  </option>

                  <option value="Hatchback">
                    Hatchback
                  </option>

                  <option value="Sports">
                    Sports
                  </option>
                </select>
              </div>

              {/* FUEL */}

              <div>
                <label className="block text-sm font-medium mb-2">
                  Fuel *
                </label>

                <select
                  name="fuel"
                  value={formData.fuel}
                  onChange={handleChange}
                  className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-3 bg-white dark:bg-gray-800"
                >
                  <option value="">
                    Select Fuel
                  </option>

                  <option value="Petrol">
                    Petrol
                  </option>

                  <option value="Diesel">
                    Diesel
                  </option>

                  <option value="Electric">
                    Electric
                  </option>

                  <option value="Hybrid">
                    Hybrid
                  </option>
                </select>
              </div>

              {/* SEATS */}

              <div>
                <label className="block text-sm font-medium mb-2">
                  Seats *
                </label>

                <input
                  type="number"
                  name="seats"
                  value={formData.seats}
                  onChange={handleChange}
                  min="1"
                  placeholder="5"
                  className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-3 bg-white dark:bg-gray-800"
                />
              </div>

              {/* TRANSMISSION */}

              <div>
                <label className="block text-sm font-medium mb-2">
                  Transmission *
                </label>

                <select
                  name="transmission"
                  value={formData.transmission}
                  onChange={handleChange}
                  className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-3 bg-white dark:bg-gray-800"
                >
                  <option value="">
                    Select Transmission
                  </option>

                  <option value="Automatic">
                    Automatic
                  </option>

                  <option value="Manual">
                    Manual
                  </option>
                </select>
              </div>

              {/* IMAGE */}

              <div>
                <label className="block text-sm font-medium mb-2">
                  Image URL
                </label>

                <input
                  type="text"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="/images/bmw.png"
                  className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-3 bg-white dark:bg-gray-800"
                />
              </div>

              {/* DESCRIPTION */}

              <div className="md:col-span-2">

                <label className="block text-sm font-medium mb-2">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Enter car description..."
                  className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-3 bg-white dark:bg-gray-800"
                />

              </div>

              {/* AVAILABILITY */}

              <div className="md:col-span-2">

                <label className="flex items-center gap-3 cursor-pointer">

                  <input
                    type="checkbox"
                    name="available"
                    checked={formData.available}
                    onChange={handleChange}
                    className="w-5 h-5"
                  />

                  <span className="font-medium">
                    Car is currently available
                  </span>

                </label>

              </div>

              {/* BUTTONS */}

              <div className="md:col-span-2 flex gap-3">

                <button
                  type="submit"
                  className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium"
                >
                  {editingCar
                    ? "Update Car"
                    : "Add Car"}
                </button>

                <button
                  type="button"
                  onClick={resetForm}
                  className="border border-gray-300 dark:border-gray-700 px-6 py-3 rounded-lg"
                >
                  Cancel
                </button>

              </div>

            </form>

          </div>
        )}

        {/* CAR COUNT */}

        <div className="mb-5">

          <p className="text-gray-500 dark:text-gray-400">
            Total Cars:{" "}
            <span className="font-bold text-gray-900 dark:text-white">
              {cars.length}
            </span>
          </p>

        </div>

        {/* CAR TABLE */}

        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden">

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-gray-50 dark:bg-gray-800">

                <tr>

                  <th className="text-left px-5 py-4 text-sm">
                    Car
                  </th>

                  <th className="text-left px-5 py-4 text-sm">
                    Category
                  </th>

                  <th className="text-left px-5 py-4 text-sm">
                    Fuel
                  </th>

                  <th className="text-left px-5 py-4 text-sm">
                    Price
                  </th>

                  <th className="text-left px-5 py-4 text-sm">
                    Status
                  </th>

                  <th className="text-left px-5 py-4 text-sm">
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody>

                {cars.map((car) => (

                  <tr
                    key={car.id}
                    className="border-t border-gray-200 dark:border-gray-800"
                  >

                    {/* CAR */}

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-4">

                        {car.image ? (
                          <img
                            src={car.image}
                            alt={car.name}
                            className="w-20 h-14 object-cover rounded-lg"
                          />
                        ) : (
                          <div className="w-20 h-14 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                            🚗
                          </div>
                        )}

                        <div>

                          <p className="font-semibold">
                            {car.name}
                          </p>

                          <p className="text-sm text-gray-500">
                            {car.brand}
                          </p>

                        </div>

                      </div>

                    </td>

                    {/* CATEGORY */}

                    <td className="px-5 py-4">
                      {car.category}
                    </td>

                    {/* FUEL */}

                    <td className="px-5 py-4">
                      {car.fuel}
                    </td>

                    {/* PRICE */}

                    <td className="px-5 py-4 font-semibold">
                      ₹{car.price}/day
                    </td>

                    {/* STATUS */}

                    <td className="px-5 py-4">

                      <button
                        onClick={() =>
                          toggleAvailability(car.id)
                        }
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          car.available
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {car.available
                          ? "Available"
                          : "Unavailable"}
                      </button>

                    </td>

                    {/* ACTIONS */}

                    <td className="px-5 py-4">

                      <div className="flex gap-2">

                        <button
                          onClick={() =>
                            handleEdit(car)
                          }
                          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg text-sm"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            handleDelete(car.id)
                          }
                          className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg text-sm"
                        >
                          Delete
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </main>

    </div>
  );
}

export default AdminCars;