import { useParams } from "react-router-dom";
import axiosinstance from "../axios.js";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLoaderContext } from "../hook/loaderHook.js";

import toast from "react-hot-toast";
import { useErrorBoundary } from "react-error-boundary";
import { useDataContext } from "../hook/dataHook.js";

export default function UserDetail() {
  const { showBoundary } = useErrorBoundary();
  const { setLoading } = useLoaderContext();
  const params = useParams();
  const [user, setUser] = useState({});
  const navigate = useNavigate();
  const { data: contextData, setData: setContextData } = useDataContext();
  console.log(params.id);

  async function getUserDetail() {
    /*     try {
      setLoading(true);
      const response = await axiosinstance.get(`/users/${params.id}`);

      if (response.status !== 200) {
        throw new Error("User not found : error in userDetail component");
      }
      const data = response.data;
      // console.log(data);
      setUser(data);
      setLoading(false);
    } catch (err) {
      showBoundary(err);
    } */

    const user = contextData.find((item) => item.id === parseInt(params.id));
    if (user) {
      setUser(user);
    } else {
      throw new Error("User not found : error in userDetail component");
    }
  }

  useEffect(() => {
    getUserDetail();
  }, []);

  async function deleteUser(id) {
    /*     try {
      await axiosinstance.delete(`/users/${id}`);
      toast.success("User deleted successfully");
      navigate("/");
    } catch (err) {
      showBoundary(err);
    } */
    const filteredData = contextData.filter((item) => item.id !== id);
    setContextData(filteredData);
    toast.success("User deleted successfully");
    navigate("/");
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-sm bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="flex items-center px-6 py-3 bg-gray-900">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-6 text-white"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
            />
          </svg>

          <h1 className="mx-3 text-white font-semibold text-lg">{user.name}</h1>
        </div>
        <div className="py-4 px-6">
          <h1 className="text-2xl font-semibold text-gray-800">
            {user.companyname || user.company?.name}
          </h1>

          <div className="flex items-center mt-4 text-gray-700">
            <svg className="h-6 w-6 fill-current" viewBox="0 0 512 512">
              <path d="M239.208 343.937c-17.78 10.103-38.342 15.876-60.255 15.876-21.909 0-42.467-5.771-60.246-15.87C71.544 358.331 42.643 406 32 448h293.912c-10.639-42-39.537-89.683-86.704-104.063zM178.953 120.035c-58.479 0-105.886 47.394-105.886 105.858 0 58.464 47.407 105.857 105.886 105.857s105.886-47.394 105.886-105.857c0-58.464-47.408-105.858-105.886-105.858zm0 186.488c-33.671 0-62.445-22.513-73.997-50.523H252.95c-11.554 28.011-40.326 50.523-73.997 50.523z" />
              <g>
                <path d="M322.602 384H480c-10.638-42-39.537-81.691-86.703-96.072-17.781 10.104-38.343 15.873-60.256 15.873-14.823 0-29.024-2.654-42.168-7.49-7.445 12.47-16.927 25.592-27.974 34.906C289.245 341.354 309.146 364 322.602 384zM306.545 200h100.493c-11.554 28-40.327 50.293-73.997 50.293-8.875 0-17.404-1.692-25.375-4.51a128.411 128.411 0 0 1-6.52 25.118c10.066 3.174 20.779 4.862 31.895 4.862 58.479 0 105.886-47.41 105.886-105.872 0-58.465-47.407-105.866-105.886-105.866-37.49 0-70.427 19.703-89.243 49.09C275.607 131.383 298.961 163 306.545 200z" />
              </g>
            </svg>
            <h1 className="px-2 text-sm">MerakiTeam</h1>
          </div>
          <div className="flex items-center mt-4 text-gray-700">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
              />
            </svg>
            <h1 className="px-2 text-sm">{user.phone}</h1>
          </div>
          <div className="flex items-center mt-4 text-gray-700">
            <svg className="h-6 w-6 fill-current" viewBox="0 0 512 512">
              <path d="M437.332 80H74.668C51.199 80 32 99.198 32 122.667v266.666C32 412.802 51.199 432 74.668 432h362.664C460.801 432 480 412.802 480 389.333V122.667C480 99.198 460.801 80 437.332 80zM432 170.667L256 288 80 170.667V128l176 117.333L432 128v42.667z" />
            </svg>
            <h1 className="px-2 text-sm">{user.email}</h1>
          </div>
          <div className="flex items-center mt-4 text-gray-700">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>

            <h1 className="px-2 text-sm">{new Date().toLocaleString()}</h1>
          </div>
          <div className="flex items-center justify-between mt-4 text-gray-700">
            <button
              className="bg-red-500 text-white px-4 py-2 rounded-md cursor-pointer"
              onClick={() => deleteUser(user.id)}
            >
              Delete
            </button>
            <button
              className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer"
              onClick={() => navigate(`/users/edit/${params.id}`)}
            >
              Edit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

//====================
