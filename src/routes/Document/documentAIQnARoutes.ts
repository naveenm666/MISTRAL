import express, { Request, Response } from "express";
import { documentAIQnAService } from "../../service/Document/documentAIQnA";


const router = express.Router();

router.get("/DocumentAIQnA", async (req: Request, res: Response) => {
    const reply = await documentAIQnAService.documentAIQnA();
    res.json({ reply });
});

export default router;


