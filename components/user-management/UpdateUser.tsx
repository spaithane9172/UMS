"use client";
import { AuthContext } from "@/context/UserAuthenticationContext";
import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { MdDelete } from "react-icons/md";

interface positionType {
  role: string;
  department: string;
}
interface roleTypes {
  name: string;
  description: string;
  _id: string;
}
interface departmentTypes {
  name: string;
  description: string;
  _id: string;
}

const page = ({ userData, fetchAllUsers }: any) => {
  const [firstName, setFirstName] = useState(userData.firstName);
  const [lastName, setLastName] = useState(userData.lastName);
  const [position, setPosition] = useState<positionType[]>(
    userData.position.map((item: any) => ({
      role: item.role._id,
      department: item.department._id,
    }))
  );
  const [role, setRole] = useState("");
  const [department, setDepartment] = useState("");
  const [allRoles, setAllRoles] = useState<roleTypes[]>([]);
  const [allDepartment, setAllDepartment] = useState<departmentTypes[]>([]);

  const updateUser = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      if (firstName.length < 3 || lastName.length < 3) {
        alert("fill correct data");
        return;
      }
      console.log(firstName, lastName, position);
      const response = await axios.put(
        process.env.NEXT_PUBLIC_API_URL + "/user/updateUser",
        {
          id: userData._id,
          firstName,
          lastName,
          position,
        },
        {
          withCredentials: true,
        }
      );
      fetchAllUsers();
      alert("user updated successful.");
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

  const fetchRoles = async () => {
    try {
      const response = await axios.get(
        process.env.NEXT_PUBLIC_API_URL + "/roles/getAllRoles",
        {
          withCredentials: true,
        }
      );
      setAllRoles(response.data.data);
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
  const fetchDepartments = async () => {
    try {
      const response = await axios.get(
        process.env.NEXT_PUBLIC_API_URL + "/department/getAllDepartments",
        {
          withCredentials: true,
        }
      );
      setAllDepartment(response.data.data);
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
    console.log(position);
    fetchRoles();
    fetchDepartments();
  }, []);

  return (
    <div className="h-screen w-full flex justify-center items-center pt-20">
      <form
        onSubmit={updateUser}
        className="w-2/5 shadow-2xl flex flex-col pt-6 pb-15 px-10 border border-slate-300 rounded-xl bg-white"
      >
        <h1 className="text-center font-semibold text-2xl mb-5">Update User</h1>
        <input
          type="text"
          className="w-full border border-slate-400 flex rounded-lg my-3 py-3 px-3 outline-none"
          placeholder="First Name"
          value={firstName}
          onChange={(e) => {
            setFirstName(e.target.value);
          }}
        />
        <input
          type="text"
          className="w-full border border-slate-400 flex rounded-lg my-3 py-3 px-3 outline-none"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => {
            setLastName(e.target.value);
          }}
        />
        {position.length > 0 && (
          <div className="max-h-30 overflow-y-scroll">
            <table className="w-full bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
              <thead className="bg-violet-600 text-white">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-medium">
                    Role
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium">
                    Department
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium">
                    Operation
                  </th>
                </tr>
              </thead>
              <tbody className="text-gray-700 text-sm ">
                {position.map((data, indx) => (
                  <tr
                    key={indx}
                    className="hover:bg-violet-50 border-b border-gray-200 even:bg-gray-50 h-fit"
                  >
                    <td className="px-6 py-3">
                      {allRoles.find((d) => d._id === data.role)?.name}
                    </td>
                    <td className="px-6 py-3">
                      {
                        allDepartment.find((d) => d._id === data.department)
                          ?.name
                      }
                    </td>

                    <td className="px-6 py-3 flex space-x-3">
                      <button
                        onClick={() => {
                          const posData = [];
                          for (let i = 0; i < position.length; i++) {
                            if (i !== indx) {
                              posData.push(position[i]);
                            }
                          }
                          setPosition(posData);
                        }}
                      >
                        <MdDelete
                          size={22}
                          className="text-red-600 cursor-pointer"
                        />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <select
          className="w-full border border-slate-400 rounded-lg my-3 py-3 px-3 outline-none bg-white text-gray-700 cursor-pointer focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
          onChange={(e) => {
            setRole(e.target.value);
          }}
          value={role}
        >
          <option value="">Select Role</option>
          {allRoles.map((rData) => (
            <option value={rData._id}>{rData.name}</option>
          ))}
        </select>
        <select
          className="w-full border border-slate-400 rounded-lg my-3 py-3 px-3 outline-none bg-white text-gray-700 cursor-pointer focus:ring-2 focus:ring-violet-500 focus:border-violet-500 mb-10"
          onChange={(e) => {
            setDepartment(e.target.value);
          }}
          value={department}
        >
          <option value="">Select Department</option>
          {allDepartment.map((rData) => (
            <option value={rData._id}>{rData.name}</option>
          ))}
        </select>

        <button
          onClick={(e) => {
            e.preventDefault();
            if (!role || !department) {
              alert(
                "if you want to add position then select both role and department."
              );
              return;
            }
            position.push({ role: role, department: department });
            setRole("");
            setDepartment("");
          }}
          className="w-full py-3 bg-violet-500 hover:bg-violet-600 font-semibold text-white mb-3 cursor-pointer"
        >
          Add Role & Department
        </button>

        <button
          type="submit"
          className="w-full py-3 bg-violet-500 hover:bg-violet-600 font-semibold text-white cursor-pointer"
        >
          Update
        </button>
      </form>
    </div>
  );
};

export default page;
