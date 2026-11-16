'use client';

import { useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckToken } from "../Contexts/CheckToken";

const ProtectedRoute = ({ children }) => {
  const router = useRouter();
  const isTokenValid = useContext(CheckToken);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const token = localStorage.getItem("token");
    if (!token || isTokenValid === false) {
      localStorage.removeItem("token");
      router.replace("/login");
    } else if (isTokenValid === true) {
      setAuthorized(true);
    }
  }, [isTokenValid, router]);

  if (!authorized) {
    return null;
  }

  return children;
};

export default ProtectedRoute;
