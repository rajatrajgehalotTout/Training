import { useForm } from "react-hook-form";
import axiosInstance from "../axios.js";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const inputStyle =
    "w-full px-4 py-2 rounded-lg border border-[rgb(46,79,33)] bg-[rgb(210,248,220)] text-[rgb(46,79,33)] placeholder-[rgb(46,79,33)] focus:outline-none focus:ring-2 focus:ring-[rgb(46,79,33)]";

  const onSubmit = async (data) => {
    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      if (key === "avatar") {
        formData.append("avatar", value[0]);
      } else {
        formData.append(key, value);
      }
    });
    console.log(data);
    console.log(formData);
    try {
      await axiosInstance.post("/users/signup", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Signup successful 🎉");
      navigate("/login");
    } catch (error) {
      toast.error("Signup failed. Please check your credentials.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[rgb(160,241,189)]">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md p-8 rounded-2xl shadow-lg bg-[rgb(210,248,220)] border border-[rgb(46,79,33)]"
      >
        <h2 className="text-2xl font-bold text-center mb-6 text-[rgb(46,79,33)]">
          Create Account
        </h2>

        {/* First Name */}
        <input
          placeholder="First Name"
          {...register("firstName", { required: true })}
          className={inputStyle}
        />
        {errors.firstName && (
          <p className="text-sm text-red-600 mt-1">First name required</p>
        )}

        {/* Last Name */}
        <input
          placeholder="Last Name"
          {...register("lastName", { required: true })}
          className={`${inputStyle} mt-4`}
        />

        {/* Email */}
        <input
          placeholder="Email"
          type="email"
          {...register("email", { required: true })}
          className={`${inputStyle} mt-4`}
        />

        {/* Password */}
        <input
          placeholder="Password"
          type="password"
          {...register("passwordHash", { required: true, minLength: 6 })}
          className={`${inputStyle} mt-4`}
        />

        {/* Phone */}
        <input
          placeholder="Phone"
          {...register("phone")}
          className={`${inputStyle} mt-4`}
        />

        {/* Role */}
        <select
          {...register("role", { required: true })}
          className={`${inputStyle} mt-4`}
        >
          <option value="">Select role</option>
          <option value="user">User</option>
          <option value="hotel_owner">Hotel Owner</option>
          <option value="admin">Admin</option>
        </select>

        {/* Avatar URL */}
        <input
          type="file"
          accept="image/*"
          placeholder="Avatar URL"
          {...register("avatar")}
          className={`${inputStyle} mt-4`}
        />
        {/* Submit */}
        <button
          type="submit"
          className="w-full mt-6 py-2 rounded-lg font-semibold bg-[rgb(46,79,33)] text-white hover:opacity-90 transition"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
}
