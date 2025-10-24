import fs from "fs";
import path from "path";
import FormData from "form-data";
import { mistralClient } from "../../config/mistralClient";

const TEXT_FOLDER = path.resolve("./uploads/text");

export type MessageRole = "system" | "user" | "assistant" | "tool";

export interface Message {
  role: MessageRole;
  content: string;
  // Optional for tool calls
  tool_calls?: any[];
}

class TextFineTuningService {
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

  static async createJob(
    trainingFileName: string,
    validationFileName?: string
  ) {
    const trainingFile = await this.uploadFile(
      path.join(TEXT_FOLDER, trainingFileName)
    );
    let validationFile = validationFileName
      ? await this.uploadFile(path.join(TEXT_FOLDER, validationFileName))
      : null;

    const job = await mistralClient.fineTuning.jobs.create({
      model: "open-mistral-7b",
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

  
  static async useFineTunedModel(
    fineTunedModel: string,
    messages: Message[]
  ) {
    const response = await mistralClient.chat.complete({
      model: fineTunedModel,
      messages,
    });

    return response;
  }

  static async deleteFineTunedModel(fineTunedModel: string) {
    return mistralClient.models.delete({ modelId: fineTunedModel });
  }
}

export default TextFineTuningService;
