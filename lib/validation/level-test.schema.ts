import * as z from 'zod';

export const AttemptSchema = z.object({
  quizId: z.uuid(),
  answers: z
    .array(
      z
        .object({
          questionId: z.uuid(),
          optionId: z.uuid().optional(),
          textAnswer: z.string().trim().min(1).optional(),
        })
        .refine((item) => Boolean(item.optionId || item.textAnswer), {
          message: 'Each answered question needs an option or sentence.',
        }),
    )
    .min(1, { message: 'Answer at least one question.' }),
});

export type AttemptValues = z.infer<typeof AttemptSchema>;
