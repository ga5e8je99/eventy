'use client';
import ProtectedRoute from "../../Components/ProtectedRoute";
import Profile from "../../Pages/Profile";

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  );
}
