import { pgTable, text, serial, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const checks = pgTable("checks", {
  id: serial("id").primaryKey(),
  service: text("service").notNull(), // 'netflix', 'duolingo', 'ufc'
  status: text("status").notNull(), // 'live', 'die', 'error'
  email: text("email").notNull(),
  details: jsonb("details"), // Store extra info like plan, gems, etc.
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertCheckSchema = createInsertSchema(checks).omit({
  id: true,
  createdAt: true,
});

export type CheckResult = {
  status: 'live' | 'die' | 'error';
  details?: any;
  message?: string;
};

export const checkRequestSchema = z.object({
  service: z.enum(['netflix', 'duolingo', 'ufc', 'disney']),
  email: z.string().email(),
  password: z.string(),
});

export type CheckRequest = z.infer<typeof checkRequestSchema>;
