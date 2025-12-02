"use client";
import SideNavbar from "@/components/dashboard/SideNavbar";
import { AuthContext } from "@/context/UserAuthenticationContext";
import { useContext, useEffect } from "react";

const RootLayoutDesign = ({ children }: any) => {
  const context = useContext(AuthContext);
  const { user } = context || {};

  return (
    <div className="flex pt-[14vh] h-screen">
      {user && (
        <div className="w-1/4 h-[86vh] border-r border-slate-600 shadow-lg pt-3">
          <SideNavbar />
        </div>
      )}

      <div className={`${user ? "w-3/4" : "w-full"} overflow-y-scroll`}>
        {children}
      </div>
    </div>
  );
};

export default RootLayoutDesign;
