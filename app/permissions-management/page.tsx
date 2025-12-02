"use client";

import axios from "axios";
import { usePathname } from "next/navigation";
import { useContext, useEffect, useState } from "react";
import AddPermission from "@/components/permission-management/AddPermission";
import UpdatePermission from "@/components/permission-management/updatePermission";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { AuthContext } from "@/context/UserAuthenticationContext";

interface UserType {
  name: string;
  description: string;
  role: string;
  department: string;
  actions: [string];
  _id: string;
}

interface permissionsType {
  name: String;
  description: String;
  _id: String;
  actions: [String];
  role: String;
  department: String;
}
const page = () => {
  const [allPermissions, setAllPermissions] = useState<UserType[]>([]);
  const [permissions, setPermissions] = useState<permissionsType[]>([]);
  const [permissionData, setPermissionData] = useState<permissionsType | null>(
    null
  );
  const [showAddUserForm, setShowAddUserForm] = useState(false);
  const [showUpdateUserForm, setShowUpdateUserForm] = useState(false);
  const [isUserAllowed, setIsUserAllowed] = useState({
    create: false,
    delete: false,
    update: false,
  });
  const path = usePathname();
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
  }, []);

  const fetchAllPermissions = async () => {
    console.log("call after update");
    try {
      const response = await axios.get(
        process.env.NEXT_PUBLIC_API_URL + "/permissions/getAllPermissions",
        {
          withCredentials: true,
        }
      );
      setAllPermissions(response.data.data);
    } catch (error: unknown) {
      let message = "Something went wrong";

      if (error && typeof error === "object" && "response" in error) {
        const axiosError = error as {
          response?: { data?: { message?: string } };
        };
        message = axiosError.response?.data?.message || message;
      }
    }
  };
  useEffect(() => {
    fetchAllPermissions();
  }, []);

  const isAllowed = (actionName: string): boolean => {
    const result =
      permissions
        .find(
          (d: permissionsType) =>
            d.name.toLowerCase().replaceAll(" ", "-") === path.replace("/", "")
        )
        ?.actions.includes(actionName) || false;

    console.log("result for " + actionName + " " + result);
    return result;
  };
  useEffect(() => {
    setIsUserAllowed({
      create: isAllowed("createPermission"),
      delete: isAllowed("deletePermission"),
      update: isAllowed("updatePermission"),
    });
  }, [permissions, allPermissions]);

  const deletePermission = async (permissionId: any) => {
    try {
      const response = await axios.delete(
        process.env.NEXT_PUBLIC_API_URL +
          "/permissions/deletePermission/" +
          permissionId,
        {
          withCredentials: true,
        }
      );
      fetchAllPermissions();
      alert("Permission deleted.");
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
  return (
    <div className="px-4 py-6 w-full">
      {context?.user && (
        <div>
          <div className="flex justify-between">
            <div className="mb-6">
              <h1 className="font-semibold text-xl">Permissions Management</h1>
            </div>
            <div>
              {isUserAllowed.create && (
                <button
                  onClick={() => {
                    setShowAddUserForm(true);
                  }}
                  className="cursor-pointer px-6 py-2 bg-violet-500 text-white hover:bg-violet-600 rounded-lg shadow-lg"
                >
                  Add Permission
                </button>
              )}
              {showAddUserForm && (
                <div className="absolute top-0 left-0 w-full">
                  <button
                    onClick={() => {
                      setShowAddUserForm(false);
                    }}
                    className="bg-gray-600 text-white px-6  py-2 absolute right-80 top-25  rounded-lg shadow-lg cursor-pointer"
                  >
                    Close
                  </button>
                  <AddPermission fetchAllPermissions={fetchAllPermissions} />
                </div>
              )}
              {showUpdateUserForm && (
                <div className="absolute top-0 left-0 w-full">
                  <button
                    onClick={() => {
                      setShowUpdateUserForm(false);
                      setPermissionData(null);
                    }}
                    className="bg-gray-600 text-white px-6  py-2 absolute right-80 top-25  rounded-lg shadow-lg cursor-pointer"
                  >
                    Close
                  </button>
                  <UpdatePermission
                    permissionData={permissionData}
                    fetchAllPermissions={fetchAllPermissions}
                  />
                </div>
              )}
            </div>
          </div>
          <div className="w-full flex-1">
            <table className="w-full bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
              <thead className="bg-violet-600 text-white">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-medium">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium">
                    Description
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium">
                    Role
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium">
                    Department
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium">
                    Actions
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium">
                    Operation
                  </th>
                </tr>
              </thead>
              <tbody className="text-gray-700 text-sm">
                {allPermissions.map((data, indx) => (
                  <tr
                    key={indx}
                    className="hover:bg-violet-50 border-b border-gray-200 even:bg-gray-50"
                  >
                    <td className="px-6 py-3">{data.name}</td>
                    <td className="px-6 py-3">{data.description}</td>
                    <td className="px-6 py-3">{data.role}</td>
                    <td className="px-6 py-3">{data.department}</td>
                    <td className="px-6 py-3 capitalize">
                      {data.actions.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </td>
                    <td className="px-6 py-3 flex space-x-3">
                      {isUserAllowed.update && (
                        <button
                          onClick={() => {
                            setShowUpdateUserForm(true);
                            setPermissionData(data);
                          }}
                        >
                          <FaEdit
                            size={22}
                            className="text-blue-600 cursor-pointer"
                          />{" "}
                        </button>
                      )}
                      {isUserAllowed.delete && (
                        <button
                          onClick={() => {
                            deletePermission(data._id);
                          }}
                        >
                          <MdDelete
                            size={22}
                            className="text-red-600 cursor-pointer"
                          />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default page;
