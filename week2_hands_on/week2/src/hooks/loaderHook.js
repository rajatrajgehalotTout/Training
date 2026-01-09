import { createContext, useContext } from "react";

export const LoaderContext = createContext(null);
export const UseLoaderContext = () => useContext(LoaderContext);
