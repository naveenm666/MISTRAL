import { mistralClient } from "../config/mistralClient";
export async function moderateText(inputs: string[] | string) {
  // Ensure inputs is an array
  const inputArray = Array.isArray(inputs) ? inputs : [inputs];

  const response = await mistralClient.classifiers.moderate({
    model: "mistral-moderation-latest",
    inputs: inputArray,
  });

  return response;
}

export async function chatWithGuardrails(userMessage: string) {
  const chatResponse = await mistralClient.chat.complete({
    model: "mistral-large-latest",
    messages: [{ role: "user", content: userMessage }],
    safePrompt: true, // activate safety guardrails
  });

  return chatResponse?.choices?.[0]?.message?.content || "No response";
}