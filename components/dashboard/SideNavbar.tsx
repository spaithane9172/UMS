"use client";

import { AuthContext } from "@/context/UserAuthenticationContext";
import axios from "axios";
import Link from "next/link";
import { useContext, useEffect, useState } from "react";
interface permissionsType {
  name: String;
  description: String;
  _id: String;
  actions: [String];
  role: String;
  department: String;
}
const SideNavbar = () => {
  const [permissions, setPermissions] = useState<permissionsType[]>([]);
  const context = useContext(AuthContext);

  const fetchUserPermissions = async () => {
    try {
      const response = await axios.get(
        process.env.NEXT_PUBLIC_API_URL + "/permissions/getUserPermissions",
        {
          withCredentials: true,
        }
      );
      console.log(response.data.data);
      setPermissions(response?.data.data);
    } catch (error: unknown) {
      let message = "Something went wrong";

      if (error && typeof error === "object" && "response" in error) {
        const axiosError = error as {
          response?: { data?: { message?: string } };
        };
        message = axiosError.response?.data?.message || message;
      }
      alert(message);
    }
  };
  useEffect(() => {
    fetchUserPermissions();
    if (context?.user === null) {
      setPermissions([]);
    }
  }, [context?.user]);
  return (
    <div>
      {permissions.map((data, indx) => (
        <Link
          href={data.name.toLocaleLowerCase().replaceAll(" ", "-")}
          key={indx}
        >
          <div className="px-6 py-3 border-b border-slate-300 cursor-pointer hover:bg-slate-100 font-semibold">
            {data.name}
          </div>
        </Link>
      ))}
    </div>
  );
};

export default SideNavbar;
