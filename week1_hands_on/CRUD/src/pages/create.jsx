import { useForm } from "react-hook-form";
import axiosinstance from "../axios";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useLoaderContext } from "../hook/loaderHook.js";
import { useErrorBoundary } from "react-error-boundary";
import toast from "react-hot-toast";
import { useDataContext } from "../hook/dataHook.js";

export default function Create({ btnText, method }) {
  const { showBoundary } = useErrorBoundary();
  const { id } = useParams();
  const navigate = useNavigate();
  const { setLoading } = useLoaderContext();
  const { data: contextData, setData: setContextData } = useDataContext();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  function onSubmit(data) {
    try {
      setLoading(true);

      if (method === "post") {
        const newId = Date.now();
        const newUser = { ...data, id: newId };
        setContextData([...contextData, newUser]);
        toast.success("User created successfully");
      } else if (method === "put") {
        const updatedData = contextData.map((item) =>
          item.id === parseInt(id) ? { ...item, ...data } : item
        );
        setContextData(updatedData);
        toast.success("User updated successfully");
      }

      navigate("/");
      setLoading(false);
    } catch (err) {
      setLoading(false);
      showBoundary(err);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="mx-auto w-full sm:w-4/5 md:w-2/3 lg:w-1/2 xl:w-1/3 max-w-[550px] rounded-md bg-[#1f1f2e] px-6 sm:px-8 py-8 sm:py-12 shadow-2xl shadow-[#736de4]">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Full Name */}
          <div>
            <label className="mb-2 block text-base font-medium text-white">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Full Name"
              {...register("name", { required: "Name is required" })}
              className={`w-full rounded-md border bg-white py-3 px-6 text-base outline-none
                ${errors.name ? "border-red-500" : "border-gray-300"}
                focus:border-[#6A64F1] focus:shadow-md`}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-base font-medium text-white">
              Email Address
            </label>
            <input
              type="text"
              placeholder="example@domain.com"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email format",
                },
              })}
              className={`w-full rounded-md border bg-white py-3 px-6 text-base outline-none
                ${errors.email ? "border-red-500" : "border-gray-300"}
                focus:border-[#6A64F1] focus:shadow-md`}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Company */}
          <div>
            <label className="mb-2 block text-base font-medium text-white after:content-['*'] after:ml-1">
              Company Name
            </label>
            <input
              type="text"
              placeholder="Enter company name"
              {...register("companyname", {
                required: "Company name is required",
              })}
              className={`w-full rounded-md border bg-white py-3 px-6 text-base outline-none
                ${errors.companyname ? "border-red-500" : "border-gray-300"}
                focus:border-[#6A64F1] focus:shadow-md`}
            />
            {errors.companyname && (
              <p className="mt-1 text-xs text-red-500">
                {errors.companyname.message}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="mb-2 block text-base font-medium text-white">
              Phone Number
            </label>
            <input
              type="text"
              placeholder="Enter phone number"
              {...register("phone", {
                required: "Phone number is required",
                minLength: {
                  value: 10,
                  message: "Phone number must be at least 10 digits",
                },
                pattern: {
                  value: /^\d+$/,
                  message: "Digits only allowed",
                },
              })}
              className={`w-full rounded-md border bg-white py-3 px-6 text-base outline-none
                ${errors.phone ? "border-red-500" : "border-gray-300"}
                focus:border-[#6A64F1] focus:shadow-md`}
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-500">
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <input
            type="submit"
            value={btnText}
            disabled={isSubmitting}
            className="mt-4 w-full rounded-md bg-[#6A64F1] py-3 text-base font-semibold text-white
              hover:opacity-90 disabled:opacity-50 cursor-pointer"
          />
        </form>
      </div>
    </div>
  );
}

//----------------------
