import Navbar from "./components/NavBar";
import { useForm } from "react-hook-form";
import HeroSection from "./components/HeroSection";
import Signup from "./components/SignupPage";
import Home from "./pages/Home";
import Login from "./components/LoginPage";
import { Routes, Route } from "react-router-dom";
import Details from "./pages/Details.jsx";
import { Toaster } from "react-hot-toast";
function App() {
  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/hotels/details/:slug" element={<Details />} />
        <Route path="/appartments/details/:slug" element={<Details />} />
        <Route path="/villas/details/:slug" element={<Details />} />
      </Routes>
    </>
  );
}

export default App;
