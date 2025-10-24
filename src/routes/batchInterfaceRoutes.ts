import { Router } from "express";
import {
  runBatchFromLocalFile,
  getBatchJob,
  downloadBatchResults,
} from "../service/batchInterface";

const router = Router();

/**
 * Start batch processing
 */
router.post("/run", async (_req, res) => {
  try {
    const jobs = await runBatchFromLocalFile();
    res.json({
      message: "Batch jobs created successfully",
      jobs: jobs.map((j) => ({ id: j.id, status: j.status })),
    });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({
      message: "Failed to run batch",
      error: err.message,
    });
  }
});

/**
 * Get batch job status
 */
router.get("/:jobId", async (req, res) => {
  try {
    const job = await getBatchJob(req.params.jobId);
    res.json(job);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({
      message: "Failed to get batch job",
      error: err.message,
    });
  }
});

/**
 * Download batch result
 */
router.get("/:jobId/download", async (req, res) => {
  try {
    const filePath = await downloadBatchResults(req.params.jobId);
    res.download(filePath);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({
      message: "Failed to download batch results",
      error: err.message,
    });
  }
});

export default router;
