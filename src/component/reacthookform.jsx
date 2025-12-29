import { useForm } from "react-hook-form";
import "../App.css";

export default function ReactHookForm() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  async function onSubmit(data) {
    //simulate API call
    await new Promise((resolve) => setTimeout(resolve, 3000));
    console.log(data);
  }

  return (
    <div>
      <h1>React Hook Form</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Firstname</label>
          <input
            className={errors.firstname ? "input-err" : ""}
            type="text"
            {...register("firstname", {
              required: { value: true, message: "Firstname is required" },
              minLength: {
                value: 3,
                message: "Firstname must be at least 3 characters",
              },
              maxLength: {
                value: 10,
                message: "Firstname must be at most 10 characters",
              },
            })}
          />
          {errors.firstname && (
            <p className="input-err">{errors.firstname.message}</p>
          )}
        </div>
        <div>
          <label>Middlename</label>
          <input type="text" {...register("middlename")} />
        </div>
        <div>
          <label>lastname</label>
          <input
            className={errors.lastname ? "input-err" : ""}
            type="text"
            {...register("lastname", {
              pattern: {
                value: /^[A-Z]/,
                message: "last name first letter must be uppercase",
              },
            })}
          />
          {errors.lastname && (
            <p className="input-err">{errors.lastname.message}</p>
          )}
        </div>
        <input
          type="submit"
          disabled={isSubmitting}
          value={isSubmitting ? "Submitting..." : "Submit"}
        />
      </form>
    </div>
  );
}
