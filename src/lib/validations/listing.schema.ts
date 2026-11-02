import { z } from "zod";

export const listingSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters").max(100),
  rent: z.number().positive("Rent must be greater than 0"),
  deposit: z.number().nonnegative("Deposit cannot be negative"),
  location: z.string().min(3, "Location is required"),
  society: z.string().min(2, "Society name is required"),
  citySlug: z.string().default("bengaluru"),
  techParkSlug: z.string().min(2, "Tech park is required"),
  roomType: z.enum(["private", "shared", "entire-flat"]).default("private"),
  amenities: z.array(z.string()).default([]),
  preferences: z.array(z.string()).default([]),
  description: z.string().min(10, "Description must be at least 10 characters"),
  commute: z.string().optional(),
});

export type ListingInput = z.infer<typeof listingSchema>;

