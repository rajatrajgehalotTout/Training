import { createContext, useContext } from "react";

export const UserAuthContext = createContext(null);
export const useUserAuth = () => useContext(UserAuthContext);
