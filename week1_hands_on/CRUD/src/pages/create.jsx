import { useForm } from "react-hook-form";
import axiosinstance from "../axios";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useLoaderContext } from "../hook/loaderHook.js";
import { useErrorBoundary } from "react-error-boundary";
import toast from "react-hot-toast";

export default function Create({ btnText, method }) {
  const { showBoundary } = useErrorBoundary();
  const { id } = useParams();
  const navigate = useNavigate();
  const { setLoading } = useLoaderContext();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  function onSubmit(data) {
    try {
      setLoading(true);
      console.log(data);
      if (method === "post") {
        axiosinstance.post("/users", data).then((res) => {
          console.log(res.data);
          toast.success("User created successfully");
          navigate("/");
        });
      } else if (method === "put") {
        axiosinstance.put(`/users/${id}`, data).then((res) => {
          console.log(res.data);
          toast.success("User updated successfully");
          navigate("/");
        });
      }
      setLoading(false);
    } catch (err) {
      setLoading(false);
      showBoundary(err);
    }
  }

  return (
    <div className="flex items-center justify-center p-12">
      <div className="mx-auto w-1/3 max-w-[550px] border-transparent rounded-md px-8 py-12 shadow-2xl shadow-[#736de4]">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-5">
            <label
              htmlFor="name"
              //className="mb-3 block text-base font-medium text-[#07074D]"
              className="mb-3 block text-base font-medium text-white"
            >
              Full Name
            </label>
            <input
              type="text"
              name="name"
              id="name"
              placeholder="Full Name"
              {...register("name", { required: true })}
              className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md"
            />
          </div>
          <div className="mb-5 relative">
            <label
              htmlFor="email"
              //className="mb-3 block text-base font-medium text-[#07074D]"
              className="mb-3 block text-base font-medium text-white"
            >
              Email Address
            </label>
            <input
              type="text"
              name="email"
              id="email"
              placeholder="example@domain.com"
              {...register("email", {
                required: true,
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email format",
                },
              })}
              className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md"
            />
            {errors.email && (
              <p className="absolute left-3 bottom-1 text-xs text-red-500 flex gap-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
                  />
                </svg>
                {errors.email.message}
              </p>
            )}
          </div>
          <div className="mb-5">
            <label
              htmlFor="job"
              //className="mb-3 block text-base font-medium text-[#07074D]"
              className="mb-3 block text-base font-medium text-white"
            >
              Job Title
            </label>
            <input
              type="text"
              name="subject"
              id="job"
              placeholder="Enter your job title"
              {...register("job", { required: true })}
              className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md"
            />
          </div>
          <div className="mb-5 relative">
            <label
              htmlFor="phone"
              //className="mb-3 block text-base font-medium text-[#07074D]"
              className="mb-3 block text-base font-medium text-white"
            >
              Phone Number
            </label>
            <input
              type="text"
              name="phone"
              id="phone"
              placeholder="Enter your phone number"
              {...register("phone", {
                required: true,
                minLength: {
                  value: 10,
                  message: "Phone number must be at least 10 characters",
                },
                pattern: {
                  value: /^\d+$/,
                  message: "Phone number must contain digits only",
                },
              })}
              className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md"
            />
            {errors.phone && (
              <p className="absolute left-3 bottom-1 text-xs text-red-500 flex gap-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
                  />
                </svg>
                {errors.phone.message}
              </p>
            )}
          </div>

          <div>
            <input
              type="submit"
              className="hover:shadow-form rounded-md bg-[#6A64F1] py-3 px-8 text-base font-semibold text-white outline-none cursor-pointer"
              disabled={isSubmitting}
              value={btnText}
            />
          </div>
        </form>
      </div>
    </div>
  );
}

//----------------------
