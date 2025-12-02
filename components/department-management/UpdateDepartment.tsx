"use client";
import axios from "axios";
import { useState } from "react";

const UpdateDepartment = ({ departmentData, fetchAllDepartments }: any) => {
  console.log(departmentData);
  const [name, setName] = useState(departmentData.name);
  const [description, serDescription] = useState(departmentData.description);

  const updateDepartment = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      if (name.length < 3 || description.length < 3) {
        alert("fill correct data");
        return;
      }
      const response = await axios.put(
        process.env.NEXT_PUBLIC_API_URL + "/department/updateDepartment",
        {
          id: departmentData._id,
          name,
          description,
        },
        {
          withCredentials: true,
        }
      );
      fetchAllDepartments();
      alert("department update successful.");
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
    <div className="h-screen w-full flex justify-center items-center pt-20">
      <form
        onSubmit={updateDepartment}
        className="w-2/5 shadow-2xl flex flex-col pt-6 pb-15 px-10 border border-slate-300 rounded-xl bg-white"
      >
        <h1 className="text-center font-semibold text-2xl mb-5">
          Update Department
        </h1>
        <input
          type="text"
          className="w-full border border-slate-400 flex rounded-lg my-3 py-3 px-3 outline-none"
          placeholder="Name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
          }}
        />
        <input
          type="text"
          className="w-full border border-slate-400 flex rounded-lg my-3 py-3 px-3 outline-none"
          placeholder="Description"
          value={description}
          onChange={(e) => {
            serDescription(e.target.value);
          }}
        />

        <button
          type="submit"
          className="w-full py-3 bg-violet-500 hover:bg-violet-600 font-semibold text-white "
        >
          Update Department
        </button>
      </form>
    </div>
  );
};

export default UpdateDepartment;
