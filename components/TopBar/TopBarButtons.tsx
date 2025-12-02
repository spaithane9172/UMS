import { AuthContext } from "@/context/UserAuthenticationContext";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useContext, useState } from "react";
import { FaPowerOff } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
const TopBarButtons = () => {
  const router = useRouter();
  const context = useContext(AuthContext);
  const [showProfileDetails, setShowProfileDetails] = useState(false);
  console.log(context?.user);
  return (
    <div className="flex items-center space-x-6">
      <button
        onClick={() => {
          setShowProfileDetails(true);
        }}
        className="w-8 h-8 flex justify-center items-center border-2 border-black rounded-full cursor-pointer hover:bg-violet-600 hover:text-white hover:border-violet-600 shadow-lg hover:scale-105"
      >
        <FaUser size={18} />
      </button>
      {showProfileDetails && (
        <div className="flex justify-center items-center absolute top-0 left-0 w-full h-screen">
          <div className="absolute top-30 right-60">
            <button
              onClick={() => {
                setShowProfileDetails(false);
              }}
              className="px-6 py-3 bg-gray-500 text-white rounded-lg shadow-lg cursor-pointer"
            >
              Close
            </button>
          </div>
          <div className="bg-white w-1/2 shadow-2xl rounded-xl border border-slate-300 px-10 py-6">
            <h1 className="text-center text-2xl font-semibold mb-6">
              Profile Details
            </h1>
            <div className="flex space-x-3 mb-3">
              <div className="w-1/2 bg-violet-200 px-6 py-3">
                <label htmlFor="" className="text-sm font-bold">
                  First Name
                </label>
                <h1 className="mt-1">{context?.user?.firstName}</h1>
              </div>
              <div className="w-1/2 bg-violet-200 px-6 py-3">
                <label htmlFor="" className="text-sm font-bold">
                  Last Name
                </label>
                <h1 className="mt-1">{context?.user?.firstName}</h1>
              </div>
            </div>
            <div className="w-full bg-violet-200 px-6 py-3">
              <label htmlFor="" className="text-sm font-bold">
                Email
              </label>
              <h1 className="mt-1">{context?.user?.email}</h1>
            </div>

            <div className="mt-6">
              <table className="w-full bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
                <thead className="bg-violet-600 text-white">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-medium">
                      Role
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-medium">
                      Department
                    </th>
                  </tr>
                </thead>
                <tbody className="text-gray-700 text-sm">
                  {context?.user?.position.map((data, indx) => (
                    <tr
                      key={indx}
                      className="hover:bg-violet-50 border-b border-gray-200 even:bg-gray-50"
                    >
                      <td className="px-6 py-3">{data.role.name}</td>
                      <td className="px-6 py-3">{data.department.name}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
      <button
        onClick={async (e) => {
          e.preventDefault();
          try {
            const response = await axios.get(
              process.env.NEXT_PUBLIC_API_URL + "/user/logout",
              {
                withCredentials: true,
              }
            );
            context?.setUser(null);
            router.push("/login");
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
        }}
      >
        <FaPowerOff
          size={26}
          className="cursor-pointer hover:text-violet-600 shadow-lg hover:scale-105"
        />
      </button>
    </div>
  );
};

export default TopBarButtons;
