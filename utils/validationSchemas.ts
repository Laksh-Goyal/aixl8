import * as z from "zod";

export const phoneSchema = z
  .string({ message: "Required field" })
  .max(20, { message: "Phone number must not exceed 20 characters" })
  .regex(/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/, {
    message: "Enter a valid phone number",
  });

export const emailSchema = z
  .string({ message: "Required field" })
  .email({ message: "Enter a valid email address" })
  .max(50, { message: "Email must not exceed 50 characters" });

export const loginSchema = z
  .string({ message: "Required field" })
  .min(2, { message: "Minimum length is 2 characters" })
  .max(50, { message: "Maximum length is 50 characters" });

export const passwordSchema = z
  .string({ message: "Required field" })
  .min(6, { message: "Minimum length is 6 characters" })
  .max(50, { message: "Maximum length is 50 characters" })
  .regex(/[A-Za-z]/, { message: "Password must contain at least one letter" })
  .regex(/[0-9]/, { message: "Password must contain at least one digit" });

export const pinSchema = z
  .array(z.coerce.string())
  .length(6, { message: "Invalid code" });
