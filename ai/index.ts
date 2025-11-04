import { createOpenAI } from "@ai-sdk/openai"
import { experimental_wrapLanguageModel as wrapLanguageModel } from "ai";

import { customMiddleware } from "./custom-middleware";

const openaiProvider = createOpenAI({
  baseURL: process.env.NEXT_PUBLIC_OPENAI_ENDPOINT,
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
});

export const qwenMaxModel = wrapLanguageModel({
  model: openaiProvider("qwen3-max"),
  middleware: customMiddleware,
}); 

