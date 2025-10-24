import express from "express";
import { codeEmbeddingService } from "../../service/embeddings/codeEmbeddings";

const router = express.Router();

router.post("/code", async (req, res) => {
  const savedData = await codeEmbeddingService.getEmbeddings();

  res.json({
    message: "Code saved successfully!",
    data: savedData,
  });
});

export default router;
