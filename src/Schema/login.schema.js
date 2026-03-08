import * as zod from "zod";

export const loginSchema = zod.object({
  emailOrUsername: zod
  .string()
  .nonempty("Email or Username is required")
  .refine(value => {
    const emailRegex = /[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/;
    const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/; 
    return emailRegex.test(value) || usernameRegex.test(value);
  }, "Enter a valid email or username"),
  password: zod
    .string()
    .nonempty("Password is required")
    .regex(/[A-Z]/, "Must contain one uppercase letter")
    .regex(/[a-z]/, "Must contain one lowercase letter")
    .regex(/[0-9]/, "Must contain one number")
    .regex(/[#?!@$%^&*-]/, "Must contain one special character")
    .min(8, "Password must be at least 8 characters"),
});
