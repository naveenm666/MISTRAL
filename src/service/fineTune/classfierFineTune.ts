import fs from "fs";
import path from "path";
import FormData from "form-data";
import { mistralClient } from "../../config/mistralClient";


const CLASSIFIER_FOLDER = path.resolve("./uploads/classifier");

class ClassifierFineTuningService {
 private static async uploadFile(filePath: string) {
    if (!fs.existsSync(filePath))
      throw new Error("File not found: " + filePath);

    const fileBuffer = fs.readFileSync(filePath);
    const blob = new Blob([fileBuffer]); // Node 18+ Blob

    const uploaded = await mistralClient.files.upload({
      file: blob,
      purpose: "fine-tune",
    });

    return uploaded;
  }


  static async createJob(trainingFileName: string, validationFileName?: string) {
    const trainingFile = await this.uploadFile(path.join(CLASSIFIER_FOLDER, trainingFileName));
    let validationFile = validationFileName ? await this.uploadFile(path.join(CLASSIFIER_FOLDER, validationFileName)) : null;

    const job = await mistralClient.fineTuning.jobs.create({
      model: "ministral-3b-latest",
      trainingFiles: [{ fileId: trainingFile.id, weight: 1 }],
      validationFiles: validationFile ? [validationFile.id] : undefined,
      hyperparameters: { trainingSteps: 10, learningRate: 0.0001 },
      autoStart: false,
    });

    return job;
  }

  static async startJob(jobId: string) {
    return mistralClient.fineTuning.jobs.start({ jobId });
  }

  static async getJob(jobId: string) {
    return mistralClient.fineTuning.jobs.get({ jobId });
  }
}

export default ClassifierFineTuningService;
