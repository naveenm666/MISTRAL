import path from "path";
import { mistralClient } from "../config/mistralClient";
import fs from "fs";

const imagePath =
  "https://cdn.statcdn.com/Infographic/images/normal/30322.jpeg";

const localImagePath = "../../public/image.jpg";

export const visionService = {
  async getImageURLResponse() {
    const response = await mistralClient.chat.complete({
      model: "pixtral-12b",
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: "What's in this image?" },
            {
              type: "image_url",
              imageUrl: imagePath,
            },
          ],
        },
      ],
    });

    return response.choices?.[0]?.message?.content || "No response";
  },

  
  async getImageBase64Response() {
    const localImagePath = path.resolve(__dirname, "../../public/image.jpg");

    const imageBuffer = fs.readFileSync(localImagePath);

    const base64Image = imageBuffer.toString("base64");

    if (!base64Image) {
      return "Failed to encode image.";
    }

    const response = await mistralClient.chat.complete({
      model: "pixtral-12b",
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: "What's in this image?" },
            {
              type: "image_url",
              imageUrl: `data:image/jpeg;base64,${base64Image}`,
            },
          ],
        },
      ],
    });

    return response.choices?.[0]?.message?.content || "No response from model.";
  },
};
