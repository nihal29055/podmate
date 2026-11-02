import { z } from "zod";

export const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  role: z.string().min(2, "Job or student title is required"),
  company: z.string().optional(),
  college: z.string().optional(),
  gender: z.enum(["male", "female", "non-binary", "other"]),
  diet: z.enum(["veg", "non-veg", "vegan", "any"]).default("any"),
  smoking: z.enum(["non-smoker", "balcony-only", "smoker"]).default("non-smoker"),
  sleepHabit: z.enum(["early-bird", "night-owl", "flexible"]).default("flexible"),
  targetTechPark: z.string().default("itpl-whitefield"),
  targetBudget: z.number().positive(),
  bio: z.string().max(500).default(""),
});

export type ProfileInput = z.infer<typeof profileSchema>;

