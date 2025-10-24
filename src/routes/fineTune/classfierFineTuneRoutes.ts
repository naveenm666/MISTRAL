import express from "express";
import ClassifierFineTuningService from "../../service/fineTune/classfierFineTune";


const router = express.Router();

router.post("/create", async (_req, res) => {
  try {
    const job = await ClassifierFineTuningService.createJob("classification_training.jsonl");
    res.status(201).json({ message: "Classifier fine-tuning job created", job });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/start/:jobId", async (req, res) => {
  try {
    const job = await ClassifierFineTuningService.startJob(req.params.jobId);
    res.status(200).json({ message: "Job started", job });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/:jobId", async (req, res) => {
  try {
    const job = await ClassifierFineTuningService.getJob(req.params.jobId);
    res.status(200).json(job);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
