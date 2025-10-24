import { mistralClient } from "../config/mistralClient";

export const codingService = {
  async fimExample() {
    const response = await mistralClient.fim.complete({
      model: "codestral-latest",
      prompt: "function fibonacci(n: number): number {",
      suffix: "console.log(fibonacci(5));",
      temperature: 0,
      // min_tokens: 1, // Optional
      // max_tokens: 200, // Optional
    });

    return response.choices[0].message.content;
  },

  async completionExample() {
    const response = await mistralClient.fim.complete({
      model: "codestral-latest",
      prompt: `function isOdd(n: number): boolean {
                return n % 2 === 1;
                }
                function testIsOdd(): void {`,
      temperature: 0,
    });

    return response.choices[0].message.content;
  },

  async stopTokenExample() {
    const response = await mistralClient.fim.complete({
     model: "codestral-latest",
      prompt: `function isOdd(n: number): boolean {
                return n % 2 === 1;
                }

                function testIsOdd(): void {`,
      suffix: "console.log(isOdd(2));",
      temperature: 0,
      stop: ["\n\n"],
    });

    return response.choices[0].message.content;
  },

  async instructExample() {
    const response = await mistralClient.chat.complete({
      model: "codestral-latest",
      messages: [
        { role: "user", content: "Write a function for fibonacci in typescript" },
      ],
    });

    return response.choices[0].message.content;
  },

  async devstralExample() {
    const tools = [
      {
        type: "function",
        function: {
          name: "create_file",
          description: "Create a new file with the given name and content",
          parameters: {
            type: "object",
            properties: {
              filename: {
                type: "string",
                description: "The name of the file to create",
              },
              content: {
                type: "string",
                description: "The content to write to the file",
              },
            },
            required: ["filename", "content"],
          },
        },
      },
    ];
    const response = await mistralClient.chat.complete({
      model: "devstral-medium-latest",
      tools: tools as any,
      messages: [
        {
          role: "user",
          content: "Write a function for fibonacci in typescript",
        },
      ],
    });

    return response.choices[0].message.content;
  },
};
