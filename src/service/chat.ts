import { mistralClient } from "../config/mistralClient";
import fetch from "node-fetch";

export const chatService = {
  async getChatResponse(message: string) {
    const response = await mistralClient.chat.complete({
      model: "mistral-large-latest",
      messages: [{ role: "user", content: message }],
    });

    return response.choices?.[0]?.message?.content || "No response";
  },

  // ✅ 2. Streaming Chat
  async getStreamResponse(message: string) {
    //   const result = await mistralClient.chat.stream({
    //     model: "mistral-large-latest",
    //     messages: [{ role: "user", content: message }],
    //   });

    //  for await (const chunk of result) {
    //       const streamText = chunk.data.choices[0].delta.content;
    //       if (typeof streamText === "string") {
    //           process.stdout.write(streamText);
    //       }
    //   }

    const result = await mistralClient.chat.stream({
      model: "mistral-large-latest",
      messages: [{ role: "user", content: message }],
    });

    for await (const chunk of result) {
      const streamText = chunk.data.choices[0].delta.content;
      if (typeof streamText === "string") {
        process.stdout.write(streamText);
      }
    }
  },

  // ✅ 3. Raw (cURL-style) Chat
  async getRawChatResponse(message: string) {
    const response = await fetch("https://api.mistral.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${process.env.MISTRAL_API_KEY}`,
      },
      body: JSON.stringify({
        model: "mistral-large-latest",
        messages: [{ role: "user", content: message }],
        stop: ["Paris"],
      }),
    });

    return await response.json();
  },
};
