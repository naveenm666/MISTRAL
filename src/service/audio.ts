import path from "path";
import { mistralClient } from "../config/mistralClient";
import fs from "fs";

export const audioService = {
  async getaudioBase64Response() {
    const localAudioPath = path.resolve(
      __dirname,
      "../../public/local_audio.mp3"
    );
    const audio_file = fs.readFileSync(localAudioPath);
    const audio_base64 = audio_file.toString("base64");

    // Get the chat response
    const chatResponse = await mistralClient.chat.complete({
      model: "voxtral-mini-latest",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "input_audio",
              inputAudio: audio_base64,
            },
            {
              type: "text",
              text: "What's in this file?",
            },
          ],
        },
      ],
    });

    return chatResponse.choices?.[0]?.message?.content || "No response";
  },

  async getaudioURLResponse() {
    const Response = await mistralClient.chat.complete({
      model: "voxtral-mini-latest",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "input_audio",
              inputAudio: "https://download.samplelib.com/mp3/sample-15s.mp3",
            },
            {
              type: "text",
              text: "What's in this file?",
            },
          ],
        },
      ],
    });

    return Response.choices?.[0]?.message?.content || "No response";
  },

  async getAudioFileResponse() {
    const localAudioPath = path.resolve(
      __dirname,
      "../../public/local_audio.mp3"
    );
    // If local document, upload and retrieve the signed url
  const audio_file = new Uint8Array(fs.readFileSync(localAudioPath));
    const uploaded_audio = await mistralClient.files.upload({
      file: audio_file as any,
      purpose: "audio" as any,
    });
    const signedUrl = await mistralClient.files.getSignedUrl({
      fileId: uploaded_audio.id,
    });

    // Get the chat response
    const chatResponse = await mistralClient.chat.complete({
      model: "voxtral-mini-latest",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "input_audio",
              inputAudio: signedUrl.url,
            },
            {
              type: "text",
              text: "What's in this file?",
            },
          ],
        },
      ],
    });

    return chatResponse.choices?.[0]?.message?.content || "No response";
  },
};
