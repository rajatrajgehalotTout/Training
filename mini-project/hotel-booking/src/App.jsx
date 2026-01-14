import Navbar from "./components/NavBar";
import { useForm } from "react-hook-form";
import HeroSection from "./components/HeroSection";
import Signup from "./components/SignupPage";
import Home from "./pages/Home";
import Login from "./components/LoginPage";
import { Routes, Route } from "react-router-dom";
import Details from "./pages/Details.jsx";
import { Toaster } from "react-hot-toast";
import UserContextProvider from "./contexts/userContext.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import InputDataContextProvider from "./contexts/inputDataContext.jsx";
import BookingForm from "./pages/BookingForm.jsx";
function App() {
  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      <UserContextProvider>
        <InputDataContextProvider>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route
              path="/hotels/details/:slug"
              element={
                <ProtectedRoute roles={["user"]}>
                  <Details />
                </ProtectedRoute>
              }
            />
            <Route
              path="/appartments/details/:slug"
              element={
                <ProtectedRoute roles={["user"]}>
                  <Details />
                </ProtectedRoute>
              }
            />
            <Route
              path="/villas/details/:slug"
              element={
                <ProtectedRoute roles={["user"]}>
                  <Details />
                </ProtectedRoute>
              }
            />
            <Route
              path="/booking/:slug"
              element={
                <ProtectedRoute roles={["user"]}>
                  <BookingForm />
                </ProtectedRoute>
              }
            />
          </Routes>
        </InputDataContextProvider>
      </UserContextProvider>
    </>
  );
}

export default App;
