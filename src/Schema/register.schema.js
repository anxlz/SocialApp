import * as zod from "zod";


export const registerSchema = zod
  .object({
    name: zod
      .string()
      .nonempty("Name is required")
      .min(3, "Name must be between 3 and 15 characters")
      .max(15, "Name must be between 3 and 15 characters"),
    username: zod
      .string().optional(),
    email: zod
      .string()
      .nonempty("Email is required")
      .regex(
        /[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/,
        "Please enter a valid email address",
      ),
    password: zod
      .string()
      .nonempty("Password is required")
      .regex(/[A-Z]/, "Must contain one uppercase letter")
      .regex(/[a-z]/, "Must contain one lowercase letter")
      .regex(/[0-9]/, "Must contain one number")
      .regex(/[#?!@$%^&*-]/, "Must contain one special character")
      .min(8, "Password must be at least 8 characters"),
    rePassword: zod.string().nonempty("Please confirm your password"),
    dateOfBirth: zod.coerce
      .date("Date of birth is required")
      .refine(function (value) {
        return new Date().getFullYear() - value.getFullYear() >= 16
          ? true
          : false;
      }, "You must be at least 16 years old")
      .transform(function (date) {
        return `${date.getMonth() + 1}-${date.getDate()}-${date.getFullYear()}`;
      }),
    gender: zod.enum(["male", "female"], "Please select your gender"),
  })
  .refine(
    function (data) {
      return data.password === data.rePassword ? true : false;
    },
    {
      message: "Passwords do not match",
      path: ["rePassword"],
    },
  );