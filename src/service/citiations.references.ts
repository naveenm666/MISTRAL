// import { mistralClient } from "../config/mistralClient.js";

// // --- Types ---
// interface Reference {
//   url: string;
//   title: string;
//   snippets: string[][];
//   description: string | null;
//   date: string;
//   source: string;
// }

// interface References {
//   [key: string]: Reference;
// }

// interface CitationResponse {
//   answer: string;
//   sources: Array<{
//     id: number;
//     title: string;
//     url: string;
//   }>;
// }

// // Content chunk types based on Mistral API response
// interface TextChunk {
//   type: "text";
//   text: string;
// }

// interface ReferenceChunk {
//   type: "reference";
//   reference_ids: number[];
// }

// type ContentChunk = TextChunk | ReferenceChunk;

// // --- Mock references (example data) ---
// const references: References = {
//   "0": {
//     url: "https://en.wikipedia.org/wiki/2024_Nobel_Peace_Prize",
//     title: "2024 Nobel Peace Prize",
//     snippets: [
//       [
//         "The 2024 Nobel Peace Prize was awarded to Nihon Hidankyo (the Japan Confederation of A- and H-Bomb Sufferers Organizations), for their activism against nuclear weapons.",
//         "They will receive the prize at a ceremony on 10 December 2024 at Oslo, Norway.",
//       ],
//     ],
//     description: null,
//     date: "2024-11-26T17:39:55.057454",
//     source: "wikipedia",
//   },
//   "1": {
//     url: "https://en.wikipedia.org/wiki/Climate_Change",
//     title: "Climate Change",
//     snippets: [
//       [
//         "Present-day climate change includes both global warming—the ongoing increase in global average temperature—and its wider effects on Earth's climate system.",
//       ],
//     ],
//     description: null,
//     date: "2024-11-26T17:39:55.057454",
//     source: "wikipedia",
//   },
//   "2": {
//     url: "https://en.wikipedia.org/wiki/Artificial_Intelligence",
//     title: "Artificial Intelligence",
//     snippets: [
//       [
//         "Artificial intelligence (AI) refers to the capability of computational systems to perform tasks typically associated with human intelligence.",
//       ],
//     ],
//     description: null,
//     date: "2024-11-26T17:39:55.057454",
//     source: "wikipedia",
//   },
// };

// // --- Main function ---
// export async function getCitationsAndReferences(): Promise<CitationResponse> {
//   const model = "mistral-large-latest";

//   // Define the tool
//   const getInformationTool = {
//     type: "function" as const,
//     function: {
//       name: "get_information",
//       description: "Get information from external source.",
//       parameters: {},
//     },
//   };

//   // Step 1: Initialize conversation
//   const chatHistory: any[] = [
//     {
//       role: "system",
//       content: "Answer the user by providing references to the source of the information.",
//     },
//     {
//       role: "user",
//       content: "Who won the Nobel Prize in 2024?",
//     },
//   ];

//   // Step 2: Make initial chat request
//   const chatResponse = await mistralClient.chat.complete({
//     model,
//     messages: chatHistory,
//     tools: [getInformationTool],
//   });

//   const message = chatResponse.choices[0].message;
//   console.log("Initial response:", message);

//   // Step 3: Check if tool call exists
//   if (!message.toolCalls || message.toolCalls.length === 0) {
//     console.log("No tool call found in the response");
//     return {
//       answer: (message.content as string) || "No answer found.",
//       sources: [],
//     };
//   }

//   const toolCall = message.toolCalls[0];
//   console.log("Tool call detected:", toolCall);

//   // Step 4: Append assistant message to chat history
//   chatHistory.push(message);

//   // Step 5: Execute the tool and create tool response
//   const result = JSON.stringify(references);

//   // Tool message with proper structure
//   const toolMessage = {
//     role: "tool",
//     content: result,
//     tool_call_id: toolCall.id,
//     name: toolCall.function.name,
//   };

//   // Step 6: Append tool response to chat history
//   chatHistory.push(toolMessage);

//   console.log("\nChat history before final call:");
//   chatHistory.forEach((msg, i) => {
//     console.log(`${i + 1}. ${msg.role}`, {
//       content: typeof msg.content === "string" ? msg.content.slice(0, 50) : "...",
//       tool_call_id: msg.tool_call_id || "",
//       tool_calls: msg.toolCalls ? msg.toolCalls.length : 0,
//     });
//   });

//   // Step 7: Make final chat request with tool result
//   const finalResponse = await mistralClient.chat.complete({
//     model,
//     messages: chatHistory,
//     tools: [getInformationTool],
//   });

//   const finalMessage = finalResponse.choices[0].message;
//   console.log("\nFinal message content:", finalMessage.content);

