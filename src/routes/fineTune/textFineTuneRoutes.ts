import express from "express";
import TextFineTuningService, { Message } from "../../service/fineTune/textFineTune";
import { mistralClient } from "../../config/mistralClient";



const router = express.Router();

router.post("/create", async (_req, res) => {
  try {
    const job = await TextFineTuningService.createJob("chat_training.jsonl");
    res.status(201).json({ message: "Text fine-tuning job created", job });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/start/:jobId", async (req, res) => {
  try {
    const job = await TextFineTuningService.startJob(req.params.jobId);
    res.status(200).json({ message: "Job started", job });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/:jobId", async (req, res) => {
  try {
    const job = await TextFineTuningService.getJob(req.params.jobId);
    res.status(200).json(job);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/use/:jobId", async (req, res) => {
  try {
    const { jobId } = req.params;
    const bodyMessages: Message[] = req.body.messages;

    if (!bodyMessages || !Array.isArray(bodyMessages)) {
      return res.status(400).json({ error: "Missing messages in request body" });
    }

    // Get job info
    const job = await mistralClient.fineTuning.jobs.get({ jobId });
    if (!job.fineTunedModel) {
      return res.status(400).json({ error: "Fine-tuned model not ready yet" });
    }

    // Use fine-tuned model
    const response = await TextFineTuningService.useFineTunedModel(job.fineTunedModel, bodyMessages);
    res.json(response);
  } catch (error: any) {
    console.error("Error using fine-tuned model:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Delete Fine-Tuned Model by Job ID
 * DELETE /api/fine-tuning/delete/:jobId
 */
router.delete("/delete/:jobId", async (req, res) => {
  try {
    const { jobId } = req.params;

    // 1️⃣ Get job info
    const job = await mistralClient.fineTuning.jobs.get({ jobId });

    if (!job.fineTunedModel) {
      return res.status(400).json({ error: "Fine-tuned model not found" });
    }

    // 2️⃣ Delete fine-tuned model
    const deleted = await TextFineTuningService.deleteFineTunedModel(job.fineTunedModel);
    res.json(deleted);
  } catch (error: any) {
    console.error("Error deleting fine-tuned model:", error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
