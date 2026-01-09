import { useNavigate } from "react-router-dom";
import { useUserAuth } from "../hooks/userAuth.js";
import { debouncedSearch } from "../hooks/debouncedSearch.js";
import { useEffect, useState } from "react";
import axiosInstance from "../axios.js";
import { Link } from "react-router-dom";
import { UseLoaderContext } from "../hooks/loaderHook.js";

export default function Home3() {
  const [first30, setFirst30] = useState([]);
  const { contextData, setContextData } = useUserAuth();
  const { setLoading } = UseLoaderContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedHandleSearch = debouncedSearch(handleSearch, 1000);
  const navigate = useNavigate();

  async function handleSearch(e) {
    const value = e.target.value;
    setSearchQuery(value);

    if (value === "") {
      const apiCallResponse = await callApi("random");
      setFirst30(apiCallResponse.data.docs.map((el) => el.cover_edition_key));
      return;
    }
    const query = value.toLowerCase();
    const apiCallResponse = await callApi(query);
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
      setFirst30(response.data.docs.map((el) => el.cover_edition_key));
      setLoading(false);
    }
    fetchBookCover();
  }, []);

  return (
    <div>
      {/* Simple Navbar */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="text-2xl font-bold text-blue-600">
                BooksApp
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              <Link
                to="/"
                className="text-gray-700 hover:text-blue-600 font-medium"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="text-gray-700 hover:text-blue-600 font-medium"
              >
                About
              </Link>
              <Link
                to="/mybooks"
                className="text-gray-700 hover:text-blue-600 font-medium"
              >
                My Books
              </Link>

              {/* Search Bar */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search books..."
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    debouncedHandleSearch(e);
                  }}
                />
                <button className="absolute right-2 top-2 text-gray-500">
                  🔍
                </button>
              </div>

              {/* Auth Buttons */}
              <div>
                {contextData.flag ? (
                  <button
                    onClick={() =>
                      setContextData({ ...contextData, flag: false })
                    }
                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                  >
                    Logout
                  </button>
                ) : (
                  <button
                    onClick={() => navigate("/login")}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                  >
                    Login
                  </button>
                )}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-700 hover:text-blue-600"
              >
                ☰
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4">
              <div className="space-y-3">
                <Link
                  to="/"
                  className="block text-gray-700 hover:text-blue-600 py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </Link>
                <Link
                  to="/mybooks"
                  className="block text-gray-700 hover:text-blue-600 py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  My Books
                </Link>

                <div className="pt-2">
                  <input
                    type="text"
                    placeholder="Search books..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      debouncedHandleSearch(e);
                    }}
                  />
                </div>

                <div className="pt-2">
                  {contextData.flag ? (
                    <button
                      onClick={() => {
                        setContextData({ ...contextData, flag: false });
                        setMobileMenuOpen(false);
                      }}
                      className="w-full px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                    >
                      Logout
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        navigate("/login");
                        setMobileMenuOpen(false);
                      }}
                      className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                    >
                      Login
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Discover Books
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {first30.map((el) => (
            <div
              key={el}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden"
            >
              <div className="h-48 bg-gray-100">
                <img
                  className="w-full h-full object-cover"
                  src={`https://covers.openlibrary.org/b/olid/${el}-M.jpg`}
                  alt="Book cover"
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/300x400/4f46e5/ffffff?text=No+Cover";
                  }}
                />
              </div>
              <div className="p-4">
                <div className="text-center">
                  <Link
                    to={`/book/${el}`}
                    className="inline-block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                  >
                    View Book
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {first30.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600">
              No books found. Try searching for something else.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
