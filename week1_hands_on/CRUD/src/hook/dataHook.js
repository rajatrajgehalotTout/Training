import { useContext, createContext } from "react";

const DataContext = createContext();
const useDataContext = () => useContext(DataContext);

export { DataContext, useDataContext };
