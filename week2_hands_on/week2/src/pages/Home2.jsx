import { useNavigate } from "react-router-dom";
import { useUserAuth } from "../hooks/userAuth.js";
import { set } from "react-hook-form";
import { debouncedSearch } from "../hooks/debouncedSearch.js";
import { books } from "../lib/booksDB.js";
import { useEffect, useState } from "react";
import axiosInstance from "../axios.js";
import { Link } from "react-router-dom";
import { UseLoaderContext } from "../hooks/loaderHook.js";
export default function Home2() {
  const [first30, setFirst30] = useState([]);
  const { contextData, setContextData } = useUserAuth();
  const { setLoading } = UseLoaderContext();
  const debouncedHandleSearch = debouncedSearch(handleSearch, 1000);
  const navigate = useNavigate();
  async function handleSearch(e) {
    if (e.target.value === "") {
      const apiCallResponse = await callApi("random");
      setFirst30(apiCallResponse.data.docs.map((el) => el.cover_edition_key));
      return;
    }
    const query = e.target.value.toLowerCase();
    const apiCallResponse = await callApi(query);
    console.log(apiCallResponse.data.docs);
    setFirst30(apiCallResponse.data.docs.map((el) => el.cover_edition_key));
  }

  async function callApi(query) {
    setLoading(true);
    const response = await axiosInstance.get(
      `/search.json?q=${query}&field=*&limit=30`
    );
    setLoading(false);
    return response;
  }
  useEffect(() => {
    async function fetchBookCover() {
      setLoading(true);
      const response = await axiosInstance.get(
        "/search.json?q=random&field=*&limit=30"
      );
      console.log(response.data.docs.map((el) => el.cover_edition_key));
      setFirst30(response.data.docs.map((el) => el.cover_edition_key));
      setLoading(false);
    }
    fetchBookCover();
  }, []);
  return (
    <div>
      {/*  navBar */}
      <div className="top-0 py-1 lg:py-2 w-full bg-transparent lg:relative z-50 dark:bg-gray-900">
        <nav className="z-10 sticky top-0 left-0 right-0 max-w-4xl xl:max-w-5xl mx-auto px-5 py-2.5 lg:border-none lg:py-4">
          <div className="flex items-center justify-between">
            <button>
              <div className="flex items-center space-x-2">
                <h2 className="text-black dark:text-white font-bold text-2xl">
                  Books
                </h2>
              </div>
            </button>
            <div className="hidden lg:block">
              <ul className="flex space-x-10 text-base font-bold text-black/60 dark:text-white">
                <li className="hover:underline hover:underline-offset-4 hover:w-fit transition-all duration-100 ease-linear">
                  <a href="#">Home</a>
                </li>
                <li className="hover:underline hover:underline-offset-4 hover:w-fit transition-all duration-100 ease-linear">
                  <Link to="/mybooks">My Books</Link>
                </li>
                <li className="hover:underline hover:underline-offset-4 hover:w-fit transition-all duration-100 ease-linear">
                  <Link to="/about">About</Link>
                </li>

                <li className="hover:underline hover:underline-offset-4 hover:w-fit transition-all duration-100 ease-linear">
                  <input
                    type="text"
                    className="border border-gray-300 rounded-md px-2 py-1"
                    onChange={(e) => debouncedHandleSearch(e)}
                  />
                  <button className="px-2 py-1 bg-blue-500 text-white rounded-md cursor-pointer">
                    Search
                  </button>
                </li>
              </ul>
            </div>
            <div className="hidden lg:flex lg:items-center gap-x-2">
              <button className="flex items-center  justify-center px-6 py-2 font-medium text-blue-500 bg-white border border-blue-500 rounded-lg focus:outline-none cursor-pointer">
                Sign up
              </button>
              <button
                className="flex items-center justify-center rounded-md bg-[#4A3BFF] text-white px-6 py-2.5 font-semibold hover:shadow-lg hover:drop-shadow transition duration-200 cursor-pointer"
                onClick={() => {
                  if (contextData.flag) {
                    setContextData({ ...contextData, flag: false });
                  } else {
                    navigate("/login");
                  }
                }}
              >
                {contextData.flag ? "Logout" : "Login"}
              </button>
            </div>
            <div className="flex items-center justify-center lg:hidden">
              <button className="focus:outline-none text-slate-200 dark:text-white">
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  stroke-width="0"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                  className="text-2xl text-slate-800 dark:text-white focus:outline-none active:scale-110 active:text-red-500"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill-rule="evenodd"
                    d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM9 15a1 1 0 011-1h6a1 1 0 110 2h-6a1 1 0 01-1-1z"
                    clip-rule="evenodd"
                  ></path>
                </svg>
              </button>
            </div>
          </div>
        </nav>
      </div>

      <section className="flex justify-center px-4 md:mt-10 md:w-2/3 mx-auto">
        <div className="max-w-7xl mx-auto w-full">
          {/* Cards Container */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 place-items-center">
            {first30.map((el) => (
              <div
                key={el}
                className="group relative overflow-hidden rounded-2xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 w-full max-w-xs"
              >
                <img
                  className="h-48 w-full bg-gradient-to-br from-[#1b2838] to-[#2a475e] flex items-center justify-center p-6"
                  src={`https://covers.openlibrary.org/b/olid/${el}-M.jpg`}
                  alt="Book cover"
                />
                <div className="bg-white p-5 text-center">
                  <div className="mt-4 text-xs text-gray-500">
                    <span className="inline-block bg-gray-100 px-3 py-1 rounded-full">
                      <Link
                        to={`/book/${el}`}
                        className="inline-flex items-center rounded-md bg-gray-800 px-3 py-2 text-sm font-medium leading-4 text-white shadow-sm hover:bg-gray-900"
                      >
                        Preview
                      </Link>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
