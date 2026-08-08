import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Cars from "./pages/Cars";
import CarDetails from "./pages/CarDetails";
import Booking from "./pages/Booking";
import BookingHistory from "./pages/BookingHistory";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cars" element={<Cars />} />
      <Route path="/car/:id" element={<CarDetails />} />
      <Route path="/booking" element={<Booking />} />
      <Route path="/history" element={<BookingHistory />} />
    </Routes>
  );
}

export default App;