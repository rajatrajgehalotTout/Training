import { useState, useEffect } from "react";
import { UserContext } from "../hooks/userHook.js";

export default function UserContextProvider({ children }) {
  const [user, setUser] = useState(() => {
    const jsonValue = localStorage.getItem("user");
    if (jsonValue) {
      return JSON.parse(jsonValue);
    } else {
      return { email: "", role: "" };
    }
  });

  function login(user) {
    setUser(user);
    localStorage.setItem("user", JSON.stringify(user));
  }

  function logout() {
    setUser({ email: "", role: "" });
    localStorage.removeItem("user");
  }

  return (
    <>
      <UserContext.Provider value={{ user, login, logout }}>
        {children}
      </UserContext.Provider>
    </>
  );
}
