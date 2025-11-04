import { convertToCoreMessages, Message, streamText } from "ai";
import { z } from "zod";

import { qwenMaxModel } from "@/ai";
import { parseUserIntention } from "@/ai/actions";
import { auth } from "@/app/(auth)/auth";

export async function POST(request: Request) {
  const { id, messages }: { id: string; messages: Array<Message> } =
    await request.json();
  
  // console.log(request);

  // const session = await auth();

  // if (!session) {
  //   return new Response("Unauthorized", { status: 401 });
  // }
  // console.log("message: ", messages);
  const newMessages = messages.map(message => ({
    role: message.role,
    content: message.content || "",
  }));
  const coreMessages = convertToCoreMessages(newMessages).filter(
    (message) => message.content.length > 0
  );

  const result = await streamText({
    model: qwenMaxModel,
    system: `You are a helpful assistant.`,
    messages: coreMessages,
    tools: {
      identifyIntent: {
        description: "Identify the intent of the user (mint/reedem/conversion)",
        parameters: z.object({
          userMessage: z.string().describe("The user's message to analyze"),
        }),
        execute: async({ userMessage }) => {
          try {
            const result = await parseUserIntention(userMessage);
            return {
              type: "intent_identified",
              intent: result.intent,
              parameters: result.parameters,
              confidence: result.confidence,
              toolSuggestions: result.toolSuggestion,
              reasoning: result.reasoning,
            }
          } catch (error) {
            return {
              type: "intent_identification_failed",
              intent: "unknown",
              parameters: {},
              confidence: 0,
              toolSuggestions: null,
              reasoning: "Failed to identify intent"
            }
          }
        }
      }
    },
    onFinish: async ({ responseMessages }) => {
      // if (session.user && session.user.id) {
      //   try {
      //     await saveChat({
      //       id,
      //       messages: [...coreMessages, ...responseMessages],
      //       userId: session.user.id,
      //     });
      //   } catch (error) {
      //     console.error("Failed to save chat");
      //   }
      // }
    },
    experimental_telemetry: {
      isEnabled: true,
      functionId: "stream-text",
    },
    maxSteps: 1,
  });

  return result.toDataStreamResponse({});
}

// export async function DELETE(request: Request) {
//   const { searchParams } = new URL(request.url);
//   const id = searchParams.get("id");

//   if (!id) {
//     return new Response("Not Found", { status: 404 });
//   }

//   const session = await auth();

//   if (!session || !session.user) {
//     return new Response("Unauthorized", { status: 401 });
//   }

//   try {
//     const chat = await getChatById({ id });

//     if (chat!.userId !== session.user.id) {
//       return new Response("Unauthorized", { status: 401 });
//     }

//     await deleteChatById({ id });

//     return new Response("Chat deleted", { status: 200 });
//   } catch (error) {
//     return new Response("An error occurred while processing your request", {
//       status: 500,
//     });
//   }
// }

