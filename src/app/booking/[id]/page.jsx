'use client';
import ProtectedRoute from "../../../Components/ProtectedRoute";
import BookingPage from "../../../Pages/BookingPage";

export default function BookingRoutePage() {
  return (
    <ProtectedRoute>
      <BookingPage />
    </ProtectedRoute>
  );
}
