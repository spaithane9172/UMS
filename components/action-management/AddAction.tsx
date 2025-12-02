"use client";
import axios from "axios";
import { useState } from "react";

const AddAction = ({ fetchAllRoles }: any) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [value, setValue] = useState("");

  const createAction = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(name, description);
    try {
      if (name.length < 3 || description.length < 3 || value.length < 3) {
        alert("fill correct data");
        return;
      }
      const response = await axios.post(
        process.env.NEXT_PUBLIC_API_URL + "/action/createAction",
        {
          name,
          description,
          value,
        },
        {
          withCredentials: true,
        }
      );
      fetchAllRoles();
      alert("role created successful.");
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
        onSubmit={createAction}
        className="w-2/5 shadow-2xl flex flex-col pt-6 pb-15 px-10 border border-slate-300 rounded-xl bg-white"
      >
        <h1 className="text-center font-semibold text-2xl mb-5">Add Action</h1>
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
            setDescription(e.target.value);
          }}
        />
        <input
          type="text"
          className="w-full border border-slate-400 flex rounded-lg my-3 py-3 px-3 outline-none"
          placeholder="Value"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
          }}
        />

        <button
          type="submit"
          className="w-full py-3 bg-violet-500 hover:bg-violet-600 font-semibold text-white "
        >
          Add Action
        </button>
      </form>
    </div>
  );
};

export default AddAction;
