import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schema } from "../schema.js";

function ReactHookFormWithZod() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
  });

  async function onSubmit(data) {
    //simulate API call
    await new Promise((resolve) => setTimeout(resolve, 3000));
    console.log(data);
    alert("Form submitted successfully");
  }

  return (
    <div>
      <h1>React Hook Form with Zod</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>name</label>
          <input type="text" {...register("name")} />
          {errors.name && <p className="input-err">{errors.name.message}</p>}
        </div>
        <div>
          <label>email</label>
          <input type="text" {...register("email")} />
          {errors.email && <p className="input-err">{errors.email.message}</p>}
        </div>
        <div>
          <label>age</label>
          <input type="number" {...register("age")} />
          {errors.age && <p className="input-err">{errors.age.message}</p>}
        </div>
        <div>
          <select name="gender" {...register("gender")}>
            <option value="male">male</option>
            <option value="female">female</option>
          </select>
        </div>
        <div>{errors.gender && <p>{errors.gender.message}</p>}</div>
        <div>
          <input type="radio" {...register("you")} value="employee" />
          <label>employee</label>
          <input type="radio" {...register("you")} value="student" />
          <label>student</label>
          {errors.you && <p className="input-err">{errors.you.message}</p>}
        </div>
        <div>
          <input type="checkbox" {...register("check")} />
          <label>check</label>
          {errors.check && <p className="input-err">{errors.check.message}</p>}
        </div>

        <input
          type="submit"
          disabled={isSubmitting}
          value={isSubmitting ? "submitting.." : "submit"}
        />
      </form>
    </div>
  );
}

export default ReactHookFormWithZod;
