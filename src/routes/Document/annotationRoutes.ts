import express, { Request, Response } from "express";
import { annotationService } from "../../service/Document/annotation";

const router = express.Router();

router.get("/Bbox", async (req: Request, res: Response) => {
  const reply = await annotationService.bboxAnnotation();
  res.json({ reply });
});

router.get("/document", async (req: Request, res: Response) => {
  const reply = await annotationService.processDocument();
  res.json({ reply });
});

router.get("/documentAndBbox", async (req: Request, res: Response) => {
  const reply = await annotationService.processDocument();
  res.json({ reply });
});

export default router;