//   // Step 8: Parse the response content
//   let answerText = "";
//   const referencesUsed: number[] = [];

//   // The content can be a string or an array of chunks
//   if (Array.isArray(finalMessage.content)) {
//     for (const chunk of finalMessage.content as ContentChunk[]) {
//       if (chunk.type === "text") {
//         answerText += chunk.text;
//       } else if (chunk.type === "reference") {
//         referencesUsed.push(...chunk.reference_ids);
//       }
//     }
//   } else if (typeof finalMessage.content === "string") {
//     answerText = finalMessage.content;
//   }

//   // Step 9: Format the sources
//   const uniqueRefs = [...new Set(referencesUsed)];
//   const sources = uniqueRefs.map((refId, idx) => {
//     const ref = references[refId.toString()];
//     return {
//       id: idx + 1,
//       title: ref?.title || "Unknown",
//       url: ref?.url || "",
//     };
//   });

//   console.log("\nExtracted references:", referencesUsed);
//   console.log("Formatted sources:", sources);

//   return {
//     answer: answerText || "No answer found.",
//     sources,
//   };
// }




import express, { Request, Response } from "express";
import { mistralClient, model } from "../config/mistralClient";

const router = express.Router();

// Example reference data (from Wikipedia)
const references = {
  "0": {
    url: "https://en.wikipedia.org/wiki/2024_Nobel_Peace_Prize",
    title: "2024 Nobel Peace Prize",
    snippets: [
      [
        "The 2024 Nobel Peace Prize was awarded to Nihon Hidankyo (the Japan Confederation of A- and H-Bomb Sufferers Organizations) for their activism against nuclear weapons.",
      ],
    ],
    source: "wikipedia",
  },
  "1": {
    url: "https://en.wikipedia.org/wiki/Climate_Change",
    title: "Climate Change",
    snippets: [
      [
        "Climate change includes both global warming and its wider effects caused mainly by human activities.",
      ],
    ],
    source: "wikipedia",
  },
  "2": {
    url: "https://en.wikipedia.org/wiki/Artificial_Intelligence",
    title: "Artificial Intelligence",
    snippets: [
      [
        "Artificial intelligence (AI) refers to the capability of systems to perform tasks typically associated with human intelligence.",
      ],
    ],
    source: "wikipedia",
  },
};

// Define the tool
const getInformationTool = {
  type: "function",
  function: {
    name: "get_information",
    description: "Get information from external sources.",
    parameters: {},
  },
};

// Route
router.post("/", async (req: Request, res: Response) => {
  try {
    const { question } = req.body;
    if (!question) {
      return res.status(400).json({ message: "Question is required" });
    }

// export async function getCitationsAndReferences(): Promise<CitationResponse> {

    // Step 1: Initial chat request
    type ChatMessage =
      | { role: "system"; content: string }
      | { role: "user"; content: any }
      | { role: "assistant"; content?: any; toolCalls?: any; tool_call_id?: string; name?: string };

    const chatHistory: ChatMessage[] = [
      {
        role: "system",
        content: "Answer the user by providing references to the source of the information.",
      },
      {
        role: "user",
        content: question,
      },
    ];

    const chatResponse = await mistralClient.chat.complete({
      model,
      messages: chatHistory,
      tools: [getInformationTool as any],
    });

    const toolCall = chatResponse.choices[0]?.message?.toolCalls?.[0];
    if (!toolCall) {
      return res.json({ message: "No tool call found", chatResponse });
    }

    // Step 2: Handle tool call
    const toolResult = JSON.stringify(references);

    const toolMessage: ChatMessage = {
      role: "assistant",
      content: JSON.parse(toolResult),
      name: "get_information",
    };

    // Step 3: Final response with references
    chatHistory.push(chatResponse.choices[0].message as unknown as ChatMessage);
    chatHistory.push(toolMessage);

    const finalResponse = await mistralClient.chat.complete({
      model,
      messages: chatHistory,
      tools: [getInformationTool as any],
    });

    const rawContent = finalResponse.choices?.[0]?.message?.content;
    const chunks: any[] = Array.isArray(rawContent) ? rawContent : [];

    // Extract text and reference IDs
    let answerText = "";
    const refsUsed: string[] = [];

    for (const chunk of chunks) {
      if (chunk && chunk.type === "text") {
        answerText += chunk.text;
      } else if (chunk && chunk.type === "reference" && Array.isArray(chunk.reference_ids)) {
        refsUsed.push(...chunk.reference_ids.map(String));
      }
    }

    const uniqueRefs = [...new Set(refsUsed)].map((id) => references[id as keyof typeof references]);

    return res.json({
      answer: answerText.trim(),
      references: uniqueRefs,
    });
  } catch (error: any) {
    console.error("Error:", error);
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
});

export default router;