import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { checkNetflix } from "./checkers/netflix";
import { checkDuolingo } from "./checkers/duolingo";
import { checkUfc } from "./checkers/ufc";
import { checkDisney } from "./checkers/disney";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.post(api.check.path, async (req, res) => {
    try {
      const { service, email, password } = api.check.input.parse(req.body);

      let result;
      if (service === 'netflix') {
        result = await checkNetflix(email, password);
      } else if (service === 'duolingo') {
        result = await checkDuolingo(email, password);
      } else if (service === 'ufc') {
        result = await checkUfc(email, password);
      } else if (service === 'disney') {
        result = await checkDisney(email, password);
      } else {
        return res.status(400).json({ status: 'error', message: 'Unknown service' });
      }

      // Log the check (fire and forget)
      storage.logCheck(service, email, result);

      res.json(result);
    } catch (error: any) {
      console.error(error);
      res.status(400).json({ status: 'error', message: error.message });
    }
  });

  return httpServer;
}
