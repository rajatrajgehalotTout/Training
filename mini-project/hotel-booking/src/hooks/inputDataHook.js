import { useContext, createContext } from "react";

const InputDataContext = createContext();
const useInputData = () => useContext(InputDataContext);
export { InputDataContext, useInputData };
