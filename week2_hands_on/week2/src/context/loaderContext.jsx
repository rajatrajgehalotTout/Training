import { LoaderContext } from "../hooks/loaderHook.js";
import { useState } from "react";

export default function LoaderContextProvider({ children }) {
  const [loading, setLoading] = useState(false);
  return (
    <LoaderContext.Provider value={{ loading, setLoading }}>
      {children}
    </LoaderContext.Provider>
  );
}
