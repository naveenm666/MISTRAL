import { Router } from "express";
import { modifyWithPrediction } from "../service/predictOutputs";

const router = Router();

router.post("/modify", async (req, res) => {
  const { prompt, originalContent } = req.body;

  if (!prompt || !originalContent) {
    return res
      .status(400)
      .json({ message: "Both prompt and originalContent are required" });
  }

  const modifiedContent = await modifyWithPrediction(prompt, originalContent);
  res.json({ modifiedContent });
});

export default router;
