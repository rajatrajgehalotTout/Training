import { useForm } from "react-hook-form";
import axiosInstance from "../axios.js";
import { useInputData } from "../hooks/inputDataHook.js";

export default function HeroSection() {
  const { register, handleSubmit } = useForm();
  const { setInputData } = useInputData();

  async function onSubmit(data) {
    console.log(data);
    setInputData(data);
    const response = await axiosInstance.get(
      `/hotels/search?destination=${data.destination}`
    );
    console.log(response.data);
  }

  return (
    <div className="flex-1 min-h-[calc(100vh-64px)] bg-[rgb(160,241,189)] flex justify-center items-center text-[rgb(46,79,33)] ">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex gap-x-4 rounded-full bg-[rgb(210,248,220)] p-4">
          <input
            type="text"
            placeholder="destination"
            {...register("destination")}
            className="h-10 px-4 rounded-full border border-[rgb(46,79,33)] bg-white text-[rgb(46,79,33)] placeholder-gray-500 focus:outline-none"
          />
          <div className="h-10 px-4 rounded-full border border-[rgb(46,79,33)] bg-white text-[rgb(46,79,33)] placeholder-gray-500 focus:outline-none">
            <input
              type="date"
              {...register("fromDate")}
              className="flex-1 px-3  focus:outline-none py-2"
            />

            <span className="text-[rgb(46,79,33)] px-1">→</span>

            <input
              type="date"
              {...register("toDate")}
              className="flex-1 px-3 text-[rgb(46,79,33)] focus:outline-none py-2"
            />
          </div>
          <input
            type="number"
            placeholder="number of guests"
            {...register("guests", { min: 1, max: 20 })}
            className="h-10 px-4 rounded-full border border-[rgb(46,79,33)] bg-white text-[rgb(46,79,33)] placeholder-gray-500 focus:outline-none"
          />
          <button className="px-4 py-1 rounded-full bg-[rgb(46,79,33)] text-white cursor-pointer">
            Search
          </button>
        </div>
      </form>
    </div>
  );
}
