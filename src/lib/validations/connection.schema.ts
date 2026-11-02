import { z } from "zod";

export const connectionRequestSchema = z.object({
  listingId: z.string().min(1, "Listing ID is required"),
  message: z.string().min(5, "Please write a brief note to your prospective flatmate"),
  whatsappNumber: z.string().optional(),
});

export const connectionResponseSchema = z.object({
  requestId: z.string().min(1, "Request ID is required"),
  action: z.enum(["accepted", "declined"]),
});

export type ConnectionRequestInput = z.infer<typeof connectionRequestSchema>;
export type ConnectionResponseInput = z.infer<typeof connectionResponseSchema>;

