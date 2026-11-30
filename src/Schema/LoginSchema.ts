import { z } from "zod";

export const loginSchema = z
  .object({
    email: z.string().email("Please enter a valid email"),
    password: z
      .string()
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number, and one special character"
      )
  })

export type LoginFormData = z.infer<typeof loginSchema>;