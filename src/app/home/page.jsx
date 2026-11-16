'use client';
import ProtectedRoute from "../../Components/ProtectedRoute";
import Home from "../../Pages/Home";

export default function HomePage() {
  return (
    <ProtectedRoute>
      <Home />
    </ProtectedRoute>
  );
}
