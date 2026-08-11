export function getBookings() {
  return JSON.parse(localStorage.getItem("bookings")) || [];
}

export function isCarAvailable(carName, pickupDate, returnDate) {
  if (!pickupDate || !returnDate) {
    return true;
  }

  const bookings = getBookings();

  const requestedPickup = new Date(pickupDate);
  const requestedReturn = new Date(returnDate);

  const conflictingBooking = bookings.find((booking) => {
    // Cancelled bookings don't block the car
    if (booking.status === "Cancelled") {
      return false;
    }

    // Different car
    if (booking.car !== carName) {
      return false;
    }

    const existingPickup = new Date(booking.pickup);
    const existingReturn = new Date(booking.returnDate);

    // Check date overlap
    return (
      requestedPickup <= existingReturn &&
      requestedReturn >= existingPickup
    );
  });

  return !conflictingBooking;
}