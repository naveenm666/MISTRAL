import express, { Request, Response } from "express";
import { reasoningService } from "../service/reasoning";


const router = express.Router();

router.post("/Reasoning", async (req: Request, res: Response) => {
  const reply = await reasoningService.getReasoningResponse();
  res.json({ reply });
});

export default router;