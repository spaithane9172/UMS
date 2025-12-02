"use client";

import AddAction from "@/components/action-management/AddAction";
import UpdateAction from "@/components/action-management/UpdateAction";
import { AuthContext } from "@/context/UserAuthenticationContext";
import axios from "axios";
import { usePathname } from "next/navigation";
import { useContext, useEffect, useState } from "react";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

interface actionType {
  value: string;
  name: string;
  description: string;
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
  const [allActions, setAllActions] = useState<actionType[]>([]);
  const [actionData, setActinData] = useState<actionType | null>(null);
  const context = useContext(AuthContext);

  const [showAddUserForm, setShowAddUserForm] = useState(false);
  const [showUpdateUserForm, setShowUpdateUserForm] = useState(false);
  const [permissions, setPermissions] = useState<permissionsType[]>([]);
  const [isUserAllowed, setIsUserAllowed] = useState({
    create: false,
    delete: false,
    update: false,
  });
  const path = usePathname();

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
      create: isAllowed("createAction"),
      delete: isAllowed("deleteAction"),
      update: isAllowed("updateAction"),
    });
  }, [permissions]);
  const fetchAllActions = async () => {
    try {
      const response = await axios.get(
        process.env.NEXT_PUBLIC_API_URL + "/action/getAllActions",
        {
          withCredentials: true,
        }
      );
      console.log(response.data.data);
      setAllActions(response.data.data);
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
    fetchAllActions();
  }, []);
  const deleteAction = async (actionId: any) => {
    try {
      const response = await axios.delete(
        process.env.NEXT_PUBLIC_API_URL + "/action/deleteAction/" + actionId,
        {
          withCredentials: true,
        }
      );
      fetchAllActions();
      alert("Action deleted.");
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
              <h1 className="font-semibold text-xl">Roles Management</h1>
            </div>
            <div>
              {isUserAllowed.create && (
                <button
                  onClick={() => {
                    setShowAddUserForm(true);
                  }}
                  className="cursor-pointer px-6 py-2 bg-violet-500 text-white hover:bg-violet-600 rounded-lg shadow-lg"
                >
                  Add Action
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
                  <AddAction fetchAllRoles={fetchAllActions} />
                </div>
              )}
              {showUpdateUserForm && (
                <div className="absolute top-0 left-0 w-full">
                  <button
                    onClick={() => {
                      setShowUpdateUserForm(false);
                    }}
                    className="bg-gray-600 text-white px-6  py-2 absolute right-80 top-25  rounded-lg shadow-lg cursor-pointer"
                  >
                    Close
                  </button>
                  <UpdateAction
                    actionData={actionData}
                    fetchAllActions={fetchAllActions}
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
                    Value
                  </th>

                  <th className="px-6 py-3 text-left text-sm font-medium">
                    Operations
                  </th>
                </tr>
              </thead>
              <tbody className="text-gray-700 text-sm">
                {allActions.map((data, indx) => (
                  <tr
                    key={indx}
                    className="hover:bg-violet-50 border-b border-gray-200 even:bg-gray-50"
                  >
                    <td className="px-6 py-3">{data.name}</td>
                    <td className="px-6 py-3">{data.description}</td>
                    <td className="px-6 py-3">{data.value}</td>
                    <td className="px-6 py-3 flex space-x-3">
                      {isUserAllowed.update && (
                        <button
                          onClick={() => {
                            setActinData(data);
                            setShowUpdateUserForm(true);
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
                            deleteAction(data._id);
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
