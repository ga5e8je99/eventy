'use client';

import { useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckToken } from "../Contexts/CheckToken";

const PublicRoute = ({ children }) => {
  const router = useRouter();
  const isTokenValid = useContext(CheckToken);
  const [canRender, setCanRender] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const token = localStorage.getItem("token");
    if (!token) {
      setCanRender(true);
      return;
    }

    if (isTokenValid === true) {
      router.replace("/home");
    } else if (isTokenValid === false) {
      localStorage.removeItem("token");
      setCanRender(true);
    }
  }, [isTokenValid, router]);

  if (!canRender) {
    return null;
  }

  return children;
};

export default PublicRoute;
