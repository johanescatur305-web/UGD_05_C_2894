import { createContext, useState } from "react";

export const AuthContext = createContext();
const STORAGE_KEY = "isLoggedIn";

export default function AuthProvider({ children }) {
  const [isLogin, setIsLogin] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return window.localStorage.getItem(STORAGE_KEY) === "true";
  });

  const login = () => {
    window.localStorage.setItem(STORAGE_KEY, "true");
    setIsLogin(true);
  };

  const logout = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    setIsLogin(false);
  };

  return (
    <AuthContext.Provider value={{ isLogin, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
