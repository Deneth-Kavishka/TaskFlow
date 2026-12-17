import { z } from "zod";

export const ApiErrorResponseSchema = z.object({
  statusCode: z.number().int(),
  code: z.string(),
  message: z.string(),
  details: z.unknown().optional(),
  timestamp: z.iso.datetime({ offset: true }),
  path: z.string(),
});

export type ApiErrorResponse = z.infer<typeof ApiErrorResponseSchema>;