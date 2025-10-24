import express, { Request, Response } from "express";
import { getCitationsAndReferences } from "../service/citiations.references";

const router = express.Router();

router.post("/", async (req: Request, res: Response) => {
  const reply = await getCitationsAndReferences();
  res.json({ reply });
});

export default router;
