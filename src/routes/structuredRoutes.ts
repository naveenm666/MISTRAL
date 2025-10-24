import express, { Request, Response } from "express";
import { structuredResponce, structuredJSONResponce } from "../service/structuredResponce";


const router = express.Router();

router.post("/", async (req: Request, res: Response) => {
    const reply = await structuredResponce();
    res.json({ reply });
});

router.post("/JSON", async (req: Request, res: Response) => {
    const reply = await structuredJSONResponce();
    res.json({ reply });
});

export default router;