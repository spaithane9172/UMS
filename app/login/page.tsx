"use client";
import { AuthContext } from "@/context/UserAuthenticationContext";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useContext, useEffect, useState } from "react";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import Link from "next/link";

const page = () => {
  const [showPassword, setShowPassword] = useState(false);
  const context = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (context?.user) {
      router.push("/");
    }
  }, [context?.user]);

  const loginUser = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      if (email.length < 8 || password.length < 3) {
        alert("Invalid credentials.");
        return;
      }
      const response = await axios.post(
        process.env.NEXT_PUBLIC_API_URL + "/user/login",
        {
          email,
          password,
        },
        {
          withCredentials: true,
        }
      );
      console.log(response);
      context?.setUser(response.data.data);
      router.push("/");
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
    <div className="h-screen w-full flex justify-center items-center">
      {!context?.user && (
        <form
          onSubmit={loginUser}
          className="w-2/5 shadow-2xl flex flex-col pt-6 pb-15 px-10 border border-slate-300 rounded-xl"
        >
          <h1 className="text-center font-semibold text-2xl mb-10">LogIn</h1>
          <input
            type="email"
            className="w-full border border-slate-400 flex rounded-lg my-3 py-3 px-3 outline-none"
            placeholder="Email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
          <div className="w-full border border-slate-400 flex rounded-lg mt-6 mb-10">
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
          <button
            type="submit"
            className="w-full py-3 bg-violet-500 hover:bg-violet-600 font-semibold text-white cursor-pointer"
          >
            LogIn
          </button>
          <p className="mt-3 text-center">
            Don't Have an account?{" "}
            <Link href="/signup" className="text-blue-600">
              SignUp
            </Link>
          </p>
        </form>
      )}
    </div>
  );
};

export default page;
