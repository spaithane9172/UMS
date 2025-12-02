"use client";
import DashboardContent from "@/components/dashboard/DashboardContent";
import { AuthContext } from "@/context/UserAuthenticationContext";
import { useContext, useEffect } from "react";

export default function Home() {
  const context = useContext(AuthContext);
  useEffect(() => {
    context?.checkIsUserLogin();
  }, []);
  return (
    <div>
      <div>
        <DashboardContent />
      </div>
    </div>
  );
}
