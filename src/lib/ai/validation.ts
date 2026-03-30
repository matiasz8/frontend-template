import { z } from "zod";

export const aiGenerateRequestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["system", "user", "assistant"]),
        content: z.string().min(1).max(6000),
      }),
    )
    .min(1)
    .max(20),
});

export type AIGenerateRequestInput = z.infer<typeof aiGenerateRequestSchema>;