import path from "path";
import { mistralClient } from "../config/mistralClient";
import fs from "fs";

export const transcriptionService = {
  async getTranscriptionResponse() {
    const localAudioPath = path.resolve(
      __dirname,
      "../../public/local_audio.mp3"
    );
    const audio_file = fs.readFileSync(localAudioPath);
    const transcriptionResponse =
      await mistralClient.audio.transcriptions.complete({
        model: "voxtral-mini-latest",
        file: {
          fileName: "local_audio.mp3",
          content: audio_file,
        },
        // language: "en"
      });

    return transcriptionResponse || "No response";
  },

  async transcriptAudioUrl() {
    const transcriptionResponse =
      await mistralClient.audio.transcriptions.complete({
        model: "voxtral-mini-latest",
        fileUrl: "https://docs.mistral.ai/audio/obama.mp3",
        language: "en",
      });
    return transcriptionResponse;
  },

  async transcriptAudioFile() {
    const localAudioPath = path.resolve(__dirname, "../../public/obama.mp3");

    const uploaded_pdf = await mistralClient.files.upload({
      file: {
        fileName: "obama.mp3",
        content: fs.readFileSync(localAudioPath),
      },
      purpose: "audio" as any,
    });

    const signedUrl = await mistralClient.files.getSignedUrl({
      fileId: uploaded_pdf.id,
    });

    const transcriptionResponse =
      await mistralClient.audio.transcriptions.complete({
        model: "voxtral-mini-latest",
        fileUrl: signedUrl.url,

        language: "en",
      });
    return transcriptionResponse;
  },

  async transcriptAudioWithTimestamp() {
    const transcriptionResponse =
      await mistralClient.audio.transcriptions.complete({
        model: "voxtral-mini-latest",
        fileUrl: "https://docs.mistral.ai/audio/obama.mp3",
        timestampGranularities: ["segment"],
      });

    return transcriptionResponse;
  },
};
