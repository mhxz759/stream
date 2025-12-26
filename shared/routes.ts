import { z } from 'zod';
import { checkRequestSchema } from './schema';

export const api = {
  check: {
    method: 'POST' as const,
    path: '/api/check',
    input: checkRequestSchema,
    responses: {
      200: z.object({
        status: z.enum(['live', 'die', 'error']),
        details: z.any().optional(),
        message: z.string().optional()
      })
    }
  }
};
