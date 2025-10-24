import { mistralClient } from "../config/mistralClient";

export const reasoningService = {
  async getReasoningResponse() {
    const chatResponse = await mistralClient.chat.complete({
      model: "magistral-medium-latest",
      messages: [
        {
          role: "user",
          content:
            "John is one of 4 children. The first sister is 4 years old. Next year, the second sister will be twice as old as the first sister. The third sister is two years older than the second sister. The third sister is half the age of her older brother. How old is John?",
        },
      ],
     
    });

    return chatResponse.choices?.[0]?.message?.content || "No response";
  },
};
