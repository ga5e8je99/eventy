'use client';
import ProtectedRoute from "../../Components/ProtectedRoute";
import ContactUs from "../../Pages/ContactUs";

export default function ContactPage() {
  return (
    <ProtectedRoute>
      <ContactUs />
    </ProtectedRoute>
  );
}
