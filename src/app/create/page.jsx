'use client';
import ProtectedRoute from "../../Components/ProtectedRoute";
import Create from "../../Pages/Create";

export default function CreatePage() {
  return (
    <ProtectedRoute>
      <Create />
    </ProtectedRoute>
  );
}
