import express, { Request, Response } from "express";
import { chatService } from "../service/chat";

const router = express.Router();

router.post("/chat", async (req: Request, res: Response) => {
  const { message } = req.body;
  const reply = await chatService.getChatResponse(message);
  res.json({ reply });
});

router.post("/chat/stream", async (req: Request, res: Response) => {
  const { message } = req.body;
  const reply = await chatService.getStreamResponse(message);
  res.json({ reply });
});

router.post("/chat/raw", async (req: Request, res: Response) => {
  const { message } = req.body;
  const data = await chatService.getRawChatResponse(message);
  res.json(data);
});

export default router;
