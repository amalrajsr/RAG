import { RunnableSequence } from "@langchain/core/runnables";
import { CohereEmbeddings } from "@langchain/cohere";
import { MemoryVectorStore } from "langchain/vectorstores/memory";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";

import readlineSync from "readline-sync";
import { client, llm } from "./config.js";
import {
  connectWithDb,
  convertDocsToString,
  loadDocuments,
  splitDocuments,
} from "./utils.js";

const memory = await connectWithDb();

// Load the documents
const docs = await loadDocuments();

//split the documents into chunks
const splitDocs = await splitDocuments(docs);

//vector stores and embeddings
const embeddings = new CohereEmbeddings({
  client: client,
  model: "embed-english-v3.0",
});

const vectorStore = new MemoryVectorStore(embeddings);
await vectorStore.addDocuments(splitDocs);

//retriever
const retriever = vectorStore.asRetriever();

// chaining
const documentRetrievalChain = RunnableSequence.from([
  (input) => input.question,
  retriever,
  convertDocsToString,
]);

const TEMPLATE_STRING = `You are an experienced researcher, 
expert at interpreting and answering questions based on provided sources.
Using the provided context, answer the user's question 
to the best of your ability using only the resources provided. 
Be verbose!

<context>
{context}
</context>

Now, answer this question using the above context:

{question}`;

const answerGenerationPrompt = ChatPromptTemplate.fromTemplate(TEMPLATE_STRING);
const retrievalChain = RunnableSequence.from([
  {
    context: documentRetrievalChain,
    question: (input) => input.question,
  },
  answerGenerationPrompt,
  llm,
  new StringOutputParser(),
]);

//terminal section
while (true) {
  console.log(`\n Ask a question, or type 'exit' to quit`);
  const question = readlineSync.question("\n> ");
  if (question.toLowerCase() === "exit") break;
  const result = await retrievalChain.invoke({ question });
  console.log(`\n ${result}`);

  // Save the interaction to memory
  await memory.saveContext({ input: question }, { output: result });
}
