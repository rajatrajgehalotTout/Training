import { useForm } from "react-hook-form";
import axiosInstance from "../axios.js";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useUser } from "../hooks/userHook.js";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useUser();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  async function onSubmit(data) {
    try {
      console.log(data);
      const token = await axiosInstance.post("/users/login", data);
      if (token.status === 200) {
        toast.success("Login successful 🎉");
      }
      login(token.data.data.user);
      console.log(token);
      navigate("/");
    } catch (error) {
      toast.error("Login failed. Please check your credentials.");
    }
  }

  return (
    <div class="min-h-screen flex items-center justify-center bg-[rgb(160,241,189)]">
      <div class="w-full max-w-md p-8 rounded-2xl shadow-lg bg-[rgb(210,248,220)] border border-[rgb(46,79,33)]">
        <h2 class="text-2xl font-bold text-center mb-6 text-[rgb(46,79,33)]">
          Welcome Back
        </h2>

        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <input
            type="email"
            placeholder="Email"
            {...register("email", { required: true })}
            className="w-full px-4 py-2 rounded-lg border border-[rgb(46,79,33)] bg-[rgb(210,248,220)] text-[rgb(46,79,33)] placeholder-[rgb(46,79,33)] focus:outline-none focus:ring-2 focus:ring-[rgb(46,79,33)]"
          />

          <input
            type="password"
            placeholder="Password"
            {...register("password", { required: true })}
            className="w-full px-4 py-2 rounded-lg border border-[rgb(46,79,33)] bg-[rgb(210,248,220)] text-[rgb(46,79,33)] placeholder-[rgb(46,79,33)] focus:outline-none focus:ring-2 focus:ring-[rgb(46,79,33)]"
          />

          <div className="flex justify-between text-sm text-[rgb(46,79,33)]">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-[rgb(46,79,33)]" />
              Remember me
            </label>
            <a href="#" className="underline hover:opacity-80">
              Forgot?
            </a>
          </div>

          <button
            type="submit"
            className="w-full py-2 rounded-lg font-semibold bg-[rgb(46,79,33)] text-white hover:opacity-90 transition"
          >
            Login
          </button>
        </form>

        <p className="text-center text-sm mt-6 text-[rgb(46,79,33)]">
          Don’t have an account?
          <Link to="/signup" className="font-semibold underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
