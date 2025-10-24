import { mistralClient } from "../config/mistralClient";
export async function modifyWithPrediction(
  prompt: string,
  originalContent: string
) {
  const chatResponse = await mistralClient.chat.complete({
    model: "mistral-large-2411",
    messages: [
      {
        role: "user",
        content: prompt,
      },
      {
        role: "user",
        content: originalContent,
      },
    ],
    prediction: {
      type: "content",
      content: originalContent,
    },
  });
  return chatResponse?.choices?.[0]?.message?.content || "No response";
}
