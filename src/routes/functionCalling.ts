import express, { Request, Response } from "express";
import { functionCalling } from "../service/functionCalling";

const router = express.Router();

// POST /api/payment/query
// Body: { "query": "What's the status of my transaction T1001?" }
router.post("/query", async (req: Request, res: Response) => {
  const { query } = req.body;

  if (!query || typeof query !== "string") {
    return res.status(400).json({ error: "Invalid query" });
  }

  const answer = await functionCalling(query);
  return res.json({ answer });
});

export default router;
