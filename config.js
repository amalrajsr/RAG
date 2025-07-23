import { ChatCohere } from "@langchain/cohere";
import { CohereClient } from "cohere-ai";

import dotenv from "dotenv";

dotenv.config();

export const llm = new ChatCohere({
  model: "command-r-plus",
  temperature: 0,
  maxRetries: 2,
  apiKey: process.env.COHERE_API_KEY,
});

export const client = new CohereClient({
  token: process.env.COHERE_API_KEY

});
