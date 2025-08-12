import { z } from "zod";

// Type definitions
export interface Notice {
  listed_at: string;
  first_listed_at: string;
  id: number;
  title: string;
  category: string;
  need_new_badge: boolean;
  need_update_badge: boolean;
}

export interface UpbitListResponse {
  success: boolean;
  data: {
    total_pages: number;
    total_count: number;
    notices: Notice[];
    fixed_notices: any[]; // Could be more specific if we know the structure
  };
}

// Zod schemas for validation
export const NoticeSchema = z.object({
  listed_at: z.string(),
  first_listed_at: z.string(),
  id: z.number(),
  title: z.string(),
  category: z.string(),
  need_new_badge: z.boolean(),
  need_update_badge: z.boolean(),
});

export const UpbitListResponseSchema = z.object({
  success: z.boolean(),
  data: z.object({
    total_pages: z.number(),
    total_count: z.number(),
    notices: z.array(NoticeSchema),
    fixed_notices: z.array(z.any()), // Could be more specific if we know the structure
  }),
});

// Type inference from Zod schemas
export type NoticeType = z.infer<typeof NoticeSchema>;
export type UpbitListResponseType = z.infer<typeof UpbitListResponseSchema>;

// Helper functions for validation
export const validateNotice = (data: unknown): Notice => {
  return NoticeSchema.parse(data);
};

export const validateUpbitListResponse = (data: unknown): UpbitListResponse => {
  return UpbitListResponseSchema.parse(data);
};

// Safe parsing functions that return null on validation failure
export const safeParseNotice = (data: unknown): Notice | null => {
  const result = NoticeSchema.safeParse(data);
  return result.success ? result.data : null;
};

export const safeParseUpbitListResponse = (data: unknown): UpbitListResponse | null => {
  const result = UpbitListResponseSchema.safeParse(data);
  return result.success ? result.data : null;
};
