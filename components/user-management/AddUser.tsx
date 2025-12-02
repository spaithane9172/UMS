"use client";
import { AuthContext } from "@/context/UserAuthenticationContext";
import axios from "axios";
import { useContext, useState } from "react";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";

const page = ({ fetchAllUsers }: any) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setConfirmShowPassword] = useState(false);
  const context = useContext(AuthContext);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const registerUser = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      if (
        password !== confirmPassword ||
        firstName.length < 3 ||
        lastName.length < 3 ||
        email.length < 6 ||
        password.length < 3
      ) {
        alert("fill correct data");
        return;
      }
      const response = await axios.post(
        process.env.NEXT_PUBLIC_API_URL + "/user/register",
        {
          email,
          password,
          firstName,
          lastName,
        },
        {
          withCredentials: true,
        }
      );
      fetchAllUsers();
      alert("registration successful.");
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
        onSubmit={registerUser}
        className="w-2/5 shadow-2xl flex flex-col pt-6 pb-15 px-10 border border-slate-300 rounded-xl bg-white"
      >
        <h1 className="text-center font-semibold text-2xl mb-5">Add User</h1>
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
        <input
          type="email"
          className="w-full border border-slate-400 flex rounded-lg my-3 py-3 px-3 outline-none"
          placeholder="Email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />
        <div className="w-full border border-slate-400 flex rounded-lg my-3 ">
          <input
            type={showPassword ? "text" : "password"}
            className="w-full outline-none px-3"
            placeholder="Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
          />
          <button
            onClick={(e) => {
              e.preventDefault();
              setShowPassword((prev) => !prev);
            }}
            className="px-3 py-3 bg-violet-200 hover:bg-violet-300 cursor-pointer rounded-r-lg"
          >
            {showPassword ? <FaEyeSlash size={22} /> : <FaEye size={22} />}
          </button>
        </div>

        <div className="w-full border border-slate-400 flex rounded-lg mt-3 mb-10">
          <input
            type={showConfirmPassword ? "text" : "password"}
            className="w-full outline-none px-3"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
            }}
          />
          <button
            onClick={(e) => {
              e.preventDefault();
              setConfirmShowPassword((prev) => !prev);
            }}
            className="px-3 py-3 bg-violet-200 hover:bg-violet-300 cursor-pointer rounded-r-lg"
          >
            {showConfirmPassword ? (
              <FaEyeSlash size={22} />
            ) : (
              <FaEye size={22} />
            )}
          </button>
        </div>
        <button
          type="submit"
          className="w-full py-3 bg-violet-500 hover:bg-violet-600 font-semibold text-white "
        >
          Add User
        </button>
      </form>
    </div>
  );
};

export default page;
