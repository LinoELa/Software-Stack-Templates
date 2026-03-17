import { z } from "zod";

const emptySchema = z.object({}).strict();

const memoBodySchema = z.object({
  title: z.string().trim().min(1).max(120),
  content: z.string().trim().min(1).max(5000)
});

export const listMemosSchema = z.object({
  body: emptySchema,
  params: emptySchema,
  query: z
    .object({
      page: z.coerce.number().int().min(1).default(1),
      pageSize: z.coerce.number().int().min(1).max(100).default(10),
      search: z.string().trim().min(1).max(120).optional()
    })
    .strict()
});

export const memoIdSchema = z.object({
  body: emptySchema,
  params: z
    .object({
      id: z.coerce.number().int().positive()
    })
    .strict(),
  query: emptySchema
});

export const createMemoSchema = z.object({
  body: memoBodySchema.strict(),
  params: emptySchema,
  query: emptySchema
});

export const updateMemoSchema = z.object({
  body: memoBodySchema
    .partial()
    .strict()
    .refine((value) => Object.keys(value).length > 0, {
      message: "At least one field must be provided"
    }),
  params: z
    .object({
      id: z.coerce.number().int().positive()
    })
    .strict(),
  query: emptySchema
});
