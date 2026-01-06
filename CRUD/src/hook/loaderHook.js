import { useContext, createContext } from "react";

const LoaderContext = createContext();
const useLoaderContext = () => useContext(LoaderContext);

export { LoaderContext, useLoaderContext };
