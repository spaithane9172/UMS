// context/AuthContext.tsx
"use client";
import axios from "axios";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useState, ReactNode } from "react";
interface positionType {
  role: { _id: string; name: string; description: string };
  department: { _id: string; name: string; description: string };
}
interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  position: positionType[];
}

interface AuthContextType {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  loading: boolean;
  checkIsUserLogin: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

const AuthContextProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const path = usePathname();
  const router = useRouter();

  const checkIsUserLogin = async () => {
    try {
      const response = await axios.get(
        process.env.NEXT_PUBLIC_API_URL + "/user/me",
        {
          withCredentials: true,
        }
      );
      if (response.status === 200) {
        setUser(response.data.user);
      }
    } catch (error) {
      if (path !== "/login") {
        router.push("/login");
      }
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user: user,
        setUser: setUser,
        loading: loading,
        checkIsUserLogin: checkIsUserLogin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;
