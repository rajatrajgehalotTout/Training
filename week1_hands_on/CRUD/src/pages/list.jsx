import { useEffect, useState } from "react";
import axiosinstance from "../axios.js";
import { useNavigate } from "react-router-dom";
import { useLoaderContext } from "../hook/loaderHook.js";
import { useErrorBoundary } from "react-error-boundary";
import { useDataContext } from "../hook/dataHook.js";

export default function List() {
  const { showBoundary } = useErrorBoundary();
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [firstFive, setFirstFive] = useState([]);
  const [viewAll, setViewAll] = useState(false);
  const { setLoading } = useLoaderContext();
  const { data: contextData, setData: setContextData } = useDataContext();

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);

        if (contextData.length !== 0) {
          setData(contextData);
          setFirstFive(contextData.slice(0, 5));
          setLoading(false);
        } else {
          const response = await axiosinstance.get("/users");
          if (response.data) {
            setData(response.data);
            setFirstFive(response.data.slice(0, 5));
            setLoading(false);
            setContextData(response.data);
          }
        }
      } catch (err) {
        showBoundary(err);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="max-w-2xl mx-auto mt-10 relative">
      <button
        className="bg-emerald-700 dark:bg-dark-2 border-dark dark:border-dark-2 border rounded-md inline-flex items-center justify-center py-3 px-7 text-center text-base font-medium text-white hover:bg-body-color hover:border-body-color disabled:bg-gray-3 disabled:border-gray-3 disabled:text-dark-5 absolute top-0 -right-15 cursor-pointer"
        onClick={() => navigate("/create")}
      >
        <span className="mr-[10px]">
          <svg
            width={20}
            height={20}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="fill-current"
          >
            <g clipPath="url(#clip0_906_8052)">
              <path d="M13.1875 9.28125H10.6875V6.8125C10.6875 6.4375 10.375 6.125 9.96875 6.125C9.59375 6.125 9.28125 6.4375 9.28125 6.84375V9.3125H6.8125C6.4375 9.3125 6.125 9.625 6.125 10.0312C6.125 10.4062 6.4375 10.7187 6.84375 10.7187H9.3125V13.1875C9.3125 13.5625 9.625 13.875 10.0312 13.875C10.4062 13.875 10.7187 13.5625 10.7187 13.1562V10.6875H13.1875C13.5625 10.6875 13.875 10.375 13.875 9.96875C13.875 9.59375 13.5625 9.28125 13.1875 9.28125Z" />
              <path d="M10 0.5625C4.78125 0.5625 0.5625 4.78125 0.5625 10C0.5625 15.2188 4.8125 19.4688 10.0312 19.4688C15.25 19.4688 19.5 15.2188 19.5 10C19.4688 4.78125 15.2188 0.5625 10 0.5625ZM10 18.0625C5.5625 18.0625 1.96875 14.4375 1.96875 10C1.96875 5.5625 5.5625 1.96875 10 1.96875C14.4375 1.96875 18.0625 5.5625 18.0625 10C18.0625 14.4375 14.4375 18.0625 10 18.0625Z" />
            </g>
            <defs>
              <clipPath id="clip0_906_8052">
                <rect width={20} height={20} fill="white" />
              </clipPath>
            </defs>
          </svg>
        </span>
        Create
      </button>
      <div className="p-4 max-w-md bg-white rounded-lg border shadow-md sm:p-8 dark:bg-gray-800 dark:border-gray-700 mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold leading-none text-gray-900 dark:text-white">
            Users
          </h3>
          <button
            onClick={(e) => {
              setViewAll(!viewAll);
            }}
            href="#"
            className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-500"
          >
            {viewAll ? "View less" : "View all"}
          </button>
        </div>
        <div className="flow-root">
          <ul
            role="list"
            className="divide-y divide-gray-200 dark:divide-gray-700"
          >
            {!viewAll &&
              firstFive.map((item) => (
                <li
                  className="py-3 sm:py-4 cursor-pointer"
                  key={item.id}
                  onClick={() => {
                    navigate(`/users/${item.id}`);
                  }}
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate dark:text-white">
                        {item.name}
                      </p>
                      <p className="text-sm text-gray-500 truncate dark:text-gray-400">
                        {item.email}
                      </p>
                    </div>
                    <div className="inline-flex items-center text-base font-semibold text-gray-900 dark:text-white">
                      {item.createdAt?.split("T")[0]}
                    </div>
                  </div>
                </li>
              ))}
            {viewAll &&
              data.map((item) => (
                <li
                  className="py-3 sm:py-4 cursor-pointer"
                  key={item.id}
                  onClick={() => {
                    navigate(`/users/${item.id}`);
                  }}
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate dark:text-white">
                        {item.name}
                      </p>
                      <p className="text-sm text-gray-500 truncate dark:text-gray-400">
                        {item.email}
                      </p>
                    </div>
                    <div className="inline-flex items-center text-base font-semibold text-gray-900 dark:text-white">
                      {item.createdAt?.split("T")[0]}
                    </div>
                  </div>
                </li>
              ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

//=========================
