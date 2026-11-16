'use client';
import ProtectedRoute from "../../Components/ProtectedRoute";
import Search from "../../Pages/Search";

export default function SearchPage() {
  return (
    <ProtectedRoute>
      <Search />
    </ProtectedRoute>
  );
}
