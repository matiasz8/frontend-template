import { z } from "zod";

export const donationRequestSchema = z.object({
  amount: z.number().int().min(100).max(1000000),
  currency: z.string().length(3).default("usd"),
  donorType: z.enum(["anonymous", "authenticated"]),
  userId: z.string().optional(),
  note: z.string().max(250).optional(),
});

export type DonationRequestInput = z.infer<typeof donationRequestSchema>;
