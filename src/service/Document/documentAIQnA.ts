import { mistralClient } from "../../config/mistralClient.js";

export const documentAIQnAService = {
  async documentAIQnA() {
    const chatResponse = await mistralClient.chat.complete({
      model: "mistral-medium-latest",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "What is the last sentence in the document?",
            },
            {
              type: "document_url",
              documentUrl: "https://arxiv.org/pdf/1805.04770",
            },
          ],
        },
      ],
    });

    return chatResponse.choices?.[0]?.message?.content || "No response";
  },
};
