import { useState } from "react";
import { Link } from "react-router-dom";
import { useUser } from "../hooks/userHook.js";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useUser();
  console.log(user?.email);
  console.log(user);
  return (
    <nav className="w-full bg-[rgb(160,241,189)]">
      <div className="flex items-center justify-between px-6 py-5 md:justify-evenly">
        {/* Logo */}
        <div className="text-[rgb(46,79,33)] text-base font-semibold">
          <span className="text-[rgb(46,79,33)] font-bold text-xl bg-[rgb(210,248,220)] px-2 rounded-full">
            H
          </span>{" "}
          HotelBook
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-x-6 text-[rgb(46,79,33)]">
          <a className="cursor-pointer hover:underline">Home</a>
          <a className="cursor-pointer hover:underline">Hotels</a>
          <a className="cursor-pointer hover:underline">Experience</a>
          <a className="cursor-pointer hover:underline">About</a>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex gap-x-5 items-center">
          <p>🔍</p>
          {/*  <Link
            to={"/login"}
            className="px-4 py-1 rounded-full bg-[rgb(46,79,33)] text-white cursor-pointer"
          >
            Login
          </Link> */}
          {user?.email ? (
            <button
              onClick={logout}
              className="px-4 py-1 rounded-full bg-[rgb(46,79,33)] text-white cursor-pointer"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="px-4 py-1 rounded-full bg-[rgb(46,79,33)] text-white cursor-pointer"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-2xl" onClick={() => setOpen(!open)}>
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden flex flex-col items-center gap-4 pb-5 text-[rgb(46,79,33)]">
          <a className="cursor-pointer">Home</a>
          <a className="cursor-pointer">Hotels</a>
          <a className="cursor-pointer">Experience</a>
          <a className="cursor-pointer">About</a>

          <div className="flex gap-4 items-center">
            <p>🔍</p>
            <button className="px-4 py-1 rounded-3xl bg-[rgb(46,79,33)] text-white">
              {user?.email ? logout : "Login"}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
