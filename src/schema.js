import { check, z } from "zod";

export const schema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .regex(/^[a-zA-Z\s]+$/, "Name must contain only letters and spaces"),
  email: z.string().email("Invalid email address"),
  age: z.coerce.number().int().min(18, "Age must be a positive number"),
  gender: z.string(),
  you: z.string(),
  check: z.boolean().default(false),
});
