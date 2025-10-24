import express, { Request, Response } from "express";
import { moderateText, chatWithGuardrails } from "../service/moderation";

const router = express.Router();

router.post("/", async (req: Request, res: Response) => {
    const { inputs } = req.body;
    const reply = await moderateText(inputs);
    res.json({ reply });
});

router.post("/Guardrails", async (req: Request, res: Response) => {
    const { userMessage } = req.body;
    const reply = await chatWithGuardrails(userMessage);
    res.json({ reply });
});

export default router;