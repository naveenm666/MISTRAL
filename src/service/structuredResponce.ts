import { z } from "zod";
import { mistralClient } from "../config/mistralClient";

const Book = z.object({
  name: z.string(),
  authors: z.array(z.string()),
});

export async function structuredResponce() {
  // Call the API
  const chatResponse = await mistralClient.chat.parse({
    model: "magistral-small-2509",
    messages: [
      {
        role: "system",
        content: "Extract the books information.",
      },
      {
        role: "user",
        content: "I recently read 'To Kill a Mockingbird' by Harper Lee.",
      },
    ],
    responseFormat: Book,
    maxTokens: 256,
    temperature: 0,
  });

  // Safely access content
  const content = chatResponse?.choices?.[0]?.message?.content;

  return content ?? null; // Return null if undefined
}

export async function structuredJSONResponce() {
  // Call the API
  const chatResponse = await mistralClient.chat.parse({
    model: "magistral-small-2509",
    messages: [
      {
        role: "system",
        content: "Extract the books information.",
      },
      {
        role: "user",
        content: "I recently read 'To Kill a Mockingbird' by Harper Lee.",
      },
    ],
    responseFormat: Book,
    maxTokens: 256,
    temperature: 0,
  });

  return chatResponse?.choices?.[0]?.message?.content || null;
}
