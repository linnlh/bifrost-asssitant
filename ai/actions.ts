import { generateObject } from "ai";
import { z } from "zod";

import { qwenMaxModel } from ".";

export enum UserIntent {
  MINT = "mint",
  REDEEM = "redeem",
  CONVERSION = "conversion",
  UNKNOWN = "unknown"
}

const mintParametersSchema = z.object({
  tokenName: z.string().optional().describe("Name of the token to mint"),
  // amount: z.number().optional().describe("Amount of tokens to mint"),
  // assetType: z.enum(["ETH", "BTC", "USDC", "DAI", "Other"]).optional().describe("Type of asset to stake for minting"),
  // duration: z.number().optional().describe("Lockup period in days"),
});

const redeemParametersSchema = z.object({
  tokenName: z.string().optional().describe("Name of the token to redeem"),
  // amount: z.number().optional().describe("Amount of tokens to redeem"),
  // recipientAddress: z.string().optional().describe("Recipient wallet address"),
});

const conversionParametersSchema = z.object({
  fromToken: z.string().optional().describe("Source token name"),
  toToken: z.string().optional().describe("Target token name"),
  amount: z.number().optional().describe("Amount to convert"),
});

const intentSchema = z.object({
  intent: z.nativeEnum(UserIntent).describe("User intent type"),
  // parameters: z.union([
  //   mintParametersSchema,
  //   redeemParametersSchema,
  //   conversionParametersSchema,
  //   z.object({}).describe("Empty object for unknown intent")
  // ]).describe("Intent-specific parameters extracted from user message"),
  parameters: z.record(z.unknown()).optional(),
  confidence: z.number().min(0).max(1).describe("Confidence score for intent identification (0-1)"),
  missingInfo: z.array(z.string()).describe("List of missing information that needs to be asked to the user"),
  reasoning: z.string().describe("Explanation of why this intent was identified")
});

export async function identifyUserIntention(userMessage: string) {
  try {
    const { object } = await generateObject({
      model: qwenMaxModel,
      prompt: `
        Analyze the user's message and identify their intent in a staking aggregation platform.
        
        User message: "${userMessage}"
        
        Identify the intent from these options:
        1. mint - User wants to mint/create new tokens or stake assets
        2. redeem - User wants to redeem/withdraw staked assets
        3. conversion - User wants to convert/exchange different tokens
        
        Extract relevant parameters for each intent:
        
        For MINT intent, look for:
        - Token name (e.g., "stkETH", "wstETH")
        - Amount (e.g., "10 ETH", "5.5 tokens")
        - Asset type to stake (ETH, BTC, USDC, etc.)
        - Duration/lockup period
        
        For REDEEM intent, look for:
        - Token name (e.g., "stkETH", "wstETH")
        - Amount (e.g., "10 tokens")
        - Recipient address (wallet address)
        
        For CONVERSION intent, look for:
        - From token (source token)
        - To token (target token)
        - Amount to convert
        
        If any critical information is missing for the identified intent, list what needs to be asked in the "missingInfo" field.
        
        If the intent is unclear, classify as "unknown".
      `,
      schema: intentSchema,
    })
    return object;
  } catch (error) {
    console.error("Intent identification failed:", error);
    return {
      intent: UserIntent.UNKNOWN,
      parameters: {},
      confidence: 0,
      missingInfo: [],
      reasoning: "Error occurred during intent identification"
    };
  }
}

export function generateClarificationQuestions(missingInfo: string[]): string[] {
  return missingInfo.map(info => {
    switch(info.toLowerCase()) {
      case "tokenname":
        return "Which token would you like to work with?";
      case "amount":
        return "How much would you like to process?";
      case "assettype":
        return "Which asset would you like to stake? (e.g., ETH, BTC, USDC)";
      case "duration":
        return "How long would you like to lock up your assets? (in days)";
      case "recipientaddress":
        return "What is the recipient wallet address?";
      case "fromtoken":
        return "Which token would you like to convert from?";
      case "totoken":
        return "Which token would you like to convert to?";
      default:
        return `Could you please provide more details about ${info}?`;
    }
  });
}
 
export async function parseUserIntention(userMessage: string) {
  const intentResult = await identifyUserIntention(userMessage);

  // if (intentResult.missingInfo.length > 0) {
  //   const questions = generateClarificationQuestions(intentResult.missingInfo);
  //   return {
  //     intent: intentResult.intent,
  //     parameters: intentResult.parameters,
  //     confidence: intentResult.confidence,
  //     needsClarification: true,
  //     questions: questions,
  //     reasoning: intentResult.reasoning
  //   };
  // }

  switch(intentResult.intent) {
    case UserIntent.MINT:
      return {
        intent: intentResult.intent,
        toolSuggestion: "displayMintInterface",
        parameters: intentResult.parameters,
        confidence: intentResult.confidence,
        needsClarification: false,
        reasoning: intentResult.reasoning
      };
      
    case UserIntent.REDEEM:
      return {
        intent: intentResult.intent,
        toolSuggestion: "displayRedeemInterface",
        parameters: intentResult.parameters,
        confidence: intentResult.confidence,
        needsClarification: false,
        reasoning: intentResult.reasoning
      };
      
    case UserIntent.CONVERSION:
      return {
        intent: intentResult.intent,
        toolSuggestion: "displayConversionInterface",
        parameters: intentResult.parameters,
        confidence: intentResult.confidence,
        needsClarification: false,
        reasoning: intentResult.reasoning
      };
      
    default:
      return {
        intent: UserIntent.UNKNOWN,
        toolSuggestion: null,
        parameters: {},
        confidence: intentResult.confidence,
        needsClarification: false,
        reasoning: intentResult.reasoning
      };
  }
}

