import { InputDataContext } from "../hooks/inputDataHook.js";
import { useState } from "react";
export default function InputDataContextProvider({ children }) {
  const [inputData, setInputData] = useState({});
  return (
    <InputDataContext.Provider value={{ inputData, setInputData }}>
      {children}
    </InputDataContext.Provider>
  );
}
