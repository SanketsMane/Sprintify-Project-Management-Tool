import { z } from "zod";

export const updateProfileSchema = z.object({
  name: z.string().min(1, "Name is required").trim(),
  mobile: z
    .string()
    .regex(/^[+]?[1-9]\d{1,14}$/, "Invalid mobile number format")
    .optional()
    .or(z.literal("")),
});

export const registrationWithRoleSchema = z.object({
  name: z.string().min(1, "Name is required").trim(),
  email: z.string().email("Invalid email format").trim().toLowerCase(),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.string().min(1, "Role is required").trim(),
});

export const verifyEmailOTPSchema = z.object({
  email: z.string().email("Invalid email format").trim().toLowerCase(),
  otp: z.string().length(6, "OTP must be 6 digits"),
});

export const resendOTPSchema = z.object({
  email: z.string().email("Invalid email format").trim().toLowerCase(),
});

export const removeMemberSchema = z.object({
  memberId: z.string().min(1, "Member ID is required"),
  workspaceId: z.string().min(1, "Workspace ID is required"),
});