import express from "express";
import { embeddingService } from "../../service/embeddings/textEmbeddings";

const router = express.Router();

router.post("/text", async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: "Text is required" });

  const savedData = await embeddingService.saveTextWithEmbedding(text);

  res.json({
    message: "Text saved successfully!",
    data: savedData,
  });
});

// router.get("/text/distance", async (req, res) => {
//   const { text1, text2 } = req.body;
//   const data = await embeddingService.calculateTextDistance(text1, text2);
//   res.json(data);
// });

// router.post("/text/paraphrases", async (req, res) => {
//   const { text} = req.body;
//   const data = await embeddingService.detectParaphrase(text);
//   res.json(data);
// });

router.post("/text/chunks", async (req, res) => {
  const { text } = req.body;
  const data = await embeddingService.getEmbeddingsByChunks(text);
  res.json(data);
});

router.post("/text/visualize", async (req, res) => {
  const { embeddings } = req.body;
  const data = await embeddingService.visualizeEmbeddings(embeddings);
  res.json(data);
});

export default router;
