import express, { Request, Response } from "express";
import { transcriptionService } from "../service/transcription";

const router = express.Router();

router.post("/transcription", async (req: Request, res: Response) => {
    const reply = await transcriptionService.getTranscriptionResponse();
    res.json({ reply });
});

router.post("/transcriptionurl", async (req: Request, res: Response) => {
    const reply = await transcriptionService.transcriptAudioUrl();
    res.json({ reply });
});

router.post("/transcriptAudioFile", async (req: Request, res: Response) => {
    const reply = await transcriptionService.transcriptAudioFile();
    res.json({ reply });
});

router.post("/transcriptAudioWithTimestamp", async (req: Request, res: Response) => {
    const reply = await transcriptionService.transcriptAudioWithTimestamp();
    res.json({ reply });
});

export default router;
