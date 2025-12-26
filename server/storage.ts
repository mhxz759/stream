import { db } from "./db";
import { checks, type CheckResult } from "@shared/schema";

export interface IStorage {
  logCheck(service: string, email: string, result: CheckResult): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async logCheck(service: string, email: string, result: CheckResult): Promise<void> {
    try {
      await db.insert(checks).values({
        service,
        email,
        status: result.status,
        details: result.details,
      });
    } catch (e) {
      console.error("Failed to log check:", e);
    }
  }
}

export const storage = new DatabaseStorage();
