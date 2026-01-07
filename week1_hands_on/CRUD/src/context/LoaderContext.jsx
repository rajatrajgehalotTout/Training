import { LoaderContext } from "../hook/loaderHook.js";
import { useState } from "react";

function LoaderContextProvider({ children }) {
  const [loading, setLoading] = useState(false);
  return (
    <LoaderContext.Provider value={{ loading, setLoading }}>
      {children}
    </LoaderContext.Provider>
  );
}

export default LoaderContextProvider;
