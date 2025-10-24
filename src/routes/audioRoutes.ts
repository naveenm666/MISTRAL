import express, { Request, Response } from "express";
import { audioService } from "../service/audio";


const router = express.Router();

router.post("/audiourl", async (req: Request, res: Response) => {
  const reply = await audioService.getaudioURLResponse();
  res.json({ reply });
});

router.post("/audiobase64", async (req: Request, res: Response) => {
  const reply = await audioService.getaudioBase64Response();
  res.json({ reply });
});

router.post("/audiofile", async (req: Request, res: Response) => {
  const reply = await audioService.getAudioFileResponse();
  res.json({ reply });
});


export default router;