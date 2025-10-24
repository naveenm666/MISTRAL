import { mistralClient } from "../config/mistralClient";
import { UserMessage } from "@mistralai/mistralai/models/components/usermessage";
import { Tool } from "@mistralai/mistralai/models/components/tool";
import { ChatCompletionRequest } from "@mistralai/mistralai/models/components/chatcompletionrequest";
import { ToolMessage } from "@mistralai/mistralai/models/components/toolmessage";

const model = "magistral-small-2509";

// Sample transaction data
const transactions = [
  { transactionId: 'T1001', customerId: 'C001', paymentAmount: 125.50, paymentDate: '2021-10-05', paymentStatus: 'Paid' },
  { transactionId: 'T1002', customerId: 'C002', paymentAmount: 89.99, paymentDate: '2021-10-06', paymentStatus: 'Unpaid' },
  { transactionId: 'T1003', customerId: 'C003', paymentAmount: 120.00, paymentDate: '2021-10-07', paymentStatus: 'Paid' },
  { transactionId: 'T1004', customerId: 'C002', paymentAmount: 54.30, paymentDate: '2021-10-05', paymentStatus: 'Paid' },
  { transactionId: 'T1005', customerId: 'C001', paymentAmount: 210.20, paymentDate: '2021-10-08', paymentStatus: 'Pending' }
];

// Tool functions
function retrievePaymentStatus(transactionId: string): string {
  const tx = transactions.find(t => t.transactionId === transactionId);
  return tx ? JSON.stringify({ status: tx.paymentStatus }) : JSON.stringify({ error: 'Transaction not found' });
}

function retrievePaymentDate(transactionId: string): string {
  const tx = transactions.find(t => t.transactionId === transactionId);
  return tx ? JSON.stringify({ date: tx.paymentDate }) : JSON.stringify({ error: 'Transaction not found' });
}

// Map function names to implementations
const namesToFunctions: Record<string, (transactionId: string) => string> = {
  retrievePaymentStatus,
  retrievePaymentDate
};

// Tool definitions for Mistral
const tools: Tool[] = [
  {
    type: "function",
    function: {
      name: "retrievePaymentStatus",
      description: "Get payment status of a transaction",
      parameters: {
        type: "object",
        properties: { transactionId: { type: "string" } },
        required: ["transactionId"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "retrievePaymentDate",
      description: "Get payment date of a transaction",
      parameters: {
        type: "object",
        properties: { transactionId: { type: "string" } },
        required: ["transactionId"]
      }
    }
  }
];

type Message = UserMessage | ToolMessage;

export async function functionCalling(userQuery: string): Promise<string> {
  // Step 1: User message
  const messages: Message[] = [{ role: "user", content: userQuery }];

  // Step 2: Model generates function call
  let response = await mistralClient.chat.complete({
    model,
    messages,
    tools,
    toolChoice: "any",
    parallelToolCalls: false
  } as ChatCompletionRequest);

  // Normalize model message
  const modelMessage = response.choices[0].message;
  messages.push(modelMessage as Message);

  const toolCall = modelMessage.toolCalls?.[0];
  if (!toolCall) {
    // No function call needed
    const content = modelMessage.content;
    return typeof content === "string" ? content : JSON.stringify(content ?? {});
  }

  // Step 3: Execute chosen function
  let args: any;
  if (typeof toolCall.function.arguments === "string") {
    args = JSON.parse(toolCall.function.arguments);
  } else {
    args = toolCall.function.arguments ?? {};
  }

  const functionResultRaw = namesToFunctions[toolCall.function.name](args.transactionId);
  const functionResult = typeof functionResultRaw === "string" ? functionResultRaw : JSON.stringify(functionResultRaw);

  // Step 4: Provide tool output back to model
  const toolMessage: ToolMessage = {
    role: "tool",
    name: toolCall.function.name,
    content: functionResult,
    toolCallId: toolCall.id
  };
  messages.push(toolMessage);

  // Step 5: Model generates final answer
  response = await mistralClient.chat.complete({
    model,
    messages
  } as ChatCompletionRequest);

  const finalContent = response.choices[0].message.content;
  return typeof finalContent === "string" ? finalContent : JSON.stringify(finalContent ?? {});
}
