import express, { Request, Response } from "express";
import { visionService } from "../service/vision.js";

const router = express.Router();

router.post("/image-url", async (req: Request, res: Response) => {
  const reply = await visionService.getImageURLResponse();
  res.json({ reply });
});

router.post("/image-base64", async (req: Request, res: Response) => {
  const reply = await visionService.getImageBase64Response();
  res.json({ reply });
});

export default router;
