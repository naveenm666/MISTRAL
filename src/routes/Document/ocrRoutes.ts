import express, { Request, Response } from "express";
import { ocrService } from "../../service/Document/ocr";

const router = express.Router();

router.get("/ocr", async (req: Request, res: Response) => {
  const reply = await ocrService.ocrResponse();
  res.json({ reply });
});

router.get("/ocr/local-pdf", async (req: Request, res: Response) => {
  const response = await ocrService.ocrLocalPdf();
  res.json(response);
});

router.get("/ocr/uploaded-pdf", async (req: Request, res: Response) => {
  const response = await ocrService.ocrFromUploadedPdf();
  res.json(response);
});

router.get("/ocr/image-url", async (req, res) => {
  const imageUrl = req.query.url as string;
  const response = await ocrService.ocrFromImageUrl();
  res.json(response);
});

router.get("/ocr/local-image", async (req, res) => {
  const response = await ocrService.ocrFromLocalImage();
  res.json(response);
});

export default router;
