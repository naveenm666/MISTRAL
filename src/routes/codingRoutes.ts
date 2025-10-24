import express, { Request, Response } from "express";
import { codingService } from "../service/coding";


const router = express.Router();

router.post("/fim", async (req: Request, res: Response) => {
    const reply = await codingService.fimExample();
    res.json({ reply });
});

router.post("/completion", async (req: Request, res: Response) => {
    const reply = await codingService.completionExample();
    res.json({ reply });
});

router.post("/stop", async (req: Request, res: Response) => {
    const reply = await codingService.stopTokenExample();
    res.json({ reply });
});

router.post("/instruct", async (req: Request, res: Response) => {
    const reply = await codingService.instructExample();
    res.json({ reply });
});

router.post("/devstral", async (req: Request, res: Response) => {
    const reply = await codingService.devstralExample();
    res.json({ reply });
});

export default router;