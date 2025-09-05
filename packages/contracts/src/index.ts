import { z } from 'zod';

export const planItemSchema = z.object({
  type: z.enum(['deep_work', 'meeting', 'break', 'admin']),
  start: z.string(),
  end: z.string(),
  title: z.string(),
  notes: z.string().optional(),
  taskId: z.string().optional()
});

export type PlanItem = z.infer<typeof planItemSchema>;

export const suggestionSchema = z.object({
  category: z.enum(['plan', 'habit', 'motivation', 'retrospective']),
  content: z.string()
});

export const planResponseSchema = z.object({
  planItems: z.array(planItemSchema),
  suggestions: z.array(suggestionSchema),
  confidence: z.number().min(0).max(1),
  reasons: z.array(z.string())
});

export type PlanResponse = z.infer<typeof planResponseSchema>;
