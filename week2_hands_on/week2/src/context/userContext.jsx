import { UserAuthContext } from "../hooks/userAuth.js";
import { useState } from "react";

export default function UserContext({ children }) {
  const [contextData, setContextData] = useState({
    flag: false,
  });

  return (
    <UserAuthContext.Provider value={{ contextData, setContextData }}>
      {children}
    </UserAuthContext.Provider>
  );
}
