import UserContext from "./context/userContext.jsx";
import React from "react";
import { Routes, Route } from "react-router-dom";
import { Suspense } from "react";
import ProtectedRoute from "./components/protectedRoute.jsx";
import Home from "./pages/home.jsx";
import Login from "./pages/Login.jsx";
import BookDetail from "./pages/book.jsx";
import LoaderContextProvider from "./context/loaderContext.jsx";
import Loader from "./components/UI/loader.jsx";
import { UseLoaderContext } from "./hooks/loaderHook.js";
//import About from "./pages/about.jsx";
const About = React.lazy(() => import("./pages/about.jsx"));
import FallbackLoader from "./components/UI/fallbackLoader.jsx";
import Home2 from "./pages/Home2.jsx";
import MyBooks from "./pages/mybooks.jsx";
import Home3 from "./pages/Home3.jsx";

import { UserAuthContext } from "./hooks/userAuth.js";

export default function App() {
  return (
    <LoaderContextProvider>
      <UserContext>
        <Loader />
        <Routes>
          <Route path="/" element={<Home3 />}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route
            path="/book/:id"
            element={
              <ProtectedRoute>
                <BookDetail />
              </ProtectedRoute>
            }
          ></Route>
          <Route
            path="/about"
            element={
              <Suspense fallback={<FallbackLoader message="loading..." />}>
                <About />
              </Suspense>
            }
          ></Route>
          <Route
            path="/mybooks"
            element={
              <ProtectedRoute>
                <MyBooks />
              </ProtectedRoute>
            }
          ></Route>
        </Routes>
      </UserContext>
    </LoaderContextProvider>
  );
}
