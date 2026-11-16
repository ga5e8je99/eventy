'use client';
import ProtectedRoute from "../../../Components/ProtectedRoute";
import CreateSteps from "../../../Pages/CreateSteps";

export default function CreateStepsPage() {
  return (
    <ProtectedRoute>
      <CreateSteps />
    </ProtectedRoute>
  );
}
