import { RunnableSequence } from "@langchain/core/runnables";
import { CohereEmbeddings } from "@langchain/cohere";
import { MemoryVectorStore } from "langchain/vectorstores/memory";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { client, llm } from "./config.js";
import {
  connectWithDb,
  connectWithTerminal,
  convertDocsToString,
  loadDocuments,
  splitDocuments,
  TEMPLATE_STRING,
} from "./utils.js";

try{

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
  
  const answerGenerationPrompt = ChatPromptTemplate.fromTemplate(TEMPLATE_STRING);
  const retrievalChain = RunnableSequence.from([
    {
      context: documentRetrievalChain,
      chat_history: (input) => input.chat_history,
      question: (input) => input.question,
    },
    answerGenerationPrompt,
    llm,
    new StringOutputParser(),
  ]);
  
  //terminal section
  connectWithTerminal(memory,retrievalChain);
}catch(error){
  console.log("Error:",error);
}
