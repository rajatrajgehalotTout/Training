import Navbar from "../components/NavBar";
import { useForm } from "react-hook-form";
import HeroSection from "../components/HeroSection";
import Signup from "../components/SignupPage";
import Hotels from "../components/Hotels.jsx";
import Apartments from "../components/Apartments.jsx";
import Villas from "../components/Villas.jsx";
import Footer from "../components/Footer.jsx";
import { useInputData } from "../hooks/inputDataHook.js";
import SearchedData from "../components/SearchedData.jsx";
function Home() {
  const { inputData } = useInputData();

  return (
    <>
      {inputData.destination ? (
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <HeroSection />
          <SearchedData />
        </div>
      ) : (
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <HeroSection />
          <Hotels />
          <Apartments />
          <Villas />
          <Footer />
        </div>
      )}
    </>
  );
}

export default Home;
