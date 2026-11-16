'use client';
import ProtectedRoute from "../../../Components/ProtectedRoute";
import Event from "../../../Pages/Event";

export default function EventPage() {
  return (
    <ProtectedRoute>
      <Event />
    </ProtectedRoute>
  );
}
