import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Cars from "./pages/Cars";
import Booking from "./pages/Booking";
import BookingHistory from "./pages/BookingHistory";
import CarDetails from "./pages/CarDetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cars" element={<Cars />} />
      <Route path="/cars/:id" element={<CarDetails />} />
      <Route path="/booking" element={<Booking />} />
      <Route path="/booking-history" element={<BookingHistory />} />
    </Routes>
  );
}

export default App;