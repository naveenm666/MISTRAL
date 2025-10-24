import express from "express";
import dotenv from "dotenv";
import chatRoutes from "./routes/chatRoutes";
import visionRoutes from "./routes/visionRoutes";
import audioRoutes from "./routes/audioRoutes";
import reasoningRoutes from "./routes/reasoningRoutes";
import transcriptionRoutes from "./routes/transcriptionRoutes";
import ocrRoutes from "./routes/Document/ocrRoutes";
import documentAIQnARoutes from "./routes/Document/documentAIQnARoutes";
import annotationRoutes from "./routes/Document/annotationRoutes";
import codingRoutes from "./routes/codingRoutes";
import textEmbeddingRoutes from "./routes/embeddings/textRoutes";
import codeEmbeddingRoutes from "./routes/embeddings/codeRoutes";
import functionCallingRoutes from "./routes/functionCalling";
import citiationsReferenceRoutes from "./routes/citiationsReferenceRoutes";
import referenceRoutes from "./service/citiations.references";
import structuredRoutes from "./routes/structuredRoutes";
import moderationRoutes from "./routes/moderationRoutes";
import batchInterfaceRoutes from "./routes/batchInterfaceRoutes";
import predictedRoutes from "./routes/predictOutputRoutes";
import textFRoutes from "./routes/fineTune/textFineTuneRoutes";
import classifierFRoutes from "./routes/fineTune/classfierFineTuneRoutes";

dotenv.config();

const app = express();
app.use(express.json());

// Register routes
app.use("/api", chatRoutes);
app.use("/api", visionRoutes);
app.use("/api", audioRoutes);
app.use("/api", reasoningRoutes);
app.use("/api", transcriptionRoutes);
app.use("/api/Document", ocrRoutes);
app.use("/api/Document", documentAIQnARoutes);
app.use("/api/annotation", annotationRoutes);
app.use("/api/coding", codingRoutes);
app.use("/api/embeddings", textEmbeddingRoutes);
app.use("/api/embeddings", codeEmbeddingRoutes);
app.use("/api/functionCalling", functionCallingRoutes);
app.use("/api/citations", citiationsReferenceRoutes)
app.use("/api/reference",referenceRoutes)
app.use("/api/structured",structuredRoutes)
app.use("/api/moderation",moderationRoutes)
app.use("/api/batch", batchInterfaceRoutes);
app.use("/api", predictedRoutes);
app.use("/api/text-finetune", textFRoutes);
app.use("/api/classifier-finetune", classifierFRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
