"use client";
import { useContext, useEffect } from "react";
import TopBarButtons from "./TopBarButtons";
import TopBarLogo from "./TopBarLogo";
import axios from "axios";
import { AuthContext } from "@/context/UserAuthenticationContext";

const TopBar = () => {
  const context = useContext(AuthContext);
  useEffect(() => {
    context?.checkIsUserLogin();
    console.log(context?.user);
  }, []);
  return (
    <div className="flex justify-between items-center px-20 h-[13vh] border-b border-slate-300 shadow-lg w-full fixed z-50 bg-white">
      <TopBarLogo />
      {context?.user && <TopBarButtons />}
    </div>
  );
};

export default TopBar;
