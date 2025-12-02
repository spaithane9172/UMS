"use client";
import axios from "axios";
import { useEffect, useState } from "react";
interface RoleType {
  _id: string;
  name: string;
  description: string;
  role: string;
  department: string;
  actions: [string];
}
interface ActionsType {
  _id: string;
  name: string;
  description: string;
  value: string;
}

const page = ({ permissionData, fetchAllPermissions }: any) => {
  const [permissionName, setPermissionName] = useState(permissionData.name);
  const [description, setDescription] = useState(permissionData.description);
  const [role, setRole] = useState(permissionData.role);
  const [allRoles, setAllRoles] = useState<RoleType[]>([]);
  const [department, setDepartment] = useState(permissionData.department);
  const [allDepartment, setAllDepartment] = useState<RoleType[]>([]);
  const [actions, setActions] = useState<string[]>(permissionData.actions);
  const [allActions, setAllActions] = useState<ActionsType[]>([]);

  const updatePermission = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      if (
        permissionName.length < 3 ||
        description.length < 3 ||
        role.length === 0 ||
        department.length === 0
      ) {
        alert("fill correct data");
        return;
      }
      console.log(permissionName, description, role, department, actions);
      const response = await axios.put(
        process.env.NEXT_PUBLIC_API_URL + "/permissions/updatePermission",
        {
          id: permissionData._id,
          name: permissionName,
          description,
          role,
          department,
          actions,
        },
        {
          withCredentials: true,
        }
      );
      console.log("ssssssssssssssssssssss");
      fetchAllPermissions();
      alert("permission updated successful.");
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

  const fetchAllRoles = async () => {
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
  const fetchAllDepartment = async () => {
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

  const fetchAllActions = async () => {
    try {
      const response = await axios.get(
        process.env.NEXT_PUBLIC_API_URL + "/action/getAllActions",
        {
          withCredentials: true,
        }
      );
      setAllActions(response.data.data);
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
    fetchAllRoles();
    fetchAllDepartment();
    fetchAllActions();
  }, []);

  return (
    <div className="h-screen w-full flex justify-center items-center pt-20">
      <form
        onSubmit={updatePermission}
        className="w-2/5 shadow-2xl flex flex-col pt-6 pb-15 px-10 border border-slate-300 rounded-xl bg-white"
      >
        <h1 className="text-center font-semibold text-2xl mb-5">
          Update Permission
        </h1>
        <input
          type="text"
          className="w-full border border-slate-400 flex rounded-lg my-3 py-3 px-3 outline-none"
          placeholder="Permission Name"
          value={permissionName}
          onChange={(e) => {
            setPermissionName(e.target.value);
          }}
        />
        <input
          type="text"
          className="w-full border border-slate-400 flex rounded-lg my-3 py-3 px-3 outline-none"
          placeholder="Description"
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
          }}
        />
        <select
          className="w-full border border-slate-400 rounded-lg my-3 py-3 px-3 outline-none bg-white text-gray-700 cursor-pointer focus:ring-2 focus:ring-violet-500 focus:border-violet-500 mb-3"
          onChange={(e) => {
            setRole(e.target.value);
          }}
          value={role}
        >
          <option value="">Select Role</option>
          {allRoles.map((rData) => (
            <option value={rData._id} key={rData._id}>
              {rData.name}
            </option>
          ))}
        </select>
        <select
          className="w-full border border-slate-400 rounded-lg my-3 py-3 px-3 outline-none bg-white text-gray-700 cursor-pointer focus:ring-2 focus:ring-violet-500 focus:border-violet-500 mb-3"
          onChange={(e) => {
            setDepartment(e.target.value);
          }}
          value={department}
        >
          <option value="">Select Department</option>
          {allDepartment.map((rData) => (
            <option value={rData._id} key={rData._id}>
              {rData.name}
            </option>
          ))}
        </select>
        <div className="h-30 overflow-y-scroll">
          {allActions.map((rData) => (
            <label key={rData._id} className="flex items-center gap-2">
              <input
                type="checkbox"
                value={rData.value}
                onChange={(e) => {
                  const value = e.target.value;
                  const checked = e.target.checked;
                  console.log(actions);
                  setActions(
                    (prev) =>
                      checked
                        ? [...prev, value] // add
                        : prev.filter((id) => id !== value) // remove
                  );
                }}
                checked={actions.includes(rData.value)}
              />
              {rData.name}
            </label>
          ))}
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-violet-500 hover:bg-violet-600 font-semibold text-white mt-6"
        >
          Add User
        </button>
      </form>
    </div>
  );
};

export default page;
